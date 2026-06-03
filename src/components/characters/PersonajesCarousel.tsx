import type { Character } from "../../sections/Personajes";

interface PersonajesCarouselProps {
  characters: Character[];
  onSelectCharacter: (char: Character) => void;
}

export const PersonajesCarousel = ({ characters, onSelectCharacter }: PersonajesCarouselProps) => {
  return (
    <div className="space-y-8 animate-fade-in w-full">
      {/* Cabecera */}
      <div className="space-y-2 text-center md:text-left">
        <span className="text-xs uppercase tracking-[0.3em] text-shRust font-bold">Elenco Audiovisual</span>
        <h2 className="text-3xl font-serif tracking-wider text-white uppercase">Personajes</h2>
        <p className="text-xs text-gray-400 italic">
          Desliza horizontalmente. Pasa el ratón para ver al actor y pulsa para leer la biografía.
        </p>
      </div>

      {/* 🎡 CONTENEDOR DEL CARRUSEL HORIZONTAL 
          - flex overflow-x-auto: Permite el desplazamiento horizontal.
          - snap-x snap-mandatory: Hace que las tarjetas se "enganchen" magnéticamente al hacer scroll.
          - scrollbar-thin: Estiliza la barra en navegadores compatibles.
      */}
      <div className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-shRust/50 scrollbar-track-transparent">
        {characters.map((char) => (
          <div
            key={char.id}
            onClick={() => onSelectCharacter(char)}
            className="snap-center shrink-0 w-64 h-96 md:w-72 md:h-105 bg-shBlack border border-shRust/30 hover:border-shBloodBright/80 rounded-lg overflow-hidden relative group cursor-pointer shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* 🌟 EFECTO HOVER INTERNO DE LA TARJETA (Juego ⇄ Actor) */}
            <div className="absolute inset-0 w-full h-full">
              {/* Imagen Videojuego (Por defecto) */}
              <img 
                src={char.gameImg} 
                alt={`${char.name} Juego`}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              {/* Imagen Actor Real (Aparece en Hover) */}
              <img 
                src={char.actorImg} 
                alt={`${char.name} Actor`}
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 scale-105 group-hover:scale-100 transform"
              />
            </div>

            {/* Degradado inferior para garantizar la legibilidad del texto */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent opacity-90 pointer-events-none" />

            {/* Textos superpuestos al fondo de la tarjeta */}
            <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1 pointer-events-none">
              <span className="text-[10px] tracking-widest text-shBloodBright font-mono block uppercase bg-shBlack/60 px-2 py-0.5 rounded w-max border border-shRust/20">
                {char.id === 'heather' ? 'Protagonista' : char.id === 'claudia' ? 'Antagonista' : 'Aliado'}
              </span>
              <h3 className="text-lg md:text-xl font-serif text-white tracking-wide group-hover:text-shBloodBright transition-colors">
                {char.name}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-2">
                {char.bio}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};