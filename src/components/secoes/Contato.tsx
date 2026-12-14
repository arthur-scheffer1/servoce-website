"use client";

import { useRef } from "react";
import { clinica, contato, menu } from "@/content/clinica";
import { whatsLink } from "@/lib/whatsapp";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { Ph } from "../Ph";
import Magnetico from "../movimento/Magnetico";
import { Flor, Florzinha, IconeInstagram, IconeWhatsApp, IconeSeta } from "../ilustracoes";

/** Mapa do Google (incorporado, sem chave de API). Carrega só quando chega perto da tela. */
function Mapa() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(clinica.enderecoMapa)}&z=17&output=embed`;
  return (
    <div className="relative isolate h-full min-h-80 overflow-hidden rounded-[var(--radius-card)] bg-nevoa ring-1 ring-ceu">
      <iframe
        src={src}
        title={`Mapa: ${clinica.endereco}, ${clinica.enderecoComplemento}, ${clinica.cidade}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}

function IconeLocal(p: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...p}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function IconeRelogio(p: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Linha do cartão de informações: ícone + rótulo + conteúdo */
function Linha({ icone, rotulo, children }: { icone: React.ReactNode; rotulo: string; children: React.ReactNode }) {
  return (
    <div data-info className="flex gap-4 py-6 first:pt-0 last:pb-0">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
        {icone}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/70">{rotulo}</h3>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

function CartaoInfo() {
  return (
    <div
      data-infos
      className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-marca-forte via-marca-forte to-marca-escura p-7 text-white shadow-[0_30px_60px_-30px_rgb(11_111_174_/_0.8)] sm:p-9"
    >
      <Flor aria-hidden className="pointer-events-none absolute -right-14 -top-14 -z-10 w-56 opacity-15" cor="#fff" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-marca/40 blur-3xl"
      />

      <div className="flex items-center gap-3">
        <Florzinha className="h-6 w-6" cor="var(--color-sol)" />
        <p className="font-manuscrita text-3xl leading-none">Venha nos visitar</p>
      </div>

      <div className="mt-6 divide-y divide-white/15">
        <Linha icone={<IconeLocal className="h-6 w-6" />} rotulo="Endereço">
          <p className="text-lg font-extrabold leading-snug">
            <Ph>{clinica.endereco}</Ph>
          </p>
          <p className="text-white/85">
            <Ph>{clinica.enderecoComplemento}</Ph>
            <br />
            <Ph>{clinica.cidade}</Ph>
          </p>
          {clinica.mapaUrl && (
            <a
              href={clinica.mapaUrl}
              target="_blank"
              rel="noopener"
              className="group mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[0.95rem] font-extrabold text-marca-forte transition-transform hover:-translate-y-0.5"
            >
              Como chegar
              <IconeSeta className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
        </Linha>

        <Linha icone={<IconeRelogio className="h-6 w-6" />} rotulo="Horários">
          {clinica.horarios.map((h) => (
            <p key={h.dias}>
              <span className="text-lg font-extrabold">{h.dias}</span>
              <span className="block text-white/85">
                <Ph>{h.horas}</Ph>
              </span>
            </p>
          ))}
          <ul className="mt-3 flex flex-wrap gap-2">
            {clinica.modalidades.split(" e ").map((m) => (
              <li
                key={m}
                className="rounded-full bg-sol px-3 py-1 text-sm font-extrabold capitalize text-tinta"
              >
                {m}
              </li>
            ))}
          </ul>
        </Linha>

        <div data-info className="grid gap-3 pt-6 sm:grid-cols-2">
          <a
            href={whatsLink()}
            target="_blank"
            rel="noopener"
            className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <IconeWhatsApp className="h-6 w-6 shrink-0" />
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-white/70">WhatsApp</span>
              <span className="font-extrabold">
                <Ph>{clinica.whatsappExibicao}</Ph>
              </span>
            </span>
          </a>
          <a
            href={clinica.instagramUrl}
            target="_blank"
            rel="noopener"
            className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <IconeInstagram className="h-6 w-6 shrink-0" />
            <span className="min-w-0">
              <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-white/70">Instagram</span>
              <span className="block truncate font-extrabold">@{clinica.instagram}</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Contato() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        gsap.from("[data-infos]", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-infos]", start: "top 88%", once: true },
        });
        gsap.from("[data-info]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-infos]", start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="contato" ref={ref} data-fundo="#ffffff" aria-labelledby="titulo-contato" className="secao pb-16">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <p className="sobretitulo">contato</p>
            <div data-pouso className="h-1 w-6 self-end" />
          </div>
          <h2 id="titulo-contato" className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
            {contato.titulo}
          </h2>
          <p className="mt-4 text-lg text-suave">{contato.texto}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Magnetico>
              <a
                href={whatsLink()}
                target="_blank"
                rel="noopener"
                className="btn btn-primario w-full text-lg sm:w-auto"
              >
                <IconeWhatsApp className="h-6 w-6" />
                Conversar pelo WhatsApp
              </a>
            </Magnetico>
            <a href={clinica.instagramUrl} target="_blank" rel="noopener" className="btn btn-secundario">
              <IconeInstagram className="h-5 w-5" />
              Seguir no Instagram
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <CartaoInfo />
          <Mapa />
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  const ref = useRef<HTMLElement>(null);
  const marca = clinica.nome;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Efeito ligado à rolagem só em telas maiores: no celular ele travava a rolagem
      mm.add(MQ.tablet, () => {
        // O conteúdo sobe de leve enquanto o rodapé entra na tela
        gsap.from("[data-rodape-conteudo]", {
          yPercent: -18,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 35%", scrub: true },
        });
      });
      mm.add(MQ.movimento, () => {
        // Letras do nome gigante nascendo de baixo
        gsap.from("[data-letra]", {
          yPercent: 110,
          rotate: 6,
          duration: 1.2,
          stagger: 0.06,
          ease: "expo.out",
          force3D: true,
          scrollTrigger: { trigger: "[data-marca]", start: "top 95%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-marca-forte to-marca-escura text-white"
    >
      <Flor aria-hidden className="absolute -right-16 -top-16 w-72 opacity-15" cor="#fff" />
      <div data-rodape-conteudo className="wrap relative grid gap-10 pt-16 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-white.png"
            alt="Ser Você – Clínica de Psicologia Integrada"
            width={900}
            height={477}
            className="h-auto w-56"
            loading="lazy"
          />
          <p className="mt-4 font-manuscrita text-3xl text-white">{clinica.slogan}</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/80">Navegue</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="link-linha inline-flex min-h-11 items-center font-semibold">
                  {m.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white/80">Responsável técnica</h2>
          <p className="mt-3 font-semibold">
            <Ph>{clinica.responsavelTecnico.nome}</Ph>
          </p>
          <p className="mt-1">
            <Ph>{clinica.responsavelTecnico.crp}</Ph>
          </p>
          <p className="mt-4 text-sm text-white/85">
            Atendimento em conformidade com o Código de Ética Profissional do Psicólogo (CFP).
          </p>
        </div>
      </div>

      {/* Nome gigante, mesma fonte dos títulos (Nunito Black) */}
      <div className="wrap relative">
        <p
          data-marca
          aria-hidden
          className="flex select-none justify-center overflow-hidden whitespace-nowrap pb-[0.04em] text-[clamp(4.5rem,18vw,15rem)] font-black leading-[0.95] tracking-[-0.04em]"
        >
          {Array.from(marca).map((l, i) => (
            <span
              key={i}
              data-letra
              className="inline-block text-white/85 md:bg-gradient-to-b md:from-white md:to-white/25 md:bg-clip-text md:text-transparent"
            >
              {l === " " ? " " : l}
            </span>
          ))}
        </p>
      </div>

      <div className="relative border-t border-white/20">
        <div className="wrap flex flex-col gap-2 pb-28 pt-6 text-sm sm:pb-6 text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>© 2026 {clinica.nomeCompleto}</p>
            <p className="mt-1 max-w-xl">
              Este site não tem cadastro nem formulários. O contato acontece pelo WhatsApp e o mapa é fornecido pelo
              Google, cada um com sua própria política de privacidade.
            </p>
          </div>
          <p className="flex items-center gap-1.5">
            <Florzinha className="h-4 w-4" cor="#fff" /> CVV 188 · SAMU 192
          </p>
        </div>
      </div>
    </footer>
  );
}
