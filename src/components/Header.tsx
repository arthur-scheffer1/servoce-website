"use client";

import { useEffect, useRef, useState } from "react";
import { menu, clinica } from "@/content/clinica";
import { whatsLink } from "@/lib/whatsapp";
import { IconeWhatsApp, IconeInstagram, Florzinha } from "./ilustracoes";

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [ativo, setAtivo] = useState("");
  // Aba deslizante: bordas esquerda/direita (px, medidas dentro da lista) e sentido do último movimento
  const [aba, setAba] = useState({ l: 0, r: 0, dir: "dir", visivel: false, anima: false });
  const lista = useRef<HTMLUListElement>(null);
  const anterior = useRef("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      if (y < window.innerHeight * 0.5) setAtivo("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = menu.map((m) => m.href.slice(1));
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtivo(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    const fechar = () => setAberto(false);
    window.addEventListener("servoce:navegou", fechar);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("servoce:navegou", fechar);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const medir = () => {
      const alvo = ativo ? ul.querySelector<HTMLElement>(`[data-id="${ativo}"]`) : null;
      if (!alvo) {
        setAba((a) => ({ ...a, visivel: false, anima: false }));
        anterior.current = "";
        return;
      }
      const l = alvo.offsetLeft;
      const r = ul.offsetWidth - (l + alvo.offsetWidth);
      const ids = menu.filter((m) => m.principal).map((m) => m.href.slice(1));
      const foiParaDireita = ids.indexOf(ativo) >= ids.indexOf(anterior.current);
      const veioDeOutra = anterior.current !== "" && anterior.current !== ativo;
      setAba({ l, r, dir: foiParaDireita ? "dir" : "esq", visivel: true, anima: veioDeOutra });
      anterior.current = ativo;
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [ativo]);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <>
      <a
        href="#conteudo"
        className="btn btn-primario !fixed left-4 top-3 z-[110] -translate-y-24 focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <header className="fixed inset-x-0 top-0 z-[100] pt-2.5">
        <div className="flex justify-center px-4">
          <div
            className={`vidro flex h-11 w-full max-w-[17rem] items-center justify-between gap-2 rounded-full pl-3.5 pr-1 sm:max-w-[20rem] lg:w-auto lg:max-w-none lg:gap-2 transition-[background-color,box-shadow] duration-500 ${
              rolou || aberto ? "vidro-ativo" : ""
            }`}
          >
            <a
              href="#inicio"
              className="flex min-h-11 items-center"
              aria-label="Ser Você – início"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-compacta-white.png"
                alt="Ser Você – Clínica de Psicologia Integrada"
                width={520}
                height={265}
                className="h-7 w-auto"
              />
            </a>

            <nav aria-label="Principal" className="hidden lg:block">
              <ul ref={lista} className="relative flex items-center gap-1">
                {/* Aba deslizante: uma pílula do tamanho da lista, recortada por clip-path.
                    As duas bordas andam com tempos diferentes, então ela "estica" ao trocar de item. */}
                <span
                  aria-hidden
                  data-dir={aba.dir}
                  data-anima={aba.anima ? "1" : "0"}
                  className="aba-pilula pointer-events-none absolute inset-0"
                  style={
                    {
                      "--aba-l": `${aba.l}px`,
                      "--aba-r": `${aba.r}px`,
                      opacity: aba.visivel ? 1 : 0,
                    } as React.CSSProperties
                  }
                />
                {menu
                  .filter((m) => m.principal)
                  .map((m) => {
                    const atual = ativo === m.href.slice(1);
                    return (
                      <li key={m.href}>
                        <a
                          href={m.href}
                          data-id={m.href.slice(1)}
                          aria-current={atual ? "location" : undefined}
                          className={`relative inline-flex min-h-9 items-center rounded-full px-2.5 text-[0.85rem] font-bold transition-colors ${
                            atual
                              ? "text-white"
                              : "text-white/85 hover:text-white"
                          }`}
                        >
                          {m.rotulo}
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAberto((v) => !v)}
                aria-expanded={aberto}
                aria-controls="menu-movel"
                aria-label={aberto ? "Fechar menu" : "Abrir menu"}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/60 text-botao ring-1 ring-white/80 lg:hidden"
              >
                <span className="sr-only">
                  {aberto ? "Fechar menu" : "Abrir menu"}
                </span>
                <span
                  aria-hidden
                  className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${aberto ? "rotate-45" : "-translate-y-1.5"}`}
                />
                <span
                  aria-hidden
                  className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${aberto ? "-rotate-45" : "translate-y-1.5"}`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu móvel em tela cheia */}
      <div
        id="menu-movel"
        hidden={!aberto}
        className="fixed inset-0 z-[99] overflow-y-auto bg-white pt-[var(--header-h)] lg:hidden"
      >
        <Florzinha
          className="pointer-events-none absolute -right-6 bottom-24 w-32 text-nevoa"
          cor="var(--color-ceu)"
        />
        <nav
          aria-label="Menu"
          className="wrap flex min-h-full flex-col pb-10 pt-6"
        >
          <ul className="flex flex-col">
            {menu.map((m, i) => (
              <li key={m.href} className="border-b border-ceu/70">
                <a
                  href={m.href}
                  className="flex min-h-16 items-center justify-between text-2xl font-extrabold text-tinta"
                  style={{
                    animation: aberto
                      ? `entrar-menu .5s ${i * 0.05}s both cubic-bezier(.22,1,.36,1)`
                      : undefined,
                  }}
                >
                  {m.rotulo}
                  <span className="font-manuscrita text-lg font-normal text-marca-forte">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsLink()}
              target="_blank"
              rel="noopener"
              className="btn btn-primario w-full"
            >
              <IconeWhatsApp className="h-5 w-5" /> Conversar pelo WhatsApp
            </a>
            <a
              href={clinica.instagramUrl}
              target="_blank"
              rel="noopener"
              className="btn btn-secundario w-full"
            >
              <IconeInstagram className="h-5 w-5" /> @{clinica.instagram}
            </a>
          </div>
        </nav>
        <style>{`@keyframes entrar-menu{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
      </div>
    </>
  );
}
