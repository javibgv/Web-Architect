export default function About() {
  return (
    <section id="sobre-mi" className="py-28 md:py-40 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2"
              alt="Javier Blázquez - JBA Arquitecto"
              className="w-full object-cover grayscale contrast-110"
              style={{ aspectRatio: '4/5' }}
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 w-48 h-48 border border-zinc-300 -z-10" />
          </div>

          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-zinc-400 font-light mb-6">
              Sobre mí
            </p>
            <h2 className="text-4xl md:text-5xl font-extralight text-zinc-900 tracking-tight mb-10 leading-tight">
              Espacios que
              <br />
              definen identidades
            </h2>
            <div className="w-10 h-px bg-zinc-300 mb-10" />
            <div className="space-y-5 text-zinc-600 font-light leading-relaxed">
              <p>
                Soy Javier Blázquez, arquitecto con una visión clara: la arquitectura no
                se trata solo de construir, sino de crear experiencias que perduren en el
                tiempo y transformen la vida de quienes las habitan.
              </p>
              <p>
                Mi trabajo se sustenta en tres pilares fundamentales: la funcionalidad
                rigurosa, la estética atemporal y el respeto absoluto por el entorno y el
                cliente. Cada proyecto comienza por escuchar, entender y traducir
                necesidades en forma, luz y espacio.
              </p>
              <p>
                Con proyectos en ámbitos residencial, comercial e interiorismo, aplico un
                enfoque minimalista que elimina lo superfluo y potencia lo esencial,
                dando como resultado arquitecturas honestas y de alto impacto visual.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-8 border-t border-zinc-200 pt-10">
              {[
                { value: '10+', label: 'Años de experiencia' },
                { value: '60+', label: 'Proyectos completados' },
                { value: '100%', label: 'Clientes satisfechos' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-extralight text-zinc-900 mb-1">{stat.value}</p>
                  <p className="text-xs tracking-wide text-zinc-400 font-light leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
