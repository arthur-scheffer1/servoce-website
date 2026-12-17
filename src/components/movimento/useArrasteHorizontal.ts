"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Arraste dos trilhos horizontais no celular, sem nunca prender a rolagem da página.
 *
 * O trilho recebe `touch-action: pan-y`: o navegador só cuida da rolagem vertical
 * (a da página), sempre livre, mesmo com o trilho ainda em movimento. O arraste para
 * o lado é feito aqui: o trilho acompanha o dedo e, ao soltar, desliza até o cartão
 * mais próximo, levando em conta a velocidade do gesto. Um gesto na diagonal move as
 * duas coisas ao mesmo tempo.
 *
 * `alvos` devolve a posição de rolagem (scrollLeft) de cada cartão.
 */
export function useArrasteHorizontal(ref: RefObject<HTMLElement | null>, alvos: () => number[]) {
  const alvosRef = useRef(alvos);
  useEffect(() => {
    alvosRef.current = alvos;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: coarse)").matches) return;
    el.style.touchAction = "pan-y";

    let x0 = 0;
    let y0 = 0;
    let esq0 = 0;
    let modo: "decidindo" | "horizontal" | "vertical" = "decidindo";
    let ultX = 0;
    let ultT = 0;
    let vel = 0; // px/ms do dedo (positivo = para a direita)
    let anim = 0;
    let indice0 = 0;

    const maisProximo = (pos: number, lista: number[]) => {
      let melhor = 0;
      for (let i = 1; i < lista.length; i++) if (Math.abs(lista[i] - pos) < Math.abs(lista[melhor] - pos)) melhor = i;
      return melhor;
    };
    const soltarEncaixe = () => (el.style.scrollSnapType = "none");
    const voltarEncaixe = () => (el.style.scrollSnapType = "");
    const parar = () => {
      if (anim) cancelAnimationFrame(anim);
      anim = 0;
    };

    const deslizar = (destino: number) => {
      const de = el.scrollLeft;
      const dist = destino - de;
      if (Math.abs(dist) < 1) return voltarEncaixe();
      // mais rápido quando o gesto foi rápido
      const dur = Math.max(260, Math.min(620, Math.abs(dist) / Math.max(Math.abs(vel), 0.6) + 180));
      const t0 = performance.now();
      const passo = (agora: number) => {
        const p = Math.min(1, (agora - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.scrollLeft = de + dist * e;
        if (p < 1) anim = requestAnimationFrame(passo);
        else {
          anim = 0;
          voltarEncaixe();
        }
      };
      anim = requestAnimationFrame(passo);
    };

    const inicio = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      x0 = ultX = t.clientX;
      y0 = t.clientY;
      ultT = performance.now();
      vel = 0;
      modo = "decidindo";
    };

    const mover = (e: TouchEvent) => {
      if (e.touches.length !== 1 || modo === "vertical") return;
      const t = e.touches[0];
      const dx = t.clientX - x0;
      const dy = t.clientY - y0;
      if (modo === "decidindo") {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.2) {
          // gesto vertical: a página rola e o trilho termina o que estava fazendo
          modo = "vertical";
          return;
        }
        modo = "horizontal";
        // pega o trilho onde ele estiver, mesmo no meio de um deslize
        parar();
        soltarEncaixe();
        esq0 = el.scrollLeft;
        x0 = t.clientX;
        indice0 = maisProximo(esq0, alvosRef.current());
      }
      const agora = performance.now();
      const dt = agora - ultT;
      if (dt > 0) vel = vel * 0.3 + ((t.clientX - ultX) / dt) * 0.7;
      ultX = t.clientX;
      ultT = agora;
      const max = el.scrollWidth - el.clientWidth;
      let pos = esq0 - (t.clientX - x0);
      // resistência nas pontas
      if (pos < 0) pos = pos * 0.35;
      else if (pos > max) pos = max + (pos - max) * 0.35;
      el.scrollLeft = pos;
    };

    const fim = () => {
      if (modo !== "horizontal") return;
      modo = "decidindo";
      const lista = alvosRef.current();
      if (!lista.length) return voltarEncaixe();
      // velocidade "puxa" um cartão para a frente; no máximo um cartão por gesto rápido
      const projetado = el.scrollLeft - vel * 180;
      let i = maisProximo(projetado, lista);
      i = Math.max(indice0 - 1, Math.min(indice0 + 1, i));
      if (Math.abs(vel) > 0.35 && i === indice0) i = Math.max(0, Math.min(lista.length - 1, indice0 - Math.sign(vel)));
      const max = el.scrollWidth - el.clientWidth;
      deslizar(Math.max(0, Math.min(max, lista[i])));
    };

    el.addEventListener("touchstart", inicio, { passive: true });
    el.addEventListener("touchmove", mover, { passive: true });
    el.addEventListener("touchend", fim, { passive: true });
    el.addEventListener("touchcancel", fim, { passive: true });
    return () => {
      parar();
      el.style.touchAction = "";
      voltarEncaixe();
      el.removeEventListener("touchstart", inicio);
      el.removeEventListener("touchmove", mover);
      el.removeEventListener("touchend", fim);
      el.removeEventListener("touchcancel", fim);
    };
  }, [ref]);
}
