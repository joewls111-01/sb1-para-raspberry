import { Zap, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-gray-900" />
            <span className="text-lg font-semibold text-gray-900">LaserArt</span>
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Hecho con</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>© 2024 LaserArt. Todos los derechos reservados.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
