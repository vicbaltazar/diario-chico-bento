import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-[#B2E0EF] bg-[#FFFAF0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-2xl font-black text-[#EB5D70] hover:text-[#407516]"
        >
          Chico Bento 🐾
        </Link>

        <nav className="flex flex-wrap gap-5 font-bold text-[#407516]">
          <Link href="/" className="hover:text-[#EB5D70]">
            Início
          </Link>

          <Link href="/sobre" className="hover:text-[#EB5D70]">
            Sobre
          </Link>

          <Link href="/diario" className="hover:text-[#EB5D70]">
            Diário
          </Link>
          <Link href="/galeria" className="hover:text-[#EB5D70]">
            Galeria
          </Link>
        </nav>
      </div>
    </header>
  );
}