export const BackgroundLayer = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-shBlack">
      
      {/* 
        Ajustes de visibilidad:
        - Subimos a opacity-45 (puedes probar con opacity-50 si quieres aún más).
        - Quitamos el blur-[1px] para que la imagen se vea nítida y definida.
      */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 scale-105 transition-all duration-1000"
        style={{ 
          // Imagen de ejemplo atmosfèrica (cambiar por tu recurso de Silent Hill cuando lo tengas)
          backgroundImage: `url("https://www.silenthillmemories.net/sh3/wallpapers/pics/sh3_01_1024.jpg")` 
        }}
      />

      {/* 
        Efecto Viñeta Suavizado:
        - Bajamos la opacidad a opacity-75 para que la imagen se extienda más hacia los bordes.
      */}
      {/* Degradado Vertical */}
      <div className="absolute inset-0 bg-gradient-to-t from-shBlack via-transparent to-shBlack opacity-75" />
      
      {/* Degradado Horizontal */}
      <div className="absolute inset-0 bg-gradient-to-r from-shBlack via-transparent to-shBlack opacity-75" />
      
    </div>
  );
};