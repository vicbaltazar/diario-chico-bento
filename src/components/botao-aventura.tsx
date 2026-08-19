'use client'

export default function BotaoAventura({ titulo }: { titulo: string }) {
  return (
    <button
      type="button"
      className="mt-6 font-bold text-[#EB5D70] transition hover:text-[#407516]"
      onClick={() => {
        alert(`Você está lendo: ${titulo}`);
      }}
    >
      Ler história →
    </button>
  );
}