'use client';

import { useState } from "react";

type BotaoAventuraProps = {
  titulo: string;
  data?: string;
  texto?: string;
};

export default function BotaoAventura({ titulo, data, texto }: BotaoAventuraProps) {
  const [aberta, setAberta] = useState(false);

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setAberta((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#EB5D70] bg-[#FFFAF0] px-4 py-2 text-sm font-extrabold text-[#EB5D70] transition hover:-translate-y-0.5 hover:border-[#407516] hover:bg-[#B2E0EF] hover:text-[#407516] hover:shadow-[3px_3px_0_#B3D531]"
      >
        <span>{aberta ? "Fechar história" : "Ler história"}</span>
        <span aria-hidden="true">{aberta ? "✕" : "→"}</span>
      </button>

      {aberta && (
        <div className="mt-4 rounded-2xl border-2 border-[#407516] bg-[#FFFAF0] p-4 shadow-[4px_4px_0_#B3D531]">
          {data && (
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#407516]">
              {data}
            </p>
          )}
          <p className="mt-1 text-sm font-black text-[#EB5D70]">{titulo}</p>
          <p className="mt-2 text-sm leading-6 text-[#30352F]">
            {texto ?? `Aventura completa de "${titulo}" registrada no diário do Chico Bento!`}
          </p>
        </div>
      )}
    </div>
  );
}