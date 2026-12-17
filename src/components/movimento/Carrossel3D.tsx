"use client";

import { Children, useEffect, useRef, useState } from "react";
import { useArrasteHorizontal } from "./useArrasteHorizontal";

/**
 * Carrossel 3D de arrastar para o lado (celular e tablet).
 *
 * Desempenho: o giro dos cartões é uma animação CSS ligada à rolagem do trilho
 * (scroll-driven animation, ver globals.css). Ela roda no compositor, fora do
 * JavaScript, então acompanha o dedo sem atraso mesmo num celular ocupado.
 * Em navegadores sem esse recurso, um cálculo leve em JavaScript faz o mesmo papel.
 * O JavaScript só descobre qual cartão está no centro (bolinhas e ordem de sobreposição).
 * A partir de `lg` (computador) vira uma grade comum, sem efeito.
 */
export default function Carrossel3D({
  children,
  rotulo,
  classeGrade = "lg:grid lg:grid-cols-2",
  classeItem = "lg:w-auto",
  estante = false,
  inicial = 0,
  larguraVw = 76,
  larguraMax = 340,
}: {
  children: React.ReactNode;
  rotulo: string;
  classeGrade?: string;
  classeItem?: string;
  /** cartões juntinhos, com os vizinhos aparecendo dos dois lados, como livros numa estante */
  estante?: boolean;
  /** cartão que começa no centro (celular/tablet) */
  inicial?: number;
  /** largura do cartão no celular: % da tela, com um limite em px */
  larguraVw?: number;
  larguraMax?: number;
}) {
  const trilho = useRef<HTMLUListElement>(null);
  useArrasteHorizontal(trilho, () => {
    const el = trilho.current;
    if (!el) return [];
    return Array.from(el.children as HTMLCollectionOf<HTMLElement>).map(
      (item) => item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2,
    );
  });
  const [ativo, setAtivo] = useState(inicial);
  const itens = Children.toArray(children);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nativo = CSS.supports("animation-timeline: view()");
    let quadro = 0;

    // Medidas guardadas: ler o layout a cada quadro custa caro
    let passo = 1;
    let centroPrimeiro = 0;
    const medir = () => {
      const a = el.children[0] as HTMLElement | undefined;
      const b = el.children[1] as HTMLElement | undefined;
      if (!a) return;
      passo = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
      centroPrimeiro = a.offsetLeft + a.offsetWidth / 2;
    };

    const atualizar = () => {
      quadro = 0;
      if (!mq.matches) return;
      const centro = el.scrollLeft + el.clientWidth / 2;
      const pos = (centro - centroPrimeiro) / passo; // posição "contínua" do cartão no centro
      setAtivo(Math.max(0, Math.min(el.children.length - 1, Math.round(pos))));

      // Plano B: navegadores sem animação ligada à rolagem
      if (nativo || reduzir.matches) return;
      Array.from(el.children).forEach((item, i) => {
        const c = item.firstElementChild as HTMLElement;
        const d = Math.max(-1.6, Math.min(1.6, i - pos));
        const a = Math.abs(d);
        if (estante) {
          const lado = Math.max(-1, Math.min(1, d));
          c.style.transform = `perspective(900px) translateX(${-d * 22}%) rotateY(${-lado * 46}deg) translateZ(${-a * 40}px) scale(${1 - a * 0.08})`;
          c.style.opacity = String(1 - Math.min(a, 1) * 0.2);
        } else {
          c.style.transform = `perspective(1000px) rotateY(${-d * 38}deg) translateZ(${-a * 90}px) scale(${1 - a * 0.06})`;
          c.style.opacity = String(1 - Math.min(a, 1) * 0.35);
        }
      });
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    const aoRedimensionar = () => {
      medir();
      if (!mq.matches) {
        Array.from(el.children).forEach((item) => {
          const c = item.firstElementChild as HTMLElement;
          c.style.transform = c.style.opacity = "";
        });
      }
      pedir();
    };

    medir();
    const primeiro = el.children[inicial] as HTMLElement | undefined;
    if (mq.matches && primeiro) el.scrollLeft = primeiro.offsetLeft + primeiro.offsetWidth / 2 - el.clientWidth / 2;
    atualizar();
    el.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", aoRedimensionar);
    mq.addEventListener("change", aoRedimensionar);
    return () => {
      cancelAnimationFrame(quadro);
      el.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", aoRedimensionar);
      mq.removeEventListener("change", aoRedimensionar);
    };
  }, [estante, inicial]);

  const irPara = (i: number) => {
    const el = trilho.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={trilho}
        aria-label={rotulo}
        tabIndex={0}
        data-estante={estante ? "" : undefined}
        style={{ "--cartao": `min(${larguraVw}vw, ${larguraMax}px)` } as React.CSSProperties}
        className={`carrossel relative -mx-5 flex snap-x snap-mandatory ${estante ? "gap-0" : "gap-3"} overflow-x-auto px-[calc(50vw-var(--cartao)/2)] py-8 md:-mx-8 lg:mx-0 lg:gap-6 lg:overflow-visible lg:p-0 ${classeGrade}`}
      >
        {itens.map((filho, i) => (
          <li
            key={i}
            className={`flex w-[var(--cartao)] shrink-0 snap-center ${classeItem}`}
            // na estante, o cartão do centro fica por cima dos vizinhos (muda só quando troca o cartão do centro)
            style={estante ? { zIndex: 50 - Math.abs(i - ativo) } : undefined}
            // na estante, tocar num cartão do lado só o traz para o centro
            onClickCapture={(ev) => {
              if (!estante || i === ativo || !window.matchMedia("(max-width: 1023px)").matches) return;
              ev.preventDefault();
              ev.stopPropagation();
              irPara(i);
            }}
          >
            <div data-giro className="flex w-full">
              {filho}
            </div>
          </li>
        ))}
      </ul>

      {/* navegação: só no celular/tablet */}
      <div className="mt-2 flex items-center justify-center gap-4 lg:hidden">
        <button
          type="button"
          onClick={() => irPara(Math.max(0, ativo - 1))}
          disabled={ativo === 0}
          aria-label="Anterior"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-botao ring-1 ring-ceu transition-opacity disabled:opacity-35"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path d="m15 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex items-center gap-1">
          {itens.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => irPara(i)}
              aria-label={`Ir para o item ${i + 1}`}
              aria-current={i === ativo ? "true" : undefined}
              className="flex h-8 w-6 items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === ativo ? "w-6 bg-botao" : "w-2 bg-marca/30"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => irPara(Math.min(itens.length - 1, ativo + 1))}
          disabled={ativo === itens.length - 1}
          aria-label="Próximo"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-botao ring-1 ring-ceu transition-opacity disabled:opacity-35"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
