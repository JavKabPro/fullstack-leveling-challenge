# Spec: Balloon Pop Game
## Objetivo
Crear un juego interactivo de explotar globos donde el jugador hace clic en globos que aparecen aleatoriamente en la pantalla. Cada globo explotado suma puntos. El juego tiene un temporizador de 30 segundos.

## Stack Tecnológico
- React 18+ con TypeScript
- Vite como bundler
- CSS Modules (NO Tailwind, NO librerías UI externas)
- Sin dependencias adicionales de juegos

## Alcance

INCLUYE:

- Pantalla de inicio con botón "Jugar"
- Pantalla de juego con globos animados
- Temporizador de 30 segundos con cuenta regresiva visual
- Sistema de puntuación
- Pantalla de Game Over con puntaje final y botón "Jugar de nuevo"
- Animaciones CSS puras (float, pop, shake)
- Diseño responsive

NO INCLUYE:

- Sonidos o audio
- Backend o base de datos
- Autenticación
- Leaderboard persistente

Aquí tienes la transcripción exacta de la segunda imagen:

## Requisitos Funcionales
1. Los globos aparecen desde la parte inferior de la pantalla y flotan hacia arriba con velocidades aleatorias
2. Cada globo tiene un color aleatorio de una paleta predefinida
3. Al hacer clic en un globo, este explota con una animación y suma +10 puntos
4. Aparecen entre 1-3 globos nuevos cada 1-2 segundos
5. Los globos que llegan arriba sin ser explotados desaparecen (no restan puntos)
6. El temporizador muestra MM:SS y cambia a rojo cuando quedan menos de 10 segundos
7. El juego termina automáticamente al llegar a 0:00

## Restricciones
- Toda la lógica de estado debe usar React hooks (useState, useEffect, useCallback)
- Los componentes deben estar tipados con TypeScript (no usar 'any')
- La estructura de carpetas debe seguir: src/components/, src/hooks/, src/types/, src/styles/
- Código limpio: nombres descriptivos en inglés, componentes pequeños y reutilizables

## Criterios de Verificación
- El proyecto inicia sin errores con 'npm run dev'
- Los globos flotan suavemente (60fps, sin jank)
- El puntaje incrementa correctamente al hacer clic
- El temporizador funciona con precisión
- La pantalla de Game Over muestra el puntaje correcto
- TypeScript compila sin errores ('npm run build')
- Responsive: funciona en pantallas de 320px a 1920px