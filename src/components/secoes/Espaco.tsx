"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { fotosEspaco } from "@/content/fotos";
import { espaco } from "@/content/clinica";
import { gsap, useGSAP, MQ, prefereMenosMovimento } from "@/lib/gsap";
import Desabrochar from "../movimento/Desabrochar";
import { useArrasteHorizontal } from "../movimento/useArrasteHorizontal";
import { Folha } from "../ilustracoes";

const INTERVALO = 5000; // tempo de cada foto no modo automático
const PAUSA_APOS_INTERACAO = 10000; // depois que a pessoa mexe, o automático espera um pouco

function assinarMovimento(aviso: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
}

export default function Espaco() {
  const ref = useRef<HTMLElement>(null);
  const trilhoRef = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  // Quem prefere menos movimento no sistema começa com o carrossel parado
  const reduzMovimento = useSyncExternalStore(assinarMovimento, prefereMenosMovimento, () => false);
  const [escolha, setEscolha] = useState<boolean | null>(null);
  const tocando = escolha ?? !reduzMovimento;

  const atualRef = useRef(0);
  const pausadoAte = useRef(0);
  const sobreCarrossel = useRef(false);
  const visivel = useRef(false);
  const travaRoda = useRef(0);

  const total = fotosEspaco.length;

  /** Posição de rolagem que alinha o slide `i` com o início do trilho */
  const recuo = useRef<number | null>(null);
  const alvo = useCallback((i: number) => {
    const t = trilhoRef.current!;
    const slide = t.children[i] as HTMLElement;
    recuo.current ??= parseFloat(getComputedStyle(t).paddingLeft) || 0;
    const pad = recuo.current;
    return Math.min(slide.offsetLeft - pad, t.scrollWidth - t.clientWidth);
  }, []);

  useArrasteHorizontal(trilhoRef, () => {
    pausadoAte.current = Date.now() + PAUSA_APOS_INTERACAO;
    return Array.from({ length: total }, (_, i) => alvo(i));
  });

  const irPara = useCallback(
    (i: number, manual = true) => {
      const t = trilhoRef.current;
      if (!t) return;
      const n = (i + total) % total;
      if (manual) pausadoAte.current = Date.now() + PAUSA_APOS_INTERACAO;
      t.scrollTo({ left: alvo(n), behavior: prefereMenosMovimento() ? "auto" : "smooth" });
      atualRef.current = n;
      setAtual(n);
    },
    [alvo, total],
  );

  // Descobre qual foto está em destaque conforme a pessoa rola o trilho
  useEffect(() => {
    const t = trilhoRef.current!;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = t.scrollWidth - t.clientWidth;
        let melhor = 0;
        if (t.scrollLeft >= max - 4) {
          melhor = total - 1;
        } else {
          let menor = Infinity;
          for (let i = 0; i < total; i++) {
            const d = Math.abs(alvo(i) - t.scrollLeft);
            if (d < menor) {
              menor = d;
              melhor = i;
            }
          }
        }
        atualRef.current = melhor;
        setAtual(melhor);
      });
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    const remedir = () => (recuo.current = null);
    window.addEventListener("resize", remedir);
    return () => {
      window.removeEventListener("resize", remedir);
      t.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [alvo, total]);

  // Rolagem sobre as fotos:
  // - roda do mouse na vertical: rola a PÁGINA normalmente (não prende o mouse)
  // - trackpad na horizontal: passa as fotos (rolagem nativa do trilho)
  // - Shift + roda do mouse: passa uma foto por gesto
  useEffect(() => {
    const t = trilhoRef.current!;
    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (horizontal && !e.shiftKey) {
        e.stopPropagation(); // a rolagem suave da página (Lenis) não interfere
        pausadoAte.current = Date.now() + PAUSA_APOS_INTERACAO;
        return;
      }
      if (!e.shiftKey) return; // vertical comum: deixa a página rolar

      const dir = Math.sign(horizontal ? e.deltaX : e.deltaY);
      if (!dir) return;
      e.preventDefault();
      e.stopPropagation();
      const agora = Date.now();
      const livre = agora > travaRoda.current;
      travaRoda.current = agora + 420; // um gesto (inclusive a inércia do trackpad) = uma foto
      if (livre) irPara(atualRef.current + dir);
    };
    t.addEventListener("wheel", onWheel, { passive: false });
    return () => t.removeEventListener("wheel", onWheel);
  }, [irPara]);

  // Só toca quando a seção está na tela
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visivel.current = e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  // Avanço automático
  useEffect(() => {
    if (!tocando) return;
    const id = window.setInterval(() => {
      if (!visivel.current || sobreCarrossel.current || document.hidden) return;
      if (Date.now() < pausadoAte.current) return;
      irPara(atualRef.current + 1, false);
    }, INTERVALO);
    return () => window.clearInterval(id);
  }, [tocando, irPara]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.tablet, () => {
        gsap.from("[data-slide]", {
          x: 90,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: trilhoRef.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  const onTecla = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      irPara(atual + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      irPara(atual - 1);
    }
  };

  return (
    <section
      id="espaco"
      ref={ref}
      data-fundo="azul"
      aria-labelledby="titulo-espaco"
      className="secao overflow-hidden"
    >
      <div className="wrap grid items-end gap-6 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <Desabrochar className="w-9">
              <Folha className="w-full rotate-[-20deg] text-marca" />
            </Desabrochar>
            <p className="sobretitulo">o espaço</p>
            <div data-pouso className="h-1 w-6 self-end" />
          </div>
          <h2 id="titulo-espaco" className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-[2.75rem]">
            {espaco.titulo}
          </h2>
          <p className="mt-4 text-lg text-suave">{espaco.intro}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEscolha(!tocando)}
            aria-label={tocando ? "Pausar a passagem automática das fotos" : "Retomar a passagem automática das fotos"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-botao ring-1 ring-ceu transition-colors hover:bg-nevoa"
          >
            {tocando ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <rect x="6" y="5" width="4" height="14" rx="1.2" />
                <rect x="14" y="5" width="4" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            )}
          </button>
          <BotaoSeta direcao="anterior" onClick={() => irPara(atual - 1)} />
          <BotaoSeta direcao="proxima" onClick={() => irPara(atual + 1)} />
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label="Fotos do espaço da clínica"
        className="mt-10 sm:mt-12"
        onMouseEnter={() => (sobreCarrossel.current = true)}
        onMouseLeave={() => (sobreCarrossel.current = false)}
        onFocus={() => (sobreCarrossel.current = true)}
        onBlur={() => (sobreCarrossel.current = false)}
      >
        <ul
          ref={trilhoRef}
          tabIndex={0}
          onKeyDown={onTecla}
          onPointerDown={() => (pausadoAte.current = Date.now() + PAUSA_APOS_INTERACAO)}
          aria-label="Use as setas do teclado para passar as fotos"
          className="trilho relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-6"
        >
          {fotosEspaco.map((f, i) => (
            <li
              key={i}
              data-slide
              role="group"
              aria-roledescription="foto"
              aria-label={`${i + 1} de ${total}: ${f.legenda}`}
              className="shrink-0 snap-start"
            >
              <figure className="group relative">
                <div className="overflow-hidden rounded-[var(--radius-card)] bg-ceu shadow-[0_24px_50px_-34px_rgb(23_50_74_/_0.7)]">
                  <Image
                    src={f.src}
                    alt={f.alt}
                    sizes="(max-width: 768px) 84vw, 720px"
                    className="h-[clamp(300px,58vh,540px)] w-auto max-w-[84vw] object-cover transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-sm font-extrabold text-tinta">
                  {f.legenda}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="wrap mt-6 flex items-center gap-4">
          <div className="flex gap-1.5">
            {fotosEspaco.map((f, i) => (
              <button
                key={i}
                type="button"
                onClick={() => irPara(i)}
                aria-label={`Ver foto ${i + 1}: ${f.legenda}`}
                aria-current={i === atual ? "true" : undefined}
                className="group flex h-8 items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ease-[var(--ease-suave)] ${
                    i === atual ? "w-8 bg-botao" : "w-3 bg-ceu group-hover:bg-marca"
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-sm font-extrabold tabular-nums text-suave" aria-live={tocando ? "off" : "polite"}>
            {atual + 1} / {total}
          </p>
        </div>
      </div>
    </section>
  );
}

function BotaoSeta({ direcao, onClick }: { direcao: "anterior" | "proxima"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direcao === "anterior" ? "Foto anterior" : "Próxima foto"}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-botao text-white shadow-[0_10px_24px_-10px_rgb(45_172_249_/_0.65)] transition-[background-color,transform] duration-300 hover:bg-botao-hover active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${direcao === "anterior" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
