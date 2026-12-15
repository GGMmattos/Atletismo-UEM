"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import FotoEnquadrada from "@/components/FotoEnquadrada";
import { formatarData } from "@/lib/format";
import type { NoticiaMeta } from "@/lib/types";

const BOTAO =
  "flex h-10 w-10 items-center justify-center rounded-full border border-uem-white/30 text-uem-white transition-[background-color,border-color,opacity,transform] duration-200 ease-out-strong enabled:hover:border-uem-white enabled:hover:bg-uem-white/10 enabled:active:scale-[0.95] disabled:opacity-30";

/** Faixa de notícias recentes da Home: cartões com foto em um carrossel horizontal. */
export default function CarrosselDestaques({ noticias }: { noticias: NoticiaMeta[] }) {
  const lista = useRef<HTMLUListElement>(null);
  const [noInicio, setNoInicio] = useState(true);
  const [noFim, setNoFim] = useState(false);

  function atualizar() {
    const el = lista.current;
    if (!el) return;
    setNoInicio(el.scrollLeft <= 4);
    setNoFim(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  useEffect(() => {
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  function rolar(direcao: 1 | -1) {
    const el = lista.current;
    if (el) el.scrollBy({ left: direcao * (el.clientWidth + 12) });
  }

  if (noticias.length === 0) return null;

  return (
    <section aria-label="Últimas notícias" className="bg-uem-black text-uem-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-3 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            <span aria-hidden="true" className="h-1 w-8 rounded-full bg-uem-green" />
            Últimas notícias
          </h2>
          <div className="flex items-center gap-2">
            <Link href="/noticias" className="mr-2 text-sm font-medium text-uem-green hover:underline">
              Ver todas
            </Link>
            <button type="button" onClick={() => rolar(-1)} disabled={noInicio} aria-label="Notícias anteriores" className={BOTAO}>
              <Icone d="M15 18l-6-6 6-6" />
            </button>
            <button type="button" onClick={() => rolar(1)} disabled={noFim} aria-label="Próximas notícias" className={BOTAO}>
              <Icone d="M9 6l6 6-6 6" />
            </button>
          </div>
        </div>

        <ul
          ref={lista}
          onScroll={atualizar}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {noticias.map((noticia) => (
            <li
              key={noticia.slug}
              className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-1.5rem)/3)]"
            >
              <Link
                href={`/noticias/${noticia.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-uem-white/5 transition-colors hover:bg-uem-white/10 focus-visible:-outline-offset-2"
              >
                {noticia.capa && (
                  <div className="relative aspect-[3/2] shrink-0 overflow-hidden">
                    <FotoEnquadrada src={noticia.capa} alt={noticia.capaAlt ?? ""} />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  {noticia.data && (
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-uem-green">
                      {formatarData(noticia.data)}
                    </p>
                  )}
                  <h3 className="mt-2 line-clamp-3 font-display text-2xl font-bold uppercase leading-tight tracking-tight">
                    {noticia.titulo}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-uem-white/70">{noticia.resumo}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Icone({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
