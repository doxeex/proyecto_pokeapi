# Pokémon Adivinanzas 🎮

Quiz de Pokémon en español construido con **Next.js 16**, **React 19** y **TypeScript**. Los datos del juego se obtienen en tiempo real desde la [PokéAPI](https://pokeapi.co/).

> Proyecto de portafolio — fan game no oficial sin fines de lucro.  
> Pokémon © Nintendo / Game Freak / The Pokémon Company.

---

## Características

- **3 niveles de dificultad** — Fácil, Normal y Difícil, cada uno con tipos de pregunta distintos.
- **7 tipos de pregunta** — imagen→nombre, nombre→imagen, tipo, movimiento, evolución, naturaleza y objeto.
- **9 generaciones** — filtrá por generación o jugá con todos los Pokémon.
- **Sistema de puntuación con tiers** — el marcador cambia de color con cada hito (10 / 20 / 30 / 40 pts).
- **Música y efectos de sonido** — BGM con control de volumen y SFX via Web Audio API.
- **Fondo animado** — arte pixel generado proceduralmente en canvas con semilla LCG reproducible.
- **Responsive** — funciona en desktop y mobile.

---

## Stack técnico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript |
| Estilos | Tailwind CSS v4 |
| Tipografías | Press Start 2P + Nunito (Google Fonts) |
| Datos | PokéAPI (REST, sin autenticación) |
| Audio | Web Audio API + `<audio>` |

---

## Estructura del proyecto

```
app/              Layout y página raíz (Next.js App Router)
components/
  screens/        Pantallas del juego (Menú, Dificultad, Generación, Juego, Game Over)
  game/           Componentes de la pantalla de juego (panel Pokémon, pregunta, grilla de respuestas)
  ui/             Componentes reutilizables (barra de volumen)
hooks/            useGame (lógica de estado) · useAudio (BGM + SFX)
lib/              Constantes · cliente PokéAPI · generadores de preguntas · utilidades
types/            Tipos TypeScript del dominio del juego
public/           Assets estáticos (bgm.mp3)
```

---

## Correr localmente

Requiere **Node.js 18+**.

```bash
git clone https://github.com/doxeex/proyecto_nextjs_pkmn.git
cd proyecto_nextjs_pkmn
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Deploy

El proyecto está configurado para deployarse en **Vercel** sin configuración adicional.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/doxeex/proyecto_nextjs_pkmn)
