import Link from "next/link";
import BotaoAventura from "@/components/botao-aventura";

const aventuras = [
  {
    titulo: "Rei das terras",
    data: "17 de agosto de 2026",
    texto:
      "Chico, como sempre, se aventurou pelos vasos de plantas do quintal, sujando todas as patinhas e a barriga. Depois, recusou-se a limpá-las e dormiu com os pés sujos na cama.",
    emoji: "🌱",
  },
  {
    titulo: "Os cochilos diários",
    data: "15 de agosto de 2026",
    texto:
      "Chico adora tirar cochilos durante a tarde, em qualquer lugar confortável da casa: no sofá, na cama, na traseira do carro ou até mesmo em cima da mesa da cozinha.",
    emoji: "😴",
  },
  {
    titulo: "Comilão que nunca se satisfaz",
    data: "16 de agosto de 2026",
    texto:
      "Chico adora comer qualquer coisa que encontra pela frente: ração, petiscos ou um pedaço de alimento que caiu no chão. Ele vive pedindo comida, mesmo logo depois de comer.",
    emoji: "😋",
  },
];

export default function Diario() {
  return (
    <main className="min-h-screen bg-[#FFFAF0] px-6 py-10 text-[#30352F]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="font-bold text-[#407516] transition hover:text-[#EB5D70]"
        >
          ← Voltar para o início
        </Link>

        <header className="mt-12 max-w-3xl">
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
        </header>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {aventuras.map((aventura) => (
            <article
              key={aventura.titulo}
              className="rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B2E0EF] text-5xl">
                {aventura.emoji}
              </div>

              <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#407516]">
                {aventura.data}
              </p>

              <h2 className="mt-2 text-2xl font-black text-[#407516]">
                {aventura.titulo}
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                {aventura.texto}
              </p>

              {/* Botão substituído pelo componente sem erro */}
              <BotaoAventura titulo={aventura.titulo} />
            </article>
          ))}
        </section>

        <section className="mt-12 rounded-3xl bg-[#B2E0EF] p-8 shadow-[8px_8px_0_#B3D531]">
          <h2 className="text-3xl font-black text-[#407516]">
            Você sabia?
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-[#30352F]">
            Chico considera qualquer espaço, vaso ou almofada como propriedade
            particular. Os humanos apenas moram na casa dele.
          </p>
        </section>
      </div>
    </main>
  );
}