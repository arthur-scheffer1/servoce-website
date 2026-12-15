"use client";

import { useEffect, type RefObject } from "react";

/**
 * Trilhos horizontais com encaixe (scroll-snap) no celular.
 *
 * Enquanto o trilho ainda está se mexendo (embalo ou encaixe do cartão no centro),
 * o navegador "prende" o próximo toque nele: arrastar para cima ou para baixo não
 * rola a página até o cartão parar. Aqui, quando o gesto é vertical e a página não
 * se mexeu sozinha, rolamos a página nós mesmos, acompanhando o dedo e com embalo
 * ao soltar. Quando o navegador já rola a página, não fazemos nada.
 */
export function useRolagemLivre(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: coarse)").matches) return;

    // distância vertical do dedo antes de decidir quem rola a página
    const LIMIAR = 26;
    let x0 = 0;
    let y0 = 0;
    let topo0 = 0;
    let modo: "decidindo" | "nativo" | "manual" | "horizontal" = "decidindo";
    let ultY = 0;
    let ultT = 0;
    let vel = 0; // px/ms, positivo = dedo descendo
    let embalo = 0;

    const pararEmbalo = () => {
      cancelAnimationFrame(embalo);
      embalo = 0;
    };

    const inicio = (e: TouchEvent) => {
      pararEmbalo();
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      x0 = t.clientX;
      y0 = t.clientY;
      topo0 = window.scrollY;
      ultY = y0;
      ultT = performance.now();
      vel = 0;
      modo = "decidindo";
    };

    const mover = (e: TouchEvent) => {
      if (e.touches.length !== 1 || modo === "nativo" || modo === "horizontal") return;
      const t = e.touches[0];
      const dx = t.clientX - x0;
      const dy = t.clientY - y0;
      const agora = performance.now();
      const dt = agora - ultT;
      if (dt > 0) vel = vel * 0.4 + ((t.clientY - ultY) / dt) * 0.6;
      ultY = t.clientY;
      ultT = agora;

      if (modo === "decidindo") {
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
          modo = "horizontal";
          return;
        }
        if (Math.abs(dy) < LIMIAR) return;
        // se a página já andou, o navegador está cuidando da rolagem
        modo = Math.abs(window.scrollY - topo0) > 3 ? "nativo" : "manual";
        if (modo === "nativo") return;
      }
      window.scrollTo({ top: topo0 - dy, behavior: "instant" });
    };

    const fim = () => {
      if (modo !== "manual") return;
      modo = "decidindo";
      // embalo: a página continua rolando e desacelera, como na rolagem nativa
      let v = -vel; // px/ms no sentido da rolagem
      if (Math.abs(v) < 0.15) return;
      let anterior = performance.now();
      const passo = (agora: number) => {
        const dt = Math.min(32, agora - anterior);
        anterior = agora;
        window.scrollBy({ top: v * dt, behavior: "instant" });
        v *= Math.pow(0.996, dt);
        embalo = Math.abs(v) > 0.02 ? requestAnimationFrame(passo) : 0;
      };
      embalo = requestAnimationFrame(passo);
    };

    el.addEventListener("touchstart", inicio, { passive: true });
    el.addEventListener("touchmove", mover, { passive: true });
    el.addEventListener("touchend", fim, { passive: true });
    el.addEventListener("touchcancel", fim, { passive: true });
    // qualquer toque fora do trilho para o embalo
    window.addEventListener("touchstart", pararEmbalo, { passive: true });
    return () => {
      pararEmbalo();
      el.removeEventListener("touchstart", inicio);
      el.removeEventListener("touchmove", mover);
      el.removeEventListener("touchend", fim);
      el.removeEventListener("touchcancel", fim);
      window.removeEventListener("touchstart", pararEmbalo);
    };
  }, [ref]);
}
