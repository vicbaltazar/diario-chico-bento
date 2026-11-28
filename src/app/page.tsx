import Image from "next/image";
import Link from "next/link";
import { PixelDivider, PixelBadgeRow } from "@/components/pixel-decor";

const selosHome = [
  { src: "/stamps/cat2.png", alt: "I love cats" },
  { src: "/stamps/ilovemycat.png", alt: "I love my cat" },
  { src: "/stamps/catcomputer.gif", alt: "Gatinho no computador" },
];

const blinkiesHome = [
  { src: "/blinkies/cathonor.gif", alt: "My cat is an honor student" },
  { src: "/blinkies/bestfriends.gif", alt: "Best friends" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFAF0] px-6 py-10 text-[#30352F]">
      <section className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <img
            src="/blinkies/blogsweetblog.gif"
            alt="Blog Sweet Blog"
            className="mb-4 h-auto w-auto select-none"
            style={{ imageRendering: "pixelated" }}
          />

          <p className="mb-4 font-bold uppercase tracking-wider text-[#407516]">
            Bem-Vindo ao cantinho do Chico
          </p>

          <h1 className="text-5xl font-black leading-tight text-[#30352F] md:text-7xl">
            Diário do{" "}
            <span className="text-[#EB5D70]">Chico Bento</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Histórias, fotos e aventuras de um gatinho curioso, fofo e especialista em cochilos.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/diario"
              className="rounded-full bg-[#EB5D70] px-6 py-3 font-bold text-white transition hover:bg-[#407516]"
            >
              Ler o diário
            </Link>

            <Link
              href="/sobre"
              className="rounded-full border-2 border-[#407516] px-6 py-3 font-bold text-[#407516] transition hover:bg-[#B2E0EF]"
            >
              Conhecer o Chico
            </Link>
          </div>
        </div>

        <div className="flex min-h-[350px] rotate-2 flex-col items-center justify-center rounded-[2rem] bg-[#B2E0EF] p-8 shadow-[12px_12px_0_#B3D531]">
          <div className="relative h-64 w-64 overflow-hidden rounded-full border-8 border-white bg-[#FE95A2]">
            <Image
              src="/images/chico.jpg"
              alt="Chico Bento, o frajolinha protagonista do blog"
              fill
              className="object-cover"
              priority
            />
          </div>

          <h2 className="mt-5 text-2xl font-black text-[#407516]">
            Chico Bento
          </h2>

          <p className="font-medium text-[#407516]">
            Chefinho dos cochilos 🐈‍⬛
          </p>
        </div>
      </section>

      {/* Divisória com gatinho e fio coral entre a capa e a última aventura */}
      <div className="mx-auto max-w-4xl">
        <PixelDivider
          src="/dividers/cat3.png"
          alt="Gatinho brincando com fio"
          multiply
        />
      </div>

      <section className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-md">
        <p className="font-bold uppercase tracking-wider text-[#407516]">
          Última aventura
        </p>

        <h2 className="mt-3 text-3xl font-black text-[#407516]">
          Cavador de terras
        </h2>

        <p className="mt-4 leading-7 text-gray-600">
          Chico um grande cavador de vasos de plantas, sujando todas as patinhas brancas de terra.
        </p>

        <Link
          href="/diario"
          className="mt-5 inline-block font-bold text-[#EB5D70] hover:text-[#407516]"
        >
          Continuar lendo →
        </Link>
      </section>

      {/* Cantinho extra retrô no final da Home */}
      <section className="mx-auto mt-12 max-w-3xl rounded-3xl border-2 border-[#B2E0EF] bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-col gap-3">
            <PixelBadgeRow items={selosHome} />
            <PixelBadgeRow items={blinkiesHome} />
          </div>

          <img
            src="/dividers/kitten1.gif"
            alt="Gatinho preto e branco com novelo"
            className="h-auto w-auto shrink-0 select-none"
          />
        </div>
      </section>

      <div className="mx-auto max-w-4xl">
        <PixelDivider
          src="/dividers/iloveyou.gif"
          alt="I love you"
          pixelated
        />
      </div>
    </main>
  );
}