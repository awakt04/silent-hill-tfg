import React from 'react';

interface MainContainerProps {
  children: React.ReactNode;
}

export const MainContainer = ({ children }: MainContainerProps) => {
  return (
    /* mt-28: Margen superior para que no se solape con la Navbar fija (h-20)
      mx-4 / md:mx-auto: Margen a los lados en móvil, centrado en pantallas grandes
      bg-[#2c2c2c]/40: Color gris ceniza con 40% de opacidad
    */
    <main className="mt-28 mb-12 mx-4 md:mx-auto max-w-6xl w-[calc(100%-2rem)] md:w-11/12 bg-shAsh/40 backdrop-blur-md border border-shRust/30 rounded-md p-6 md:p-10 min-h-[calc(100vh-10rem)] shadow-[0_0_50px_rgba(0,0,0,0.8)] text-shFog">
      {children}
    </main>
  );
};