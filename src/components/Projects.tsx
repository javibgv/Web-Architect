import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Casa Minimalista',
    category: 'Residencial',
    year: '2023',
    image:
      'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
  {
    id: 2,
    title: 'Vivienda Contemporánea',
    category: 'Residencial',
    year: '2023',
    image:
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
  {
    id: 3,
    title: 'Espacio Comercial',
    category: 'Comercial',
    year: '2022',
    image:
      'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
  {
    id: 4,
    title: 'Interior Geométrico',
    category: 'Interiorismo',
    year: '2022',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
  {
    id: 5,
    title: 'Edificio Corporativo',
    category: 'Comercial',
    year: '2021',
    image:
      'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
  {
    id: 6,
    title: 'Residencia Privada',
    category: 'Residencial',
    year: '2021',
    image:
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
  },
];

const categories = ['Todos', 'Residencial', 'Comercial', 'Interiorismo'];

export default function Projects() {
  const [active, setActive] = useState('Todos');
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered =
    active === 'Todos' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="proyectos" className="py-28 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24">
          <p className="text-xs tracking-[0.4em] uppercase text-zinc-400 font-light mb-4">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-extralight text-zinc-900 tracking-tight">
            Proyectos
          </h2>
        </div>

        <div className="flex flex-wrap gap-6 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-xs tracking-[0.25em] uppercase pb-1 transition-all duration-300 ${
                active === cat
                  ? 'text-zinc-900 border-b border-zinc-900'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="relative overflow-hidden cursor-pointer group aspect-[4/3]"
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  hovered === project.id ? 'scale-105' : 'scale-100'
                }`}
                loading="lazy"
              />
              <div
                className={`absolute inset-0 bg-black/60 flex flex-col justify-end p-6 transition-opacity duration-400 ${
                  hovered === project.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <p className="text-xs tracking-[0.3em] uppercase text-zinc-300 font-light mb-1">
                  {project.category} · {project.year}
                </p>
                <h3 className="text-lg font-light text-white tracking-wide">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
