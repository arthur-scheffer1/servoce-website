"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * Carrossel 3D de arrastar para o lado (celular e tablet).
 * A rolagem é a nativa do navegador (com encaixe), então nunca trava a página;
 * só o giro dos cartões é calculado a cada quadro, conforme a distância do centro.
 * A partir de `lg` (computador) vira uma grade comum, sem efeito.
 */
export default function Carrossel3D({
  children,
  rotulo,
  classeGrade = "lg:grid-cols-2",
  larguraVw = 76,
  larguraMax = 340,
}: {
  children: React.ReactNode;
  rotulo: string;
  classeGrade?: string;
  /** largura do cartão no celular: % da tela, com um limite em px */
  larguraVw?: number;
  larguraMax?: number;
}) {
  const trilho = useRef<HTMLUListElement>(null);
  const [ativo, setAtivo] = useState(0);
  const itens = Children.toArray(children);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const cartoes = Array.from(el.querySelectorAll<HTMLElement>("[data-giro]"));
      if (!mq.matches) {
        cartoes.forEach((c) => (c.style.transform = c.style.opacity = ""));
        return;
      }
      const centro = el.scrollLeft + el.clientWidth / 2;
      let maisPerto = 0;
      let menor = Infinity;
      cartoes.forEach((c, i) => {
        const item = c.parentElement!;
        const meio = item.offsetLeft + item.offsetWidth / 2;
        const d = Math.max(-1.6, Math.min(1.6, (meio - centro) / item.offsetWidth));
        if (Math.abs(d) < menor) {
          menor = Math.abs(d);
          maisPerto = i;
        }
        if (reduzir.matches) return;
        const a = Math.abs(d);
        c.style.transform = `perspective(1000px) rotateY(${-d * 38}deg) translateZ(${-a * 90}px) scale(${1 - a * 0.06})`;
        c.style.opacity = String(1 - Math.min(a, 1) * 0.35);
      });
      setAtivo(maisPerto);
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    atualizar();
    el.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    mq.addEventListener("change", pedir);
    return () => {
      cancelAnimationFrame(quadro);
      el.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      mq.removeEventListener("change", pedir);
    };
  }, []);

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
        style={
          {
            "--cartao": `min(${larguraVw}vw, ${larguraMax}px)`,
          } as React.CSSProperties
        }
        className={`carrossel -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[calc(50vw-var(--cartao)/2)] py-8 md:-mx-8 lg:mx-0 lg:grid lg:gap-6 lg:overflow-visible lg:p-0 ${classeGrade}`}
      >
        {itens.map((filho, i) => (
          <li key={i} className="flex w-[var(--cartao)] shrink-0 snap-center lg:w-auto">
            <div data-giro className="flex w-full will-change-transform lg:will-change-auto">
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
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-marca-forte ring-1 ring-ceu transition-opacity disabled:opacity-35"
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
                  i === ativo ? "w-6 bg-marca-forte" : "w-2 bg-marca/30"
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
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-marca-forte ring-1 ring-ceu transition-opacity disabled:opacity-35"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
