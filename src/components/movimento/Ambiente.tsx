"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Barra de progresso de leitura + transição suave da cor de fundo.
 * Cada <section data-fundo="branco|azul"> define o tom do fundo quando está no centro da tela
 * (data-fundo-celular, se houver, vale no celular).
 *
 * Desempenho: a cor muda numa camada fixa atrás do conteúdo (e não numa
 * variável CSS do <body>), assim o navegador não recalcula a página inteira.
 */
export default function Ambiente() {
  const barra = useRef<HTMLDivElement>(null);
  const fundo = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(barra.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 0.3 },
    });

    let corAtual = "";
    const celular = window.matchMedia("(max-width: 767px)");
    const secoes = gsap.utils.toArray<HTMLElement>("[data-fundo]");
    secoes.forEach((s) => {
      ScrollTrigger.create({
        trigger: s,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          const cor = (celular.matches && s.dataset.fundoCelular) || s.dataset.fundo!;
          if (!self.isActive || cor === corAtual) return;
          corAtual = cor;
          fundo.current!.dataset.tom = cor;
        },
      });
    });

    // Pré-aquecimento: inicializa as animações de entrada das seções nos momentos
    // ociosos logo após o carregamento. Sem isso, numa rolagem rápida dezenas delas
    // são montadas no mesmo quadro (medindo SVGs e estilos), e a rolagem engasga.
    const ocioso: (cb: () => void) => number =
      typeof window.requestIdleCallback === "function"
        ? (cb) => window.requestIdleCallback(cb, { timeout: 600 })
        : (cb) => window.setTimeout(cb, 50);
    let cancelado = false;
    let fila: gsap.core.Animation[] = [];
    const aquecer = () => {
      if (cancelado) return;
      const a = fila.shift();
      if (!a) return;
      if (a.progress() === 0 && a.paused()) a.progress(0.0001, true).progress(0, true);
      ocioso(aquecer);
    };
    // espera as outras seções criarem suas animações antes de montar a fila
    const inicio = window.setTimeout(() => {
      fila = ScrollTrigger.getAll()
        .map((st) => st.animation)
        .filter((a): a is gsap.core.Animation => !!a && a.progress() === 0 && a.paused());
      ocioso(aquecer);
    }, 1500);
    return () => {
      cancelado = true;
      window.clearTimeout(inicio);
    };
  });

  return (
    <>
      <div
        ref={fundo}
        aria-hidden
        className="fundo-pagina pointer-events-none fixed inset-0 -z-10 [transform:translateZ(0)]"
      />
      <div
        ref={barra}
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-marca to-marca-forte will-change-transform"
      />
    </>
  );
}
