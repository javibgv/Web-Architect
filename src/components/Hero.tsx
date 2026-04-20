export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#proyectos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2)',
        }}
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <img
          src="/LOGO_JBA.png"
          alt="JBA Arquitecto"
          className="h-20 md:h-28 mx-auto mb-8 brightness-0 invert"
        />
        <p className="text-xs tracking-[0.5em] uppercase text-zinc-300 mb-6 font-light">
          Arquitectura · Diseño · Espacio
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-tight mb-4 leading-none">
          Javier Blázquez
        </h1>
        <div className="w-12 h-px bg-white/50 mx-auto mb-10" />
        <p className="text-base md:text-xl font-light text-zinc-200 max-w-xl mx-auto leading-relaxed tracking-wide">
          Crear espacios que dialogan con quienes los habitan.
          <br />
          Arquitectura que trasciende lo funcional.
        </p>
      </div>

      <button
        onClick={scrollToProjects}
        aria-label="Explorar proyectos"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors duration-300"
      >
        <span className="text-xs tracking-[0.3em] uppercase font-light">Explorar</span>
        <span className="block w-px h-10 bg-white/40 animate-pulse" />
      </button>
    </section>
  );
}
