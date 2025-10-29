import { Package, Gem, Award, Heart } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Package,
      title: 'Regalos Personalizados',
      description: 'Crea regalos únicos y memorables con grabados personalizados en diversos materiales.',
    },
    {
      icon: Gem,
      title: 'Decoración del Hogar',
      description: 'Piezas decorativas únicas que transforman cualquier espacio con estilo y elegancia.',
    },
    {
      icon: Award,
      title: 'Señalización y Logos',
      description: 'Letreros, placas y logos corporativos con acabados profesionales y duraderos.',
    },
    {
      icon: Heart,
      title: 'Eventos Especiales',
      description: 'Detalles personalizados para bodas, cumpleaños y eventos que dejarán huella.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
            Ofrecemos soluciones de grabado láser para una amplia variedad de proyectos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gray-900 rounded-3xl p-12 md:p-16 text-center text-white max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight">
            Materiales con los que Trabajamos
          </h3>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Madera', 'Acrílico', 'Cuero', 'Metal', 'Vidrio', 'Cartón'].map((material) => (
              <span
                key={material}
                className="px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
