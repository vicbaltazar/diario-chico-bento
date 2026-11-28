// src/components/boletim-chico.tsx
import Image from "next/image";

const materias = [
  {
    nome: "Jardinagem & Escavação de Vasos",
    nota: "10,0",
    porcentagem: 100,
    obs: "Aprovado com louvor (e patinhas sujas)",
  },
  {
    nome: "Cochilos Estratégicos",
    nota: "10,0",
    porcentagem: 100,
    obs: "Dorme em qualquer superfície da casa",
  },
  {
    nome: "Pedido Dramático de Petiscos",
    nota: "9,8",
    porcentagem: 98,
    obs: "Atua como se nunca tivesse comido",
  },
  {
    nome: "Fiscalização da Varanda",
    nota: "9,5",
    porcentagem: 95,
    obs: "Nenhum passarinho passa despercebido",
  },
  {
    nome: "Obediência às Regras da Casa",
    nota: "2,5",
    porcentagem: 25,
    obs: "Em recuperação (não demonstra arrependimento)",
  },
];

export default function BoletimChico() {
  return (
    <section className="my-12 rounded-3xl border-2 border-[#407516] bg-white p-6 shadow-[8px_8px_0_#B3D531] md:p-8">
      {/* Cabeçalho estilo documento retrô */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#B2E0EF] pb-5">
        <div>
          <span className="inline-block rounded-full bg-[#B2E0EF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#407516]">
            Documento Oficial • Registro #001
          </span>
          <h2 className="mt-2 text-3xl font-black text-[#407516]">
            Ficha Técnica &amp;{" "}
            <span className="text-[#EB5D70]">Boletim do Chico</span>
          </h2>
        </div>

        <img
          src="/blinkies/cathonor.gif"
          alt="My cat is an honor student"
          className="h-auto w-auto shrink-0 select-none"
          style={{ imageRendering: "pixelated" }}
        />
      </div>

      {/* Conteúdo principal: Carteirinha + Notas */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Coluna da esquerda: Carteirinha */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-[#FE95A2] bg-[#FFFAF0] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-[#FE95A2] shadow-sm">
                <Image
                  src="/images/chico.jpg"
                  alt="Foto 3x4 do Chico Bento"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#EB5D70]">
                  Identidade Felina
                </p>
                <h3 className="text-xl font-black text-[#407516]">
                  Chico Bento
                </h3>
                <p className="text-xs font-bold text-gray-500">
                  Chefinho dos Cochilos 🐈‍⬛
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-[#B2E0EF]/60 pb-1.5">
                <dt className="font-bold text-[#407516]">Pelagem:</dt>
                <dd className="font-medium text-[#30352F]">Frajolinha elegante</dd>
              </div>
              <div className="flex justify-between border-b border-[#B2E0EF]/60 pb-1.5">
                <dt className="font-bold text-[#407516]">Turno favorito:</dt>
                <dd className="font-medium text-[#30352F]">Soneca da tarde</dd>
              </div>
              <div className="flex justify-between border-b border-[#B2E0EF]/60 pb-1.5">
                <dt className="font-bold text-[#407516]">Ponto fraco:</dt>
                <dd className="font-medium text-[#30352F]">Barulho de sachê</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="font-bold text-[#407516]">Propriedade:</dt>
                <dd className="font-medium text-[#30352F]">A casa inteira</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-white p-3">
            <span className="text-xs font-extrabold uppercase text-[#407516]">
              Selo de Aprovação:
            </span>
            <img
              src="/stamps/ilovemycat.png"
              alt="Selo I love my cat"
              className="h-auto w-auto select-none"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
        </div>

        {/* Coluna da direita: Boletim */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h3 className="text-lg font-black text-[#407516]">
              Desempenho Semestral 🐾
            </h3>

            <div className="mt-4 space-y-4">
              {materias.map((m) => (
                <div
                  key={m.nome}
                  className="rounded-2xl border border-[#B2E0EF] bg-[#FFFAF0]/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#30352F]">
                      {m.nome}
                    </span>
                    <span className="rounded-full bg-[#407516] px-2.5 py-0.5 text-xs font-black text-white">
                      {m.nota}
                    </span>
                  </div>

                  {/* Barra de progresso */}
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#B2E0EF]/50">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${m.porcentagem}%`,
                        backgroundColor:
                          m.porcentagem >= 50 ? "#EB5D70" : "#B3D531",
                      }}
                    />
                  </div>

                  <p className="mt-1.5 text-xs text-gray-600">{m.obs}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#B2E0EF]/40 px-4 py-3 text-xs font-bold text-[#407516]">
            <span>Situação final: APROVADO POR EXCESSO DE FOFURA ✨</span>
            <img
              src="/stamps/catcomputer.gif"
              alt="Gatinho no computador"
              className="h-auto w-auto select-none"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}