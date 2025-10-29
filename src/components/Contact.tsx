import { Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contacto@laserart.com',
      link: 'mailto:contacto@laserart.com',
      color: 'bg-blue-600',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@laserart',
      link: 'https://instagram.com/laserart',
      color: 'bg-pink-600',
    },
    {
      icon: Facebook,
      label: 'Facebook',
      value: 'LaserArt',
      link: 'https://facebook.com/laserart',
      color: 'bg-blue-700',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+52 123 456 7890',
      link: 'https://wa.me/521234567890',
      color: 'bg-green-600',
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
            ¡Contáctanos!
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
            Estamos listos para hacer realidad tu proyecto. Elige tu canal favorito
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white p-8 rounded-2xl hover:shadow-lg transition-all"
              >
                <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{method.label}</h3>
                <p className="text-gray-500 text-sm">{method.value}</p>
              </a>
            );
          })}
        </div>

        <div className="mt-20 max-w-3xl mx-auto bg-gray-900 rounded-3xl p-12 md:p-16 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight">
            ¿Tienes un proyecto en mente?
          </h3>
          <p className="text-lg mb-8 text-gray-300 font-light">
            Cuéntanos tu idea y te ayudaremos a hacerla realidad con nuestro servicio de grabado láser
          </p>
          <a
            href="mailto:contacto@laserart.com"
            className="inline-block px-8 py-3 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-all"
          >
            Enviar Mensaje
          </a>
        </div>
      </div>
    </section>
  );
}
