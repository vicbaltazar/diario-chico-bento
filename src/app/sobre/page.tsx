import Link from "next/link";
import BoletimChico from "@/components/boletim-chico";
import { PixelDivider, PixelBadgeRow } from "@/components/pixel-decor";

const selosSobre = [
  { src: "/stamps/sylveon.png", alt: "Sylveon" },
  { src: "/stamps/plusmin.png", alt: "Plusle e Minun" },
  { src: "/stamps/catcomputer.gif", alt: "Gatinho no computador" },
  { src: "/stamps/ilovemycat.png", alt: "I love my cat" },
];

const blinkiesSobre = [
  { src: "/blinkies/bestfriends.gif", alt: "Best friends" },
  { src: "/blinkies/cathonor.gif", alt: "My cat is an honor student" },
];

export default function Sobre() {
  return (
    <main className="min-h-screen bg-[#FFFAF0] px-6 py-10 text-[#30352F]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="font-bold text-[#407516] transition hover:text-[#EB5D70]"
        >
          ← Voltar para o início
        </Link>

        <section className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-wider text-[#407516]">
              Sobre o protagonista
            </p>

            <h1 className="mt-3 text-5xl font-black leading-tight md:text-6xl">
              Este é o{" "}
              <span className="text-[#EB5D70]">Chico Bento</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Chico Bento é um gatinho frajolinha cheio de personalidade,
              curiosidade e energia. Ele gosta de explorar a casa, observar
              tudo pela janela e transformar qualquer cantinho em um lugar para
              descansar.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Apesar da aparência delicada, Chico também é um grande aventureiro
              e especialista em ser brincalhão.
            </p>
          </div>

          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-[2rem] bg-[#B2E0EF] p-8 shadow-[10px_10px_0_#B3D531]">
            <div className="h-56 w-56 overflow-hidden rounded-full border-8 border-white shadow-sm">
              <img
                src="/images/dormindo.jpg"
                alt="Chico Bento dormindo"
                className="h-full w-full object-cover"
              />
            </div>

            <h2 className="mt-6 text-2xl font-black text-[#407516]">
              Chico Bento
            </h2>

            <p className="mt-1 font-medium text-[#407516]">
              Explorador oficial da casa
            </p>
          </div>
        </section>

        {/* Divisória de sprites pixelados */}
        <PixelDivider
          src="/dividers/pokemon9.gif"
          alt="Sprites pixelados caminhando"
          pixelated
        />

        <section className="mt-8">
          <p className="font-bold uppercase tracking-wider text-[#407516]">
            Ficha do Chico
          </p>

          <h2 className="mt-3 text-3xl font-black text-[#407516]">
            Algumas curiosidades
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]">
              <span className="text-4xl">😴</span>

              <h3 className="mt-4 text-xl font-black text-[#407516]">
                Habilidade
              </h3>

              <p className="mt-2 text-gray-600">
                Dormir nos lugares mais inesperados.
              </p>
            </div>

            <div className="rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]">
              <span className="text-4xl">🌱</span>

              <h3 className="mt-4 text-xl font-black text-[#407516]">
                Especialidade
              </h3>

              <p className="mt-2 text-gray-600">
                Ser um gatinho muito bagunceiro.
              </p>
            </div>

            <div className="rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]">
              <span className="text-4xl">👀</span>

              <h3 className="mt-4 text-xl font-black text-[#407516]">
                Passatempo
              </h3>

              <p className="mt-2 text-gray-600">
                Observar o movimento pelo portão.
              </p>
            </div>

            <div className="rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]">
              <span className="text-4xl">📦</span>

              <h3 className="mt-4 text-xl font-black text-[#407516]">
                Objeto favorito
              </h3>

              <p className="mt-2 text-gray-600">
                Qualquer bolinha que apareça pela frente.
              </p>
            </div>
          </div>
        </section>

        {/* Ficha Técnica e Boletim Escolar do Chico */}
        <BoletimChico />

        {/* Mural de selinhos da página Sobre */}
        <section className="my-12 rounded-3xl border-2 border-dashed border-[#EB5D70]/50 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-3">
              <PixelBadgeRow
                label="Selinhos & Favoritos ✨"
                items={selosSobre}
              />
              <PixelBadgeRow items={blinkiesSobre} />
            </div>

            <img
              src="/dividers/kitten1.gif"
              alt="Gatinho preto e branco com novelo"
              className="h-auto w-auto shrink-0 self-start select-none md:self-center"
            />
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-[#EB5D70] p-8 text-white shadow-[8px_8px_0_#407516]">
          <h2 className="text-3xl font-black">
            Acompanhe as aventuras do Chico
          </h2>

          <p className="mt-3 max-w-2xl leading-7">
            Este blog foi criado para registrar momentos especiais, histórias
            engraçadas e todas as pequenas descobertas desse gatinho.
          </p>

          <Link
            href="/diario"
            className="mt-6 inline-block rounded-full bg-[#B2E0EF] px-6 py-3 font-bold text-[#EB5D70] transition hover:bg-white hover:text-[#407516]"
          >
            Ir para o diário
          </Link>
        </section>
      </div>
    </main>
  );
}