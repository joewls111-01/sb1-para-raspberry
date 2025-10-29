import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="hero" className="pt-28 pb-20 md:pt-40 md:pb-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center fade-in">
          <h1 className="text-5xl md:text-7xl font-semibold text-gray-900 mb-6 tracking-tight leading-tight">
            Grabado Láser de Precisión
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 mb-12 leading-relaxed font-light">
            Transformamos tus ideas en obras de arte personalizadas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('gallery')}
              className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
            >
              Ver Proyectos
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 bg-transparent text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-all"
            >
              Contactar
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-8 text-center">
            <div className="text-4xl font-semibold text-gray-900 mb-2">100%</div>
            <div className="text-gray-500 font-medium">Personalizado</div>
          </div>
          <div className="p-8 text-center border-x border-gray-200">
            <div className="text-4xl font-semibold text-gray-900 mb-2">Alta</div>
            <div className="text-gray-500 font-medium">Precisión</div>
          </div>
          <div className="p-8 text-center">
            <div className="text-4xl font-semibold text-gray-900 mb-2">Rápido</div>
            <div className="text-gray-500 font-medium">Servicio</div>
          </div>
        </div>
      </div>
    </section>
  );
}
