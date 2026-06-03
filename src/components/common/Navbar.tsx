import { useState } from "react";

// src/components/Navbar.tsx
interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar = ({ activeTab, setActiveTab }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', id: 'home' },
    { name: 'Trailer', id: 'trailer' },
    { name: 'Investigación', id: 'investigacion' },
    { name: 'Personajes', id: 'personajes' },
    { name: 'Making Of', id: 'makingof' },
    { name: 'Referencias', id: 'referencias' },
  ];

  const handleNavigation = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  // 🌟 NUEVA FUNCIÓN PARA EL LOGO / TÍTULO PRINCIPAL
  const handleLogoClick = () => {
    setActiveTab('home');
    setIsOpen(false);
    // Cambia la URL en la barra de direcciones a '/' sin recargar la web
    window.history.pushState(null, '', '/');
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-shBlack/90 backdrop-blur-md border-b border-shRust/40 transition-all duration-300">
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-20">
          
          {/* Título del Proyecto / Logo */}
          <div className="shrink-0">
            <button 
              onClick={handleLogoClick} // 🌟 Asignamos la nueva función aquí
              className="text-shRust hover:text-shBlood text-base sm:text-lg lg:text-xl font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase font-serif transition-colors duration-300 bg-transparent border-none cursor-pointer"
            >
              Silent Hill 3 Trailer
            </button>
          </div>

          {/* Enlaces Escritorio */}
          <div className="hidden lg:block">
            <ul className="ml-6 xl:ml-10 flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavigation(link.id)}
                    className={`text-xs xl:text-sm font-medium tracking-widest uppercase transition-colors duration-300 whitespace-nowrap bg-transparent border-none cursor-pointer ${
                      activeTab === link.id ? 'text-shBlood font-bold' : 'text-shRust hover:text-shBlood'
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Botón Hamburguesa */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-shRust hover:text-shBlood hover:bg-shBlack/50 focus:outline-none transition-all duration-300"
            >
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil */}
      <div className={`lg:hidden bg-shBlack border-b border-shRust/30 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavigation(link.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium tracking-wider uppercase transition-all duration-200 ${
                  activeTab === link.id ? 'text-shBlood bg-shBlack/20' : 'text-shRust hover:text-shBlood hover:bg-shBlack/30'
                }`}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};