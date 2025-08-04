import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundSize: "115%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      <div
        className="relative z-10 text-center text-white max-w-5xl mx-auto px-6 min-h-2/3 flex flex-col justify-center items-center"
        style={{
          backgroundImage: "url('/arch.png')",
          backgroundSize: "60%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h1 className="text-8xl font-light mb-6 tracking-wide">
          Fotografía y video
        </h1>

        <p className="text-3xl md:text-2xl font-light mb-12 opacity-90">
          Mi forma de ver la vida
        </p>

        <Link
          href="/contacto"
          className="text-3xl max-w-min inline-block bg-white/20 backdrop-blur-sm text-white px-8 py-3 border border-white/30 hover:bg-white/30 transition-all duration-300 tracking-widest font-light"
        >
          CONTACTAR
        </Link>
      </div>
    </section>
  );
}
