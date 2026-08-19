import Image from "next/image";
import Link from "next/link";

const fotos = [
  {
    src: "/images/galeria/terra.jpg",
    legenda: "brincando com a terra do jardim, sujando as patinhas",
  },
  {
    src: "/images/galeria/quintal.jpg",
    legenda: "Fiscalizando a bancada da varanda",
  },
  {
    src: "/images/galeria/soninho.jpg",
    legenda: "Cochilo no travesseiro, sem hora pra acabar",
  },
  {
    src: "/images/galeria/bagunca.jpg",
    legenda: "Escalando a grade em busca de aventura",
  },
];

export default function Galeria() {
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

        <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fotos.map((foto) => (
            <figure
              key={foto.src}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-square w-full bg-[#B2E0EF]">
                <Image
                  src={foto.src}
                  alt={foto.legenda}
                  fill
                  className="object-cover"
                />
              </div>

              <figcaption className="p-4 text-sm font-bold text-[#407516]">
                {foto.legenda}
              </figcaption>
            </figure>
          ))}
        </section>
      </div>
    </main>
  );
}