"use client";

import { useRef } from "react";
import Image from "next/image";
import { equipe } from "@/content/clinica";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import FotoPlaceholder from "../FotoPlaceholder";
import Desabrochar from "../movimento/Desabrochar";
import { Ph } from "../Ph";
import { Flor, IconeWhatsApp } from "../ilustracoes";
import { whatsLink } from "@/lib/whatsapp";

/** Nomes entre [colchetes] ainda são placeholders */
const temNome = (nome: string) => !nome.startsWith("[");
const primeiroNome = (nome: string) => nome.split(" ")[0];
const mensagemAgendar = (nome: string, funcao: string) =>
  temNome(nome)
    ? `Olá! Vim pelo site da Ser Você e gostaria de agendar um atendimento com a ${nome}.`
    : `Olá! Vim pelo site da Ser Você e gostaria de saber mais sobre o atendimento com a ${funcao.toLowerCase()}.`;

export default function Equipe() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        gsap.from("[data-pessoa]", {
          y: 70,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-pessoas]", start: "top 82%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="equipe" ref={ref} data-fundo="#eef7fe" aria-labelledby="titulo-equipe" className="secao">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <Desabrochar className="w-11">
                <Flor className="w-full text-marca" />
              </Desabrochar>
              <p className="sobretitulo">equipe</p>
              <div data-pouso className="h-1 w-6 self-end" />
            </div>
            <h2 id="titulo-equipe" className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-[2.75rem]">
              {equipe.titulo}
            </h2>
            <p className="mt-4 text-lg text-suave">{equipe.intro}</p>
          </div>
          <p className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-extrabold text-marca-forte ring-1 ring-ceu lg:self-end">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden
            >
              <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" strokeLinejoin="round" />
              <path d="m8.5 12 2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Psicólogas com registro ativo no CRP
          </p>
        </div>

        <ul data-pessoas className="mt-12 flex flex-wrap justify-center gap-6">
          {equipe.pessoas.map((p, i) => (
            <li
              key={i}
              data-pessoa
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-4 pb-6 shadow-[0_20px_50px_-35px_rgb(23_50_74_/_0.6)] ring-1 ring-ceu transition-transform duration-500 hover:-translate-y-1.5">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-[1.25rem]">
                  <div className="transition-transform duration-700 ease-[var(--ease-suave)] group-hover:scale-[1.04]">
                    {p.foto ? (
                      <Image
                        src={p.foto}
                        alt={`Retrato de ${p.nome}`}
                        placeholder="blur"
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                        className="aspect-[4/5] w-full object-cover"
                        style={{ objectPosition: p.fotoPosicao ?? "50% 20%" }}
                      />
                    ) : (
                      <FotoPlaceholder rotulo="retrato" className="aspect-[4/5] w-full" />
                    )}
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-2 pt-5">
                  <p className="text-sm font-extrabold uppercase tracking-[0.1em] text-marca-forte">{p.funcao}</p>
                  <h3 className="mt-1 text-xl font-black leading-tight">
                    <Ph>{p.nome}</Ph>
                  </h3>
                  <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-lg bg-nevoa px-2.5 py-1 text-sm font-extrabold text-tinta">
                    <Ph>{p.crp}</Ph>
                  </p>
                  <p className="mt-3 text-[0.95rem] font-semibold text-tinta">{p.abordagem}</p>
                  <p className="mt-1 text-sm text-suave">
                    <Ph>{p.formacao}</Ph>
                  </p>
                  <blockquote className="mt-auto border-l-2 border-sol pl-3 pt-4 text-[0.95rem] italic text-suave">
                    <Ph>{p.frase}</Ph>
                  </blockquote>
                  <a
                    href={whatsLink(mensagemAgendar(p.nome, p.funcao))}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-secundario mt-5 w-full min-h-12 gap-2 whitespace-nowrap px-3 text-[0.9rem]"
                  >
                    <IconeWhatsApp className="h-5 w-5 shrink-0" />
                    {temNome(p.nome) ? `Agendar com ${primeiroNome(p.nome)}` : "Agendar"}
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
