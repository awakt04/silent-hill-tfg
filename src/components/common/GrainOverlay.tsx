// Componente para inyectar el filtro de ruido estático / granulado analógico
export const GrainOverlay = () => {
  return (
    <>
      <style>{`
        @keyframes noiseAnimation {
          0% { transform: translate(0,0) }
          10% { transform: translate(-1%, -1%) }
          20% { transform: translate(-2%, 1%) }
          30% { transform: translate(1%, -2%) }
          40% { transform: translate(-1%, 3%) }
          50% { transform: translate(-2%, 1%) }
          60% { transform: translate(1%, 2%) }
          70% { transform: translate(2%, 1%) }
          80% { transform: translate(-1%, -1%) }
          90% { transform: translate(1%, -3%) }
          100% { transform: translate(0, 0) }
        }
        .animate-grain {
          animation: noiseAnimation 0.5s infinite steps(1);
        }
      `}</style>

      {/* 
        Solución: Usamos style para forzar el sangrado perimetral del 5%.
        Como la animación máximo se desplaza un 3%, ese 5% extra oculta por completo los bordes vacíos.
      */}
      <div 
        className="fixed pointer-events-none z-50 opacity-[0.04] animate-grain"
        style={{
          top: '-5%',
          left: '-5%',
          right: '-5%',
          bottom: '-5%',
          width: '110%',
          height: '110%',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
};