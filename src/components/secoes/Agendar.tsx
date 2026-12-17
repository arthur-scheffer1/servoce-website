"use client";

import { useEffect, useRef, useState } from "react";
import { whatsLink } from "@/lib/whatsapp";
import { IconeWhatsApp } from "../ilustracoes";

/*
 * Agendamento em formato de mini chat: algumas perguntas curtas, uma de cada vez,
 * e no fim a mensagem sai pronta no WhatsApp da clínica. Nada é salvo no site.
 */

type Etapa = "nome" | "quem" | "modo" | "periodo" | "recado" | "pronto";

const OPCOES = {
  quem: ["Para mim", "Para meu filho ou filha", "Para o casal", "Ainda não sei"],
  modo: ["Presencial", "Online", "Tanto faz"],
  periodo: ["Manhã", "Tarde", "Noite", "Qualquer horário"],
} as const;

type Mensagem = { de: "clinica" | "voce"; texto: string };

export default function Agendar() {
  const [etapa, setEtapa] = useState<Etapa>("nome");
  const [dados, setDados] = useState({ nome: "", quem: "", modo: "", periodo: "", recado: "" });
  const [conversa, setConversa] = useState<Mensagem[]>([
    { de: "clinica", texto: "Oi! Que bom ter você aqui. Como podemos te chamar?" },
  ]);
  const [texto, setTexto] = useState("");
  const fim = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const primeira = useRef(true);

  // mantém a última mensagem à vista, só dentro da janela do chat (não rola a página)
  useEffect(() => {
    const caixa = fim.current?.parentElement;
    if (caixa) caixa.scrollTo({ top: caixa.scrollHeight, behavior: "smooth" });
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    if (etapa === "nome" || etapa === "recado") campo.current?.focus({ preventScroll: true });
  }, [conversa, etapa]);

  const responder = (resposta: string, proxima: Etapa, pergunta: string | null) => {
    setConversa((c) => [
      ...c,
      { de: "voce", texto: resposta },
      ...(pergunta ? [{ de: "clinica" as const, texto: pergunta }] : []),
    ]);
    setEtapa(proxima);
  };

  const enviarNome = (e: React.FormEvent) => {
    e.preventDefault();
    const nome = texto.trim();
    if (nome.length < 2) return;
    setDados((d) => ({ ...d, nome }));
    setTexto("");
    responder(nome, "quem", `Prazer, ${nome.split(" ")[0]}! O atendimento é para quem?`);
  };

  const escolher = (chave: "quem" | "modo" | "periodo", valor: string) => {
    setDados((d) => ({ ...d, [chave]: valor }));
    if (chave === "quem") responder(valor, "modo", "Você prefere atendimento presencial ou online?");
    if (chave === "modo") responder(valor, "periodo", "E qual período costuma funcionar melhor?");
    if (chave === "periodo")
      responder(valor, "recado", "Quer contar um pouco do que está buscando? Se preferir, pode pular.");
  };

  const enviarRecado = (e: React.FormEvent | null, pular = false) => {
    e?.preventDefault();
    const recado = pular ? "" : texto.trim();
    setDados((d) => ({ ...d, recado }));
    setTexto("");
    responder(
      recado || "Prefiro contar na conversa",
      "pronto",
      "Tudo certo! Sua mensagem está pronta. É só enviar pelo WhatsApp que a equipe responde por lá.",
    );
  };

  const recomecar = () => {
    setDados({ nome: "", quem: "", modo: "", periodo: "", recado: "" });
    setConversa([{ de: "clinica", texto: "Vamos de novo. Como podemos te chamar?" }]);
    setTexto("");
    setEtapa("nome");
  };

  const mensagemFinal = [
    "Olá! Vim pelo site da Ser Você e gostaria de agendar uma conversa.",
    "",
    `Nome: ${dados.nome}`,
    `Atendimento: ${dados.quem}`,
    `Modalidade: ${dados.modo}`,
    `Período: ${dados.periodo}`,
    dados.recado ? `Sobre o que busco: ${dados.recado}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const chips = etapa === "quem" || etapa === "modo" || etapa === "periodo" ? OPCOES[etapa] : null;

  return (
    <section
      id="agendar"
      data-fundo="branco"
      data-fundo-celular="azul"
      aria-labelledby="titulo-agendar"
      className="secao"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16">
        <div>
          <p className="font-manuscrita text-3xl text-marca-forte">agende sua conversa</p>
          <h2 id="titulo-agendar" className="mt-2 text-[length:var(--t-h2)] leading-tight text-tinta">
            Algumas perguntas e a mensagem chega pronta no WhatsApp
          </h2>
          <p className="mt-4 max-w-[34rem] text-[length:var(--t-corpo)] leading-relaxed text-suave">
            Responda no seu ritmo. Nada fica salvo no site: no fim, o WhatsApp abre com tudo escrito e você
            só confirma o envio.
          </p>
        </div>

        {/* Janela do chat */}
        <div className="overflow-hidden rounded-[var(--raio-lg)] bg-white shadow-[var(--sombra-3)] ring-1 ring-ceu">
          <div className="flex items-center gap-3 bg-[var(--cor-botao)] px-5 py-3.5 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-compacta-white.png" alt="" width={520} height={265} className="h-4 w-auto" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold">Ser Você</span>
              <span className="block text-sm text-white/85">Clínica de Psicologia Integrada</span>
            </span>
          </div>

          <div
            role="log"
            aria-live="polite"
            aria-label="Conversa de agendamento"
            className="flex h-[22rem] flex-col gap-2.5 overflow-y-auto overscroll-contain bg-[var(--cor-fundo)] px-4 py-5"
          >
            {conversa.map((m, i) => (
              <p
                key={i}
                className={`chat-bolha max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                  m.de === "clinica"
                    ? "self-start rounded-bl-md bg-white text-tinta shadow-[var(--sombra-1)]"
                    : "self-end rounded-br-md bg-[var(--cor-botao)] text-white"
                }`}
              >
                <span className="sr-only">{m.de === "clinica" ? "Ser Você: " : "Você: "}</span>
                {m.texto}
              </p>
            ))}
            <div ref={fim} />
          </div>

          <div className="border-t border-ceu bg-white p-3">
            {etapa === "nome" && (
              <form onSubmit={enviarNome} className="flex gap-2">
                <label htmlFor="chat-nome" className="sr-only">
                  Seu nome
                </label>
                <input
                  ref={campo}
                  id="chat-nome"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  autoComplete="given-name"
                  placeholder="Seu nome"
                  className="chat-campo min-h-11 flex-1 rounded-full bg-[var(--cor-fundo)] px-4 text-tinta"
                />
                <button type="submit" disabled={texto.trim().length < 2} className="btn btn-primario !min-h-11 !px-5">
                  Enviar
                </button>
              </form>
            )}

            {chips && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Escolha uma opção">
                {chips.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => escolher(etapa as "quem" | "modo" | "periodo", o)}
                    className="chat-opcao min-h-11 rounded-full px-4 text-[0.92rem] font-bold text-botao ring-1 ring-[var(--cor-botao)]"
                  >
                    {o}
                  </button>
                ))}
              </div>
            )}

            {etapa === "recado" && (
              <form onSubmit={(e) => enviarRecado(e)} className="flex flex-col gap-2">
                <label htmlFor="chat-recado" className="sr-only">
                  O que você está buscando (opcional)
                </label>
                <textarea
                  ref={campo}
                  id="chat-recado"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  rows={2}
                  maxLength={400}
                  placeholder="Ex.: ansiedade no trabalho, meu filho anda mais quieto…"
                  className="chat-campo resize-none rounded-2xl bg-[var(--cor-fundo)] px-4 py-2.5 text-tinta"
                />
                <div className="flex gap-2">
                  <button type="button" onClick={() => enviarRecado(null, true)} className="btn btn-secundario !min-h-11 flex-1">
                    Pular
                  </button>
                  <button type="submit" disabled={!texto.trim()} className="btn btn-primario !min-h-11 flex-1">
                    Enviar
                  </button>
                </div>
              </form>
            )}

            {etapa === "pronto" && (
              <div className="flex flex-col gap-2">
                <a href={whatsLink(mensagemFinal)} target="_blank" rel="noopener" className="btn btn-primario w-full">
                  <IconeWhatsApp className="h-5 w-5" />
                  Enviar pelo WhatsApp
                </a>
                <button type="button" onClick={recomecar} className="min-h-11 text-sm font-bold text-suave underline-offset-4 hover:underline">
                  Recomeçar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
