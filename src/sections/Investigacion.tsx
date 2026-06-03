import { useState } from 'react';

interface SectionItem {
  id: number;
  subtitle: string;
  title: string;
  textBlocks: string[];
  imageUrl: string;
  imageAlt: string;
}

export const Investigacion = () => {
  // Estado para rastrear qué sección está abierta (null si todas están cerradas)
  const [openSection, setOpenSection] = useState<number | null>(1);

  const sections: SectionItem[] = [
    {
      id: 1,
      subtitle: "Bloque 01 // Marco Académico",
      title: "Explicación del TFG y Objetivos",
      textBlocks: [
        "Este Trabajo de Fin de Grado nace de la necesidad de explorar las fronteras entre el diseño de interactividad en el entorno de los videojuegos y la rigidez formal de la narrativa cinematográfica.",
        "El objetivo principal es desglosar la estructura formal de Silent Hill 3 (2003) para extraer su esencia atmosférica y adaptarla a una propuesta de largometraje de terror psicológico. A través de este portal, se documenta tanto el proceso de investigación teórica como la aplicación práctica en la dirección de fotografía, guionización y montaje de un teaser promocional."
      ],
      imageUrl: "https://via.placeholder.com/500x350/0a0a0a/2c2c2c?text=Analisis+TFG",
      imageAlt: "Documentación y esquemas del TFG"
    },
    {
      id: 2,
      subtitle: "Bloque 02 // Transición Mediática",
      title: "Videojuego vs Película: Activo vs Pasivo",
      textBlocks: [
        "El núcleo de la investigación plantea un dilema fundamental: ¿Cómo trasladar el terror de una actividad activa (donde el usuario tiene el control del personaje y el ritmo) a una actividad pasiva (donde el espectador se limita a observar la visión del director)?",
        "En el videojuego, la tensión se genera por la vulnerabilidad y la toma de decisiones bajo presión. En el cine, esa pérdida de control del espectador debe suplirse con un diseño de sonido inmersivo, un montaje que altere la percepción temporal y un uso expresivo del color (gamas industriales y desaturadas) para inducir la misma angustia psicológica."
      ],
      imageUrl: "https://via.placeholder.com/500x350/0a0a0a/4a0e17?text=Activo+vs+Pasivo",
      imageAlt: "Estudio de la narrativa activa frente a la pasiva"
    },
    {
      id: 3,
      subtitle: "Bloque 03 // Análisis Temático",
      title: "Universo, Personajes y Simbología de SH3",
      textBlocks: [
        "Silent Hill 3 destaca por su terror de corte puramente visceral y psicológico, alejándose de los sustos fáciles (jump scares). La investigación profundiza en la psique de Heather Mason, la dualidad de su identidad y la representación de sus miedos a través de los escenarios.",
        "El paso del 'Mundo Normal' al 'Otro Mundo' (Otherworld) se analiza desde la perspectiva de la realización audiovisual: cómo recrear el óxido, las rejillas industriales y las paredes sangrantes mediante localizaciones reales, efectos prácticos de iluminación y postproducción digital."
      ],
      imageUrl: "https://via.placeholder.com/500x350/0a0a0a/5c2c16?text=Simbologia+SH3",
      imageAlt: "Análisis de escenarios y arte de Silent Hill 3"
    }
  ];

  const toggleSection = (id: number) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Cabecera */}
      <div className="space-y-2 text-center md:text-left mb-8">
        <span className="text-xs uppercase tracking-[0.3em] text-shRust font-bold">Fase de Análisis</span>
        <h2 className="text-3xl font-serif tracking-wider text-white uppercase">
          Investigación Teórica
        </h2>
      </div>

      {/* Lista Desplegable (Acordeón) */}
      <div className="space-y-4">
        {sections.map((section) => {
          const isOpen = openSection === section.id;
          
          return (
            <div 
              key={section.id} 
              className="border border-shRust/30 rounded-md overflow-hidden bg-shBlack/50 backdrop-blur-sm shadow-md transition-all duration-300"
            >
              {/* Botón de apertura (Header del acordeón) */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-5 text-left bg-shAsh/20 hover:bg-shAsh/40 transition-colors duration-300 group"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] tracking-widest text-shRust uppercase font-bold">
                    {section.subtitle}
                  </span>
                  <span className="block text-base md:text-lg font-serif text-shFog group-hover:text-white transition-colors duration-200">
                    {section.title}
                  </span>
                </div>
                
                {/* Icono de flecha que rota según el estado */}
                <svg 
                  className={`w-5 h-5 text-shRust group-hover:text-shBlood transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Contenido desplegable con animación de altura */}
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-300 opacity-100 border-t border-shRust/10' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-shBlack/40">
                  
                  {/* Bloque de Textos */}
                  <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed font-sans">
                    {section.textBlocks.map((text, index) => (
                      <p key={index}>{text}</p>
                    ))}
                  </div>

                  {/* Bloque de Imagen Enmarcada */}
                  <div className="w-full flex justify-center">
                    <div className="relative w-full rounded border border-shRust/40 overflow-hidden bg-shBlack shadow-lg group">
                      <img 
                        src={section.imageUrl} 
                        alt={section.imageAlt} 
                        className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      {/* Tinte sutil al pasar el ratón por la imagen */}
                      <div className="absolute inset-0 bg-shBlood/10 pointer-events-none mix-blend-color" />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>
      
    </div>
  );
};