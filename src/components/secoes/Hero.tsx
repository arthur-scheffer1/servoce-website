"use client";

import { useRef } from "react";
import { hero } from "@/content/clinica";
import { whatsLink } from "@/lib/whatsapp";
import { gsap, useGSAP } from "@/lib/gsap";
import { IconeWhatsApp } from "../ilustracoes";

/*
 * Abertura cinematográfica: céu com pétalas, tocado quadro a quadro pela rolagem.
 *
 * - Sequência de imagens (image sequence) num <canvas>, não um <video>: 240 quadros webp,
 *   um por posição de rolagem. Pasta desktop/ (1920×1080) ou mobile/ (recorte vertical 608×1080),
 *   escolhida pela largura da tela (768px).
 * - Pin + scrub (ScrollTrigger): a seção fica presa por 250% da altura da tela e o progresso
 *   da rolagem vira o índice do quadro (0 a 239), com 0,5s de suavização.
 * - "Cover" feito à mão: escala = maior entre (tela ÷ quadro) na largura e na altura, centralizado.
 * - Pré-carregamento intercalado: quadro 1 primeiro (pôster), depois de 8 em 8, de 4 em 4,
 *   de 2 em 2 e o resto. Enquanto um quadro não chega, desenha o mais próximo já pronto.
 * - Movimento reduzido ou sem JavaScript: fica só o quadro 1 como imagem, com o texto visível.
 */

const TOTAL = 240;
/** Tamanho de cada quadro em pixels, por pasta */
const FONTE = { desktop: [1920, 1080], mobile: [608, 1080] } as const;
const quadro = (pasta: string, i: number) => `/frames/${pasta}/f_${String(i + 1).padStart(4, "0")}.webp`;

