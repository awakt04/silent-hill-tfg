import { useState } from "react";
import { BackgroundLayer } from "./components/common/BackgroundLayer";
import { GrainOverlay } from "./components/common/GrainOverlay";
import { MainContainer } from "./components/common/MainContainer";
import { Navbar } from "./components/common/Navbar";
import { Home } from "./sections/Home";
import { Trailer } from "./sections/Trailer";
import { Investigacion } from "./sections/Investigacion";
import { Personajes } from "./sections/Personajes";

function App() {
  // Estado para controlar qué pestaña se muestra (por defecto 'home')
  const [activeTab, setActiveTab] = useState('home');

  // Función para renderizar la página correcta
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'trailer':
        return <Trailer />;
      case 'investigacion':
        return <Investigacion />;
      case 'personajes':
        return <Personajes />
      case 'makingof':
        return <div className="text-center py-12 text-shRust">Sección Making Of - Próximamente</div>;
      case 'referencias':
        return <div className="text-center py-12 text-shRust">Sección Referencias - Próximamente</div>;
      default:
        return <Home />;
    }
  };


  return (
    // Contenedor raíz con el fondo base negro del juego
    <div className="relative min-h-screen w-full bg-shBlack flex flex-col overflow-x-hidden select-none">
      
      {/* CAPA 1: Capa de ruido analógico (Arriba del todo, z-50) */}
      <GrainOverlay />

      {/* CAPA 2: Imagen de fondo fija con viñeta de cine (Abajo del todo, z-0) */}
      <BackgroundLayer />

      {/* CAPA 3: Navbar superior flotante */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* CAPA 4: El contenedor de contenido (Hereda z-index relativo, queda por encima del fondo) */}
      <MainContainer>
        {renderPage()}
      </MainContainer>
      
    </div>
  );
}

export default App;