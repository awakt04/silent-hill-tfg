import type { Character } from "../../sections/Personajes";


interface PersonajeDetailProps {
  character: Character;
  onBack: () => void;
}

export const PersonajeDetail = ({ character, onBack }: PersonajeDetailProps) => {
  return (
    <div className="space-y-8 animate-fade-in w-full">
      
      {/* 🏛️ GRID RESTAURADO A TABLET (md:) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        
        {/* ⬅️ COLUMNA IZQUIERDA: Botón e Historia */}
        <div className="md:col-span-2 space-y-6">
          
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-shFog hover:text-shBloodBright bg-shAsh/40 hover:bg-shBlood/30 border border-shRust/40 px-4 py-2 rounded transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver a personajes
          </button>

          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-shRust block">{character.role}</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white uppercase tracking-wide">{character.name}</h2>
          </div>

          <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed font-sans">
            {character.historyBlocks.map((block, idx) => (
              <p key={idx}>{block}</p>
            ))}
          </div>
        </div>
        
        {/* ➡️ COLUMNA DERECHA: Ficha estilo Wikipedia en Tablet */}
        <div className="w-full bg-[#121212] border border-shRust/40 rounded-sm shadow-xl overflow-hidden font-sans text-xs md:sticky md:top-24">
          
          <div className="bg-shBlood/20 border-b border-shRust/40 py-2.5 text-center font-serif font-bold text-sm tracking-wide text-white">
            Ficha del Intérprete
          </div>

          <div className="p-3 bg-shBlack flex justify-center border-b border-shRust/30">
            <div className="relative w-full aspect-4/5 bg-[#1a1a1a] rounded-sm overflow-hidden border border-gray-800">
              <img 
                src={character.actorImg} 
                alt={character.actorName} 
                className="w-full h-full object-cover object-top opacity-90"
              />
            </div>
          </div>

          {/* 🛠️ SOLUCIÓN: Usamos auto-layout de tabla para que las palabras fluyan de forma natural sin cortarse */}
          <table className="w-full text-left border-collapse text-gray-300">
            <tbody>
              <tr className="border-b border-shRust/20">
                <th className="p-2 font-bold text-shRust bg-[#1a1a1a]/30 whitespace-nowrap pr-4 align-top border-r border-shRust/20">
                  Nombre
                </th>
                <td className="p-2 text-white font-medium wrap-break-words">
                  {character.actorName}
                </td>
              </tr>
              <tr className="border-b border-shRust/20">
                <th className="p-2 font-bold text-shRust bg-[#1a1a1a]/30 align-top border-r border-shRust/20">
                  Nacimiento
                </th>
                <td className="p-2 wrap-break-words">
                  {character.actorBirth}
                </td>
              </tr>
              <tr className="border-b border-shRust/20">
                <th className="p-2 font-bold text-shRust bg-[#1a1a1a]/30 align-top border-r border-shRust/20">
                  Nacionalidad
                </th>
                <td className="p-2 wrap-break-words">
                  {character.actorNationality}
                </td>
              </tr>
              <tr className="border-b border-shRust/20">
                <th className="p-2 font-bold text-shRust bg-[#1a1a1a]/30 align-top border-r border-shRust/20">
                  Rol asignado
                </th>
                <td className="p-2 text-gray-400 italic wrap-break-words">
                  Versión cinematográfica de {character.name}
                </td>
              </tr>
              <tr>
                <th className="p-2 font-bold text-shRust bg-[#1a1a1a]/30 align-top border-r border-shRust/20">
                  Obras clave
                </th>
                <td className="p-2 text-[11px] text-gray-300 leading-normal wrap-break-words">
                  {character.actorRoles}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      {/* 📸 GALERÍA INFERIOR */}
      <div className="pt-6 space-y-4 border-t border-shRust/10">
        <h3 className="text-sm font-serif tracking-[0.2em] text-shBlood uppercase font-bold border-b border-shRust/20 pb-2">
          Estudio Visual e Imaginario
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {character.galleryImages.map((img, index) => (
            <div key={index} className="relative w-full h-64 md:h-80 bg-shBlack rounded border border-shRust/30 overflow-hidden shadow-md">
              <img 
                src={img} 
                alt={`Estudio ${character.name} ${index + 1}`} 
                className="w-full h-full object-cover object-top opacity-75"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-shBlack via-shBlack/40 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};