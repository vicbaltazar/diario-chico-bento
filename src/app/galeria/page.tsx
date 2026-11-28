"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PixelDivider, PixelBadgeRow } from "@/components/pixel-decor";

type FotoItem = {
  src: string;
  legenda: string;
  tag: string;
};

const fotos: FotoItem[] = [
  {
    src: "/images/galeria/terra.jpg",
    legenda: "brincando com a terra do jardim, sujando as patinhas",
    tag: "🌱 Jardim",
  },
  {
    src: "/images/galeria/quintal.jpg",
    legenda: "Fiscalizando a bancada da varanda",
    tag: "👀 Fiscal",
  },
  {
    src: "/images/galeria/soninho.jpg",
    legenda: "Cochilo no travesseiro, sem hora pra acabar",
    tag: "💤 Soneca",
  },
  {
    src: "/images/galeria/bagunca.jpg",
    legenda: "Escalando a grade em busca de aventura",
    tag: "🐾 Aventura",
  },
];

const tagsFiltro = ["Todas", ...fotos.map((f) => f.tag)];

const selosGaleria = [
  { src: "/stamps/ilovemycat.png", alt: "I love my cat" },
  { src: "/stamps/cat2.png", alt: "I love cats" },
  { src: "/stamps/warriors.gif", alt: "Gato na floresta" },
];

export default function Galeria() {
  const [tagAtiva, setTagAtiva] = useState("Todas");
  const [fotoSelecionada, setFotoSelecionada] = useState<FotoItem | null>(null);

  const fotosVisiveis =
    tagAtiva === "Todas"
      ? fotos
      : fotos.filter((foto) => foto.tag === tagAtiva);

  return (
    <main className="min-h-screen bg-[#FFFAF0] px-6 py-10 text-[#30352F]">
      <div className="mx-auto max-w-5xl">
        {/* Topo com link de volta e blinkie colorido */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-bold text-[#407516] transition hover:text-[#EB5D70]"
          >
            ← Voltar para o início
          </Link>

          <img
            src="/blinkies/colourmyworld.gif"
            alt="Color my world"
            className="h-auto w-auto select-none"
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        <header className="mt-10 max-w-3xl">
          <p className="font-bold uppercase tracking-wider text-[#407516]">
            Galeria de fotos
          </p>

          <h1 className="mt-3 text-5xl font-black leading-tight md:text-6xl">
            Momentos do{" "}
            <span className="text-[#EB5D70]">Chico Bento</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Uma coleção de fotos das melhores (e mais preguiçosas) poses do
            gatinho mais fofo deste blog.
          </p>
        </header>

        {/* Gatinho puxando fio coral dividindo o título das fotos */}
        <PixelDivider
          src="/dividers/cat3.png"
          alt="Gatinho brincando com novelo"
          multiply
        />

        {/* Filtro por tag */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-xs font-extrabold uppercase tracking-wider text-[#407516]">
            Momentos:
          </span>

          {tagsFiltro.map((tag) => {
            const selecionada = tagAtiva === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setTagAtiva(tag)}
                className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition ${
                  selecionada
                    ? "border-[#407516] bg-[#407516] text-white shadow-[3px_3px_0_#B3D531]"
                    : "border-[#B2E0EF] bg-white text-[#407516] hover:border-[#EB5D70] hover:text-[#EB5D70]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Grade estilo álbum / polaroid retrô */}
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fotosVisiveis.map((foto) => (
            <figure
              key={foto.src}
              onClick={() => setFotoSelecionada(foto)}
              className="group cursor-pointer overflow-hidden rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-3 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#B2E0EF]">
                <Image
                  src={foto.src}
                  alt={foto.legenda}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#FFFAF0]/90 px-3 py-1 text-xs font-extrabold text-[#407516] shadow-sm">
                  {foto.tag}
                </span>
              </div>

              <figcaption className="flex items-center justify-between gap-2 px-2 pb-2 pt-4 text-sm font-bold leading-relaxed text-[#407516]">
                <span>{foto.legenda}</span>
                <span className="shrink-0 text-xs text-[#EB5D70]">🔍</span>
              </figcaption>
            </figure>
          ))}
        </section>

        {/* Faixa de fechamento estilo scrapbook */}
        <section className="mt-14 rounded-3xl border-2 border-dashed border-[#EB5D70]/50 bg-white p-6 text-center shadow-sm">
          <div className="flex flex-col items-center gap-4">
            <img
              src="/dividers/kitten1.gif"
              alt="Gatinho preto e branco com novelo"
              className="h-auto w-auto select-none"
            />

            <p className="text-sm font-bold text-[#30352F]">
              Clique em qualquer foto para ampliar • Mais registros em breve 📷🐾
            </p>

            <PixelBadgeRow items={selosGaleria} />
          </div>
        </section>
      </div>

      {/* Janelinha retrô ao ampliar uma foto */}
      {fotoSelecionada && (
        <div
          onClick={() => setFotoSelecionada(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border-2 border-[#407516] bg-[#FFFAF0] p-5 shadow-[10px_10px_0_#B3D531]"
          >
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="rounded-full bg-[#B2E0EF] px-3 py-1 text-xs font-extrabold text-[#407516]">
                {fotoSelecionada.tag}
              </span>

              <button
                type="button"
                onClick={() => setFotoSelecionada(null)}
                className="rounded-full bg-[#EB5D70] px-3 py-1 text-xs font-extrabold text-white transition hover:bg-[#407516]"
              >
                Fechar ✕
              </button>
            </div>

            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-4 border-white bg-[#B2E0EF] shadow-sm">
              <Image
                src={fotoSelecionada.src}
                alt={fotoSelecionada.legenda}
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-center text-sm font-extrabold text-[#407516]">
              {fotoSelecionada.legenda}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}