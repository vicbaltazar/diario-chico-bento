const blinkiesRodape = [
  { src: "/blinkies/blogsweetblog.gif", alt: "Blog Sweet Blog" },
  { src: "/blinkies/cathonor.gif", alt: "My cat is an honor student" },
  { src: "/blinkies/bestfriends.gif", alt: "Best friends" },
];

const stampsRodape = [
  { src: "/stamps/ilovemycat.png", alt: "I love my cat" },
  { src: "/stamps/cat2.png", alt: "I love cats" },
  { src: "/stamps/catcomputer.gif", alt: "Gatinho no computador" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-[#B3D531] bg-[#407516] px-6 py-10 text-center text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5">
        {/* Linha de blinkies */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {blinkiesRodape.map((item) => (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="h-auto w-auto shrink-0 select-none"
              style={{ imageRendering: "pixelated" }}
            />
          ))}
        </div>

        <div>
          <p className="text-lg font-black">Diário de Chico Bento 🐈‍⬛</p>

          <p className="mt-1.5 text-sm text-[#B2E0EF]">
            Feito com amor para registrar as aventuras do Chico Bento! 🐾
          </p>
        </div>

        {/* Linha de stamps */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {stampsRodape.map((item) => (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="h-auto w-auto shrink-0 select-none transition-transform hover:scale-105"
              style={{ imageRendering: "pixelated" }}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}