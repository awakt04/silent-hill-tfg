// src/pages/Personajes.tsx
import { useState } from 'react';
import { PersonajesCarousel } from '../components/characters/PersonajesCarousel';
import { PersonajeDetail } from '../components/characters/PersonajeDetail';
export interface Character {
  id: string;
  name: string;
  role: string;
  gameImg: string;
  actorImg: string;
  bio: string;
  historyBlocks: string[];
  galleryImages: string[];
  // 🌟 Nuevos campos para la ficha estilo Wikipedia
  actorName: string;
  actorBirth: string;
  actorNationality: string;
  actorRoles: string;
}

export const Personajes = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const characters: Character[] = [
    {
      id: 'heather',
      name: "Heather Mason",
      role: "Protagonista / Encarnación del pasado",
      gameImg: "https://via.placeholder.com/400x500/1a1a1a/5c2c16?text=Heather+Juego",
      actorImg: "https://via.placeholder.com/400x500/222/999?text=Sophia+Lillis", 
      bio: "Una adolescente aparentemente normal con un temperamento fuerte. Su vida cambia al verse atrapada en el Otro Mundo.",
      historyBlocks: [
        "Heather es, en realidad, la reencarnación de Alessa Gillespie y Cheryl Mason. Su viaje no es solo de supervivencia, sino de autodescubrimiento y horror al comprender los planes que el Culto de Silent Hill tiene deparados para ella.",
        "Para la adaptación cinematográfica, se busca capturar su vulnerabilidad inicial transformándose progresivamente en una determinación fría y curtida por el trauma, un arco de personaje vital en la narrativa audiovisual de terror."
      ],
      galleryImages: [
        "https://via.placeholder.com/600x400/2c2c2c/0a0a0a?text=Heather+Escena+1",
        "https://via.placeholder.com/600x400/5c2c16/0a0a0a?text=Heather+Escena+2"
      ],
      // 🌟 Datos del actor
      actorName: "Sophia Lillis (Propuesta)",
      actorBirth: "13 de febrero de 2002 (Crown Heights, Nueva York)",
      actorNationality: "Estadounidense",
      actorRoles: "It (2017), Sharp Objects (2018), Dungeons & Dragons (2023)"
    },
    {
      id: 'claudia',
      name: "Claudia Wolf",
      role: "Antagonista / Sacerdotisa del Culto",
      gameImg: "https://via.placeholder.com/400x500/1a1a1a/5c2c16?text=Claudia+Juego",
      actorImg: "https://via.placeholder.com/400x500/222/999?text=Tilda+Swinton",
      bio: "Líder religiosa del Culto. Cree ciegamente que el nacimiento del Dios de Silent Hill traerá un paraíso eterno.",
      historyBlocks: [
        "Claudia actúa motivada por un trauma infantil severo y una devoción fanática heredada de su padre, Leonard Wolf. Su presencia física transmite una rigidez monacal y una frialdad incómoda.",
        "En la dirección de actores para la película, su perfil requiere una interpretación sutil pero terrorífica: una villana que no grita, sino que convence con una serenidad desquiciante respaldada por una iluminación de claroscuros."
      ],
      galleryImages: [
        "https://via.placeholder.com/600x400/2c2c2c/0a0a0a?text=Claudia+Escena+1"
      ],
      // 🌟 Datos del actor
      actorName: "Tilda Swinton (Referencia)",
      actorBirth: "5 de noviembre de 1960 (Londres, Reino Unido)",
      actorNationality: "Británica",
      actorRoles: "Constantine (2005), Suspiria (2018), El cubo de cristal"
    },
    {
      id: 'douglas',
      name: "Douglas Cartland",
      role: "Aliado / Detective Privado",
      gameImg: "https://static.wikia.nocookie.net/silenthill/images/6/6b/DouglasMall.png/revision/latest?cb=20120917002153&path-prefix=es",
      actorImg: "https://static.wikia.nocookie.net/silenthill/images/0/08/Douglas.png/revision/latest/scale-to-width-down/2708?cb=20110908070006&path-prefix=es",
      bio: "Un detective veterano contratado por Claudia para encontrar a Heather. Tras descubrir la verdad, decide protegerla.",
      historyBlocks: [
        "Douglas representa la mirada del espectador ajeno al horror: un hombre común envuelto en una pesadilla cósmica y religiosa. Su culpa por la muerte de su hijo define su instinto protector hacia Heather.",
        "Visualmente, su estética bebe directamente del cine negro clásico (film noir): gabardina, luces expresionistas y un aura de cansancio absoluto que contrasta con el horror visceral del entorno."
      ],
      galleryImages: [
        "https://via.placeholder.com/600x400/2c2c2c/0a0a0a?text=Douglas+Escena+1"
      ],
      // 🌟 Datos del actor
      actorName: "Bryan Cranston (Referencia)",
      actorBirth: "7 de marzo de 1956 (Hollywood, California)",
      actorNationality: "Estadounidense",
      actorRoles: "Breaking Bad (2008), Drive (2011), Godzilla (2014)"
    }
  ];

  return (
    <div className="w-full">
      {!selectedCharacter ? (
        <PersonajesCarousel characters={characters} onSelectCharacter={setSelectedCharacter} />
      ) : (
        <PersonajeDetail character={selectedCharacter} onBack={() => setSelectedCharacter(null)} />
      )}
    </div>
  );
};