export const Home = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* SECCIÓN DEL CARTEL */}
      <div className="flex justify-center items-center order-2 md:order-1">
        <div className="relative group max-w-sm w-full rounded border-2 border-shRust/60 shadow-[0_0_30px_rgba(92,44,22,0.4)] overflow-hidden bg-shBlack">
          {/* Reemplazar 'src' con la ruta real del cartel más adelante */}
          <img
            src="https://media.vandal.net/m/1275/2003715108_1.jpg"
            alt="Cartel Oficial del Largometraje"
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Capa de tinte de sangre al pasar el ratón */}
          <div className="absolute inset-0 bg-shBlood/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>
      </div>

      {/* SECCIÓN DE TEXTO Y BOTONERA */}
      <div className="space-y-6 order-1 md:order-2">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-shRust font-bold">
            Fase Beta - Preproducción
          </span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-wider text-white uppercase">
            Propuesta de Largometraje
          </h2>
        </div>

        <p className="text-sm md:text-base text-gray-400 leading-relaxed">
          Mi propuesta de TFG consistirá de dos partes en las que hablare sobre
          el videojuego Silent Hill 3. <br/>La primera parte consta de un análisis en
          profundidad su historia, del creador del juego, el tema del terror,
          sus personajes y escenarios. <br/>Por último, en esta parte, intentaré dar
          respuesta a la pregunta de como es pasar de una actividad activa
          (videojuego) a una actividad pasiva (película). En la segunda parte
          realizaré un tráiler sobre el videojuego para promocionar un
          largometraje de este. Antes de llegar a esa parte, realizaría el guion
          literario, técnico, localizaciones, personajes,... <br/>Como añadido a esta
          propuesta, todo sería subido a una página web en donde se irán
          subiendo poco a poco todos los contenidos para que puedan ser
          visualizados y realizar un póster para promocionarlo.
        </p>

        {/* BOTONERA DE DESCARGA */}
        <div className="pt-4 space-y-4 sm:space-y-0 sm:flex sm:gap-4">
          <a
            href="/docs/guion-literario.pdf"
            download
            className="block text-center flex-1 bg-shBlood hover:bg-shBloodBright text-white font-medium py-3 px-4 rounded transition-all duration-300 tracking-widest text-xs uppercase border border-shBloodBright/30 shadow-lg"
          >
            Guión Literario (.PDF)
          </a>
          <a
            href="/docs/guion-tecnico.pdf"
            download
            className="block text-center flex-1 bg-shAsh hover:bg-shRust text-shFog hover:text-white font-medium py-3 px-4 rounded transition-all duration-300 tracking-widest text-xs uppercase border border-shRust/40 shadow-lg"
          >
            Guión Técnico (.PDF)
          </a>
        </div>
      </div>
    </div>
  );
};
