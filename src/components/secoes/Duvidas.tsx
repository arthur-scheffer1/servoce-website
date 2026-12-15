"use client";

import { useRef, useState } from "react";
import { faq } from "@/content/clinica";
import { whatsLink } from "@/lib/whatsapp";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { Ph } from "../Ph";
import Desabrochar from "../movimento/Desabrochar";
import Carrossel3D from "../movimento/Carrossel3D";
import { Flor, Florzinha, Ramo, IconeWhatsApp } from "../ilustracoes";

/** Cartão que vira ao toque: pergunta na frente, resposta no verso. */
function CartaoVira({ numero, pergunta, resposta }: { numero: number; pergunta: string; resposta: string }) {
  const [virado, setVirado] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setVirado((v) => !v)}
      aria-expanded={virado}
      className="group w-full text-left [perspective:1200px]"
    >
      <span
        className="grid h-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: virado ? "rotateY(180deg)" : "none" }}
      >
        {/* Frente: a pergunta */}
        <span
          aria-hidden={virado}
          className="relative flex min-h-[19rem] flex-col overflow-hidden rounded-[var(--radius-card)] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(23_50_74_/_0.5)] ring-1 ring-ceu [backface-visibility:hidden] [grid-area:1/1] sm:p-7"
        >
          <Flor
            aria-hidden
            className="pointer-events-none absolute -bottom-14 -right-14 w-32 text-ceu transition-transform duration-700 group-hover:rotate-45"
          />
          <span className="font-manuscrita text-4xl leading-none text-marca">{String(numero).padStart(2, "0")}</span>
          <span className="mt-4 text-xl font-black leading-snug text-tinta sm:text-[1.35rem]">{pergunta}</span>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold text-botao">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-nevoa transition-transform duration-500 group-hover:rotate-180">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" strokeLinecap="round" />
                <path d="M18 3v4h-4M6 21v-4h4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="lg:hidden">Toque</span>
            <span className="hidden lg:inline">Clique</span> para ver a resposta
          </span>
        </span>

        {/* Verso: a resposta */}
        <span
          aria-hidden={!virado}
          className="relative flex min-h-[19rem] flex-col overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-marca-forte to-marca-escura p-6 text-white shadow-[0_24px_50px_-28px_rgb(11_111_174_/_0.9)] [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)] sm:p-7"
        >
          <Florzinha aria-hidden className="absolute right-5 top-5 h-7 w-7" cor="var(--color-sol)" />
          <span className="pr-10 text-sm font-extrabold uppercase tracking-[0.12em] text-white/70">{pergunta}</span>
          <span className="mt-3 text-[0.98rem] leading-relaxed">
            <Ph>{resposta}</Ph>
          </span>
          <span className="mt-auto pt-5 text-sm font-bold text-white/75">
            <span className="lg:hidden">Toque</span>
            <span className="hidden lg:inline">Clique</span> para voltar
          </span>
        </span>
      </span>
    </button>
  );
}

export default function Duvidas() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Computador: os cartões caem na grade girando, como cartas distribuídas
      mm.add(MQ.desktop, () => {
        gsap.from("[data-perguntas] li", {
          y: 60,
          clearProps: "transform",
          rotateY: -35,
          rotateZ: -4,
          autoAlpha: 0,
          transformPerspective: 1000,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-perguntas]", start: "top 80%", once: true },
        });
      });
      // Celular/tablet: o carrossel entra subindo
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-perguntas]", {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-perguntas]", start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="duvidas" ref={ref} data-fundo="azul" data-fundo-celular="branco" aria-labelledby="titulo-duvidas" className="secao">
      <div className="wrap grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3">
            <Desabrochar className="w-11">
              <Flor className="w-full text-marca" />
            </Desabrochar>
            <p className="sobretitulo">dúvidas</p>
            <div data-pouso className="h-1 w-6 self-end" />
          </div>
          <h2 id="titulo-duvidas" className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-[2.75rem]">
            {faq.titulo}
          </h2>
          <p className="mt-4 text-lg text-suave">
            Escolha uma pergunta e vire o cartão para ver a resposta. Não encontrou o que procurava? Pergunte direto pra gente.
          </p>
          <a
            href={whatsLink("Olá! Tenho uma dúvida antes de agendar.")}
            target="_blank"
            rel="noopener"
            className="btn btn-primario mt-7"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Tirar uma dúvida
          </a>
          <Desabrochar className="mt-10 hidden w-28 text-marca lg:block">
            <Ramo className="w-full" />
          </Desabrochar>
        </div>

        <div data-perguntas className="min-w-0">
          <Carrossel3D rotulo="Dúvidas frequentes" larguraVw={78} larguraMax={340}>
            {faq.itens.map((f, i) => (
              <CartaoVira key={i} numero={i + 1} pergunta={f.pergunta} resposta={f.resposta} />
            ))}
          </Carrossel3D>
        </div>
      </div>
    </section>
  );
}