/** Ordem de carregamento: 0, 8, 16… depois 4, 12… depois 2, 6, 10… depois os ímpares */
function ordemIntercalada() {
  const ordem: number[] = [];
  const visto = new Set<number>();
  for (const passo of [8, 4, 2, 1]) {
    for (let i = 0; i < TOTAL; i += passo) {
      if (!visto.has(i)) {
        visto.add(i);
        ordem.push(i);
      }
    }
  }
  return ordem;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const titulo = hero.headlines[hero.headlineAtiva];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          movimento: "(prefers-reduced-motion: no-preference)",
          celular: "(max-width: 767px)",
        },
        (ctx) => {
          const { movimento, celular } = ctx.conditions as { movimento: boolean; celular: boolean };
          if (!movimento) return; // movimento reduzido: pôster estático e texto já visível

          const canvas = tela.current!;
          const c2d = canvas.getContext("2d", { alpha: false })!;
          const pasta = celular ? "mobile" : "desktop";
          const imagens: (HTMLImageElement | null)[] = new Array(TOTAL).fill(null);
          let atual = 0;
          let desenhado = -1;
          let pedido = 0;
          let cancelado = false;

          const maisProximo = (i: number) => {
            if (imagens[i]) return i;
            for (let d = 1; d < TOTAL; d++) {
              if (i - d >= 0 && imagens[i - d]) return i - d;
              if (i + d < TOTAL && imagens[i + d]) return i + d;
            }
            return -1;
          };

          const desenhar = () => {
            pedido = 0;
            const i = maisProximo(atual);
            if (i < 0 || i === desenhado) return;
            const img = imagens[i]!;
            const cw = canvas.width;
            const ch = canvas.height;
            const escala = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
            const w = img.naturalWidth * escala;
            const h = img.naturalHeight * escala;
            c2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
            desenhado = i;
          };
          const pedir = () => {
            if (!pedido) pedido = requestAnimationFrame(desenhar);
          };

          // Tamanho real do canvas = tamanho na tela × devicePixelRatio (no máximo 2), e nunca
          // mais denso que o próprio quadro já recortado em "cover": acima disso só gastaria pintura
          // sem ganhar detalhe (no celular, 390×844 pede ~1,28×, não 2×).
          const [fw, fh] = FONTE[pasta];
          const dimensionar = () => {
            const cw = canvas.clientWidth;
            const ch = canvas.clientHeight;
            if (!cw || !ch) return;
            const detalhe = Math.min(fw / cw, fh / ch);
            const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, detalhe));
            const w = Math.round(cw * dpr);
            const h = Math.round(ch * dpr);
            if (canvas.width === w && canvas.height === h) return;
            canvas.width = w;
            canvas.height = h;
            c2d.imageSmoothingQuality = "high";
            desenhado = -1;
            desenhar(); // na hora, para não piscar o canvas vazio
          };
          dimensionar();
          const ro = new ResizeObserver(dimensionar);
          ro.observe(canvas);

          // Pré-carregamento intercalado, 6 de cada vez
          const ordem = ordemIntercalada();
          let proximo = 0;
          const carregar = () => {
            if (cancelado || proximo >= ordem.length) return;
            const i = ordem[proximo++];
            const img = new Image();
            img.decoding = "async";
            img.src = quadro(pasta, i);
            img
              .decode()
              .then(() => {
                if (cancelado) return;
                imagens[i] = img;
                if (desenhado !== atual) pedir();
              })
              .catch(() => {})
              .finally(carregar);
          };
          for (let k = 0; k < 6; k++) carregar();

          // Entrada do texto ao abrir a página: opacidade e y, em sequência (stagger)
          gsap.from("[data-entra]", {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.15,
          });

          // Pin + scrub: um objeto "estado" anda de 0 a 239 com a rolagem; cada valor vira um quadro.
          // O texto some entre 70% e 90% do caminho.
          const estado = { f: 0 };
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "+=250%",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });
          tl.to(
            estado,
            {
              f: TOTAL - 1,
              duration: 1,
              onUpdate: () => {
                const i = Math.round(estado.f);
                if (i !== atual) {
                  atual = i;
                  pedir();
                }
              },
            },
            0,
          ).to("[data-texto]", { autoAlpha: 0, y: -24, duration: 0.2, ease: "power1.in" }, 0.7);

          return () => {
            cancelado = true;
            cancelAnimationFrame(pedido);
            ro.disconnect();
            // esvazia o canvas: o pôster por baixo volta a aparecer (ex.: ao trocar de pasta)
            canvas.width = 0;
            canvas.height = 0;
          };
        },
      );
    },
    { scope: ref },
  );

  return (
    <section
      id="inicio"
      ref={ref}
      data-fundo="branco"
      aria-labelledby="titulo-hero"
      className="relative isolate h-[100svh] overflow-hidden bg-[var(--cor-fundo)]"
    >
      {/* Pôster: quadro 1, visível na hora (e o único, sem JavaScript ou com movimento reduzido) */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/frames/mobile/f_0001.webp" />
        <img
          src="/frames/desktop/f_0001.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <canvas ref={tela} aria-hidden className="absolute inset-0 h-full w-full" />

      {/* pé do céu se fundindo no fundo da página: sem corte para a próxima seção */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[12vh] bg-gradient-to-b from-transparent to-[var(--cor-fundo)]"
      />

      <div
        data-texto
        className="isolate absolute bottom-[max(10vh,6.5rem)] left-1/2 w-[min(88vw,36ch)] -translate-x-1/2 text-center text-[length:var(--t-lead)] md:bottom-[12vh] md:left-[8vw] md:w-[min(48vw,40rem)] md:translate-x-0 md:text-left"
      >
        {/* véu claro e difuso atrás do texto: garante a leitura quando uma pétala passa */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-[12%] -inset-y-[18%] -z-10 bg-[radial-gradient(ellipse_at_center,rgb(238_246_253_/_0.72),transparent_70%)]"
        />
        <h1
          id="titulo-hero"
          data-entra
          className="text-[length:var(--t-display)] leading-[1.05] text-[var(--cor-tinta)]"
        >
          {titulo}
        </h1>
        <p data-entra className="mt-4 font-semibold leading-snug text-[var(--cor-tinta)]">
          Um espaço para ouvir, acolher e{" "}
          <span className="ml-1 font-manuscrita text-[1.7em] font-normal leading-none">florescer.</span>
        </p>
        <div data-entra className="mt-6">
          <a href={whatsLink()} target="_blank" rel="noopener" className="btn btn-primario text-lg">
            <IconeWhatsApp className="h-6 w-6" />
            {hero.ctaPrincipal}
          </a>
        </div>
      </div>
    </section>
  );
}
