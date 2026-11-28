import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b-2 border-[#B2E0EF] bg-[#FFFAF0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="text-2xl font-black text-[#EB5D70] transition hover:text-[#407516]"
          >
            Chico Bento 🐾
          </Link>

          <img
            src="/blinkies/colourmyworld.gif"
            alt="Color my world"
            className="hidden h-auto w-auto select-none md:inline-block"
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        <nav className="flex flex-wrap items-center gap-5 font-bold text-[#407516]">
          <Link
            href="/"
            className="transition hover:-translate-y-0.5 hover:text-[#EB5D70]"
          >
            Início
          </Link>

          <Link
            href="/sobre"
            className="transition hover:-translate-y-0.5 hover:text-[#EB5D70]"
          >
            Sobre
          </Link>

          <Link
            href="/diario"
            className="transition hover:-translate-y-0.5 hover:text-[#EB5D70]"
          >
            Diário
          </Link>

          <Link
            href="/galeria"
            className="rounded-full border-2 border-[#407516] bg-white px-3.5 py-1 text-sm transition hover:border-[#EB5D70] hover:bg-[#B2E0EF]/50 hover:text-[#EB5D70]"
          >
            Galeria
          </Link>
        </nav>
      </div>
    </header>
  );
}