import BotaoAventura from "@/components/botao-aventura";

type PostCardProps = {
  emoji: string;
  titulo: string;
  data: string;
  texto: string;
};

export default function PostCard({
  emoji,
  titulo,
  data,
  texto,
}: PostCardProps) {
  return (
    <article className="rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#B2E0EF] text-5xl">
        {emoji}
      </div>

      <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#407516]">
        {data}
      </p>

      <h2 className="mt-2 text-2xl font-black text-[#407516]">{titulo}</h2>

      <p className="mt-4 leading-7 text-gray-600">{texto}</p>

      <BotaoAventura titulo={titulo} />
    </article>
  );
}