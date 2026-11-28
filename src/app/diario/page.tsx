"use client";

import { useState } from "react";
import Link from "next/link";
import BotaoAventura from "@/components/botao-aventura";
import { PixelDivider, PixelBadgeRow } from "@/components/pixel-decor";

type Categoria = "Todos" | "Bagunças" | "Cochilos" | "Comilança";

const aventuras: {
  titulo: string;
  data: string;
  categoria: Exclude<Categoria, "Todos">;
  texto: string;
  emoji: string;
}[] = [
  {
    titulo: "Rei das terras",
    data: "17 de agosto de 2026",
    categoria: "Bagunças",
    texto:
      "Chico, como sempre, se aventurou pelos vasos de plantas do quintal, sujando todas as patinhas e a barriga. Depois, recusou-se a limpá-las e dormiu com os pés sujos na cama.",
    emoji: "🌱",
  },
  {
    titulo: "Os cochilos diários",
    data: "15 de agosto de 2026",
    categoria: "Cochilos",
    texto:
      "Chico adora tirar cochilos durante a tarde, em qualquer lugar confortável da casa: no sofá, na cama, na traseira do carro ou até mesmo em cima da mesa da cozinha.",
    emoji: "😴",
  },
  {
    titulo: "Comilão que nunca se satisfaz",
    data: "16 de agosto de 2026",
    categoria: "Comilança",
    texto:
      "Chico adora comer qualquer coisa que encontra pela frente: ração, petiscos ou um pedaço de alimento que caiu no chão. Ele vive pedindo comida, mesmo logo depois de comer.",
    emoji: "😋",
  },
  {
    titulo: "Escalador profissional de grades",
    data: "19 de agosto de 2026",
    categoria: "Bagunças",
    texto:
      "Decidiu que a vista do chão não era suficiente e resolveu testar suas habilidades de alpinista na grade do quintal para fiscalizar a rua inteira.",
    emoji: "🐾",
  },
];

const humores = [
  { emoji: "💤", status: "Modo soneca profunda no travesseiro" },
  { emoji: "🌱", status: "Planejando o próximo ataque aos vasos" },
  { emoji: "🍗", status: "Miando como se não comesse há 3 semanas" },
  { emoji: "👀", status: "Vigiando passarinhos na varanda" },
];

const selosChico = [
  { src: "/stamps/cat2.png", alt: "I love cats" },
  { src: "/stamps/ilovemycat.png", alt: "I love my cat" },
  { src: "/stamps/catcomputer.gif", alt: "Gatinho no computador" },
  { src: "/stamps/warriors.gif", alt: "Gato na floresta" },
];

const blinkiesChico = [
  { src: "/blinkies/cathonor.gif", alt: "My cat is an honor student" },
  { src: "/blinkies/bestfriends.gif", alt: "Best friends" },
  { src: "/blinkies/colourmyworld.gif", alt: "Color my world" },
];

const categorias: Categoria[] = ["Todos", "Bagunças", "Cochilos", "Comilança"];

export default function Diario() {
  const [filtro, setFiltro] = useState<Categoria>("Todos");
  const [indiceHumor, setIndiceHumor] = useState(0);
  const [carinhos, setCarinhos] = useState(12);

  const aventurasFiltradas =
    filtro === "Todos"
      ? aventuras
      : aventuras.filter((item) => item.categoria === filtro);

  const humorAtual = humores[indiceHumor];

  return (
    <main className="min-h-screen bg-[#FFFAF0] px-6 py-10 text-[#30352F]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-bold text-[#407516] transition hover:text-[#EB5D70]"
          >
            ← Voltar para o início
          </Link>

          <img
            src="/blinkies/blogsweetblog.gif"
            alt="Blog Sweet Blog"
            className="h-auto w-auto select-none"
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        {/* Cabeçalho + Widget retrô de Humor do Chico */}
        <header className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-bold uppercase tracking-wider text-[#407516]">
              Diário do Chico
            </p>

            <h1 className="mt-3 text-5xl font-black leading-tight md:text-6xl">
              As aventuras do{" "}
              <span className="text-[#EB5D70]">Chico Bento</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Um registro das descobertas, bagunças, cochilos e aventuras do
              gatinho mais fofo deste blog.
            </p>
          </div>

          {/* Caixinha de Status / Humor atual */}
          <aside className="rounded-3xl border-2 border-[#407516] bg-white p-5 shadow-[6px_6px_0_#B3D531] lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#B2E0EF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#407516]">
                Status ao vivo 🐾
              </span>

              <button
                type="button"
                onClick={() =>
                  setIndiceHumor((prev) => (prev + 1) % humores.length)
                }
                className="text-xs font-extrabold text-[#EB5D70] underline hover:text-[#407516]"
              >
                Atualizar humor ↻
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#FFFAF0] p-3.5">
              <span className="text-3xl">{humorAtual.emoji}</span>
              <p className="text-sm font-bold text-[#30352F]">
                {humorAtual.status}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCarinhos((c) => c + 1)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#EB5D70] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#407516] active:scale-95"
            >
              <span>Fazer carinho no Chico</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                {carinhos} ♥
              </span>
            </button>
          </aside>
        </header>

        <PixelDivider
          src="/dividers/cat3.png"
          alt="Gatinho brincando com fio"
          multiply
        />

        {/* Botões de filtro estilo adesivo */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-xs font-extrabold uppercase tracking-wider text-[#407516]">
            Filtrar por:
          </span>

          {categorias.map((cat) => {
            const ativo = filtro === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFiltro(cat)}
                className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition ${
                  ativo
                    ? "border-[#407516] bg-[#407516] text-white shadow-[3px_3px_0_#B3D531]"
                    : "border-[#B2E0EF] bg-white text-[#407516] hover:border-[#EB5D70] hover:text-[#EB5D70]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grade de histórias */}
        <section className="grid gap-6 md:grid-cols-3">
          {aventurasFiltradas.map((aventura) => (
            <article
              key={aventura.titulo}
              className="flex flex-col justify-between rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B2E0EF] text-5xl">
                    {aventura.emoji}
                  </div>

                  <span className="rounded-full bg-[#FFFAF0] px-3 py-1 text-xs font-extrabold text-[#EB5D70]">
                    {aventura.categoria}
                  </span>
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#407516]">
                  {aventura.data}
                </p>

                <h2 className="mt-2 text-2xl font-black text-[#407516]">
                  {aventura.titulo}
                </h2>

                <p className="mt-4 leading-7 text-gray-600">{aventura.texto}</p>
              </div>

              <BotaoAventura titulo={aventura.titulo} />
            </article>
          ))}
        </section>

        {/* Bloco Você sabia? */}
        <section className="mt-12 rounded-3xl bg-[#B2E0EF] p-6 shadow-[8px_8px_0_#B3D531] md:p-8">
          <div className="rounded-2xl bg-white/95 p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-3xl font-black text-[#407516]">
                  Você sabia?
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-[#30352F]">
                  Chico considera qualquer espaço, vaso ou almofada como
                  propriedade particular. Os humanos apenas moram na casa dele.
                </p>
              </div>

              <img
                src="/dividers/kitten1.gif"
                alt="Gatinho preto e branco com novelo"
                className="h-auto w-auto shrink-0 self-start select-none md:self-center"
              />
            </div>

            <div className="mt-6 border-t-2 border-dashed border-[#B2E0EF] pt-6">
              <div className="flex flex-col gap-4">
                <PixelBadgeRow
                  label="Coleção de selinhos do Chico 🐾"
                  items={selosChico}
                />
                <PixelBadgeRow items={blinkiesChico} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}