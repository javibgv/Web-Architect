import { useState } from 'react';
import { Mail, Phone, Instagram, Linkedin, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialForm: FormState = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: dbError } = await supabase.from('contact_messages').insert([
      {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      },
    ]);

    if (dbError) {
      setError('Ha ocurrido un error. Por favor, inténtalo de nuevo.');
    } else {
      setSuccess(true);
      setForm(initialForm);
    }

    setLoading(false);
  };

  return (
    <section id="contacto" className="bg-zinc-950 py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-zinc-500 font-light mb-6">
              Hablemos
            </p>
            <h2 className="text-4xl md:text-5xl font-extralight text-white tracking-tight mb-6 leading-tight">
              Hagamos realidad
              <br />
              tu proyecto
            </h2>
            <div className="w-10 h-px bg-zinc-700 mb-10" />
            <p className="text-zinc-400 font-light leading-relaxed mb-14">
              ¿Tienes un proyecto en mente? Me encantaría escucharte. Cuéntame tu idea
              y encontremos juntos la mejor solución arquitectónica.
            </p>

            <div className="space-y-6 mb-14">
              <a
                href="mailto:javierblazquezgv@gmail.com"
                className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors duration-300 group"
              >
                <span className="w-10 h-10 border border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors duration-300">
                  <Mail size={16} />
                </span>
                <span className="text-sm font-light tracking-wide">
                  javierblazquezgv@gmail.com
                </span>
              </a>

              <a
                href="tel:613097848"
                className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors duration-300 group"
              >
                <span className="w-10 h-10 border border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors duration-300">
                  <Phone size={16} />
                </span>
                <span className="text-sm font-light tracking-wide">613 097 848</span>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram JBA Arquitecto"
                className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-400 transition-all duration-300"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Javier Blázquez Arquitecto"
                className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-400 transition-all duration-300"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div>
            {success ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <CheckCircle size={40} className="text-zinc-400 mb-6" />
                <h3 className="text-xl font-light text-white mb-3 tracking-wide">
                  Mensaje recibido
                </h3>
                <p className="text-zinc-400 font-light">
                  Gracias por contactarme. Te responderé en breve.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-8 text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-zinc-300 transition-colors border-b border-zinc-700 hover:border-zinc-500 pb-0.5"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs tracking-[0.3em] uppercase text-zinc-500 font-light mb-3"
                  >
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full bg-transparent border-b border-zinc-700 py-3 text-white text-sm font-light placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs tracking-[0.3em] uppercase text-zinc-500 font-light mb-3"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full bg-transparent border-b border-zinc-700 py-3 text-white text-sm font-light placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs tracking-[0.3em] uppercase text-zinc-500 font-light mb-3"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntame tu proyecto..."
                    className="w-full bg-transparent border-b border-zinc-700 py-3 text-white text-sm font-light placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors duration-300 resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-xs tracking-wide">{error}</p>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-white border border-zinc-700 px-8 py-4 hover:bg-white hover:text-zinc-900 hover:border-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      'Enviando...'
                    ) : (
                      <>
                        Enviar mensaje
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-zinc-600 font-light tracking-wide">
          © {new Date().getFullYear()} JBA Arquitecto · Javier Blázquez
        </p>
        <p className="text-xs text-zinc-600 font-light tracking-wide">
          Arquitectura · Diseño · Espacio
        </p>
      </div>
    </section>
  );
}
