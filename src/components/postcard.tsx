import BotaoAventura from "@/components/botao-aventura";

type PostCardProps = {
  emoji: string;
  titulo: string;
  data: string;
  texto: string;
  seloSrc?: string;
};

export default function PostCard({
  emoji,
  titulo,
  data,
  texto,
  seloSrc,
}: PostCardProps) {
  return (
    <article className="relative flex flex-col justify-between rounded-3xl border-2 border-[#B2E0EF]/70 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#B3D531]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B2E0EF] text-5xl">
            {emoji}
          </div>

          {seloSrc && (
            <img
              src={seloSrc}
              alt="Selinho decorativo"
              className="h-auto w-auto shrink-0 select-none opacity-90"
              style={{ imageRendering: "pixelated" }}
            />
          )}
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#407516]">
          {data}
        </p>

        <h2 className="mt-2 text-2xl font-black text-[#407516]">{titulo}</h2>

        <p className="mt-4 leading-7 text-gray-600">{texto}</p>
      </div>

      <BotaoAventura titulo={titulo} />
    </article>
  );
}