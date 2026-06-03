export const Trailer = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Cabecera de la sección */}
      <div className="space-y-2 text-center md:text-left">
        <span className="text-xs uppercase tracking-[0.3em] text-shRust font-bold">Pieza Audiovisual</span>
        <h2 className="text-3xl font-serif tracking-wider text-white uppercase">
          Teaser Tráiler Oficial
        </h2>
      </div>

      {/* 🎬 CONTENEDOR DEL VÍDEO EMBEBIDO (REDUCCIÓN DE CARGA PARA VERCEL)
          - aspect-video: Mantiene la proporción cinematográfica 16:9 automáticamente
          - border-shRust/50: Marco estilo óxido industrial
      */}
      <div className="w-full aspect-video rounded border-2 border-shRust/50 shadow-[0_0_40px_rgba(0,0,0,0.9)] overflow-hidden bg-shBlack">
        <iframe
          className="w-full h-full"
          // Cambiar el ID "dQw4w9WgXcQ" por el ID real del video de YouTube cuando el estudiante lo suba
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
          title="Silent Hill 3 Fan Film Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      {/* 📝 SECCIÓN DE LA SINOPSIS */}
      <div className="bg-shBlack/60 border border-shRust/20 rounded-md p-6 md:p-8 space-y-4 shadow-inner">
        <h3 className="text-lg font-serif tracking-widest text-shBlood uppercase font-bold border-b border-shRust/20 pb-2">
          Sinopsis de la Pieza
        </h3>
        
        <div className="text-sm md:text-base text-gray-300 space-y-4 leading-relaxed font-sans">
          <p>
            El tráiler promocional traslada la asfixiante atmósfera del videojuego original de 2003 a un lenguaje puramente cinematográfico. A través de un montaje rítmico y fragmentado, la pieza introduce a <strong className="text-white font-medium">Heather Mason</strong> en su viaje hacia la madurez física y espiritual, distorsionada por las pesadillas del Culto de Silent Hill.
          </p>
          <p className="text-gray-400 italic">
            "El centro comercial se vacía. Las paredes comienzan a sangrar. El eco de una sirena industrial marca el cambio hacia el Otro Mundo. No hay escapatoria de los pecados del pasado."
          </p>
          <p>
            Esta pieza audiovisual funciona como el pilar práctico del TFG de Realización, sirviendo de escaparate para el diseño de localizaciones, el tratamiento del color analógico y la dirección de actores basada en el terror psicológico.
          </p>
        </div>
      </div>

    </div>
  );
};