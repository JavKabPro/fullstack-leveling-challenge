# Balloon Pop Challenge

Juego interactivo desarrollado con React y TypeScript donde el objetivo es explotar la mayor cantidad posible de globos antes de que finalice el tiempo.

El jugador dispone de 30 segundos para obtener la puntuación más alta haciendo clic sobre los globos que aparecen en pantalla.

## Características

### Mecánica de Juego

* Temporizador de 30 segundos.
* Generación dinámica de globos.
* Sistema de puntuación en tiempo real.
* Incremento de puntaje por cada globo explotado.
* Finalización automática al terminar el tiempo.
* Pantalla de resultado con puntuación final.
* Opción para reiniciar la partida.

### Interfaz

* Diseño responsive.
* Animaciones visuales para los globos.
* Actualización instantánea del marcador.
* Experiencia optimizada para dispositivos móviles y escritorio.

## Tecnologías Utilizadas

* React 18
* TypeScript
* Vite
* CSS Modules
* React Hooks

## Objetivos de Aprendizaje

Este proyecto fue desarrollado para practicar conceptos fundamentales de desarrollo Frontend:

* Manejo de estado con React Hooks.
* Renderizado dinámico de componentes.
* Gestión de eventos de usuario.
* Temporizadores y lógica de juego.
* Desarrollo responsivo.
* Organización de proyectos con TypeScript.

## Estructura del Proyecto

```text
src/
├── components/
├── hooks/
├── styles/
├── types/
├── assets/
└── App.tsx
```

## Instalación

Clonar el repositorio:

```bash
git clone <url-del-repositorio>
```

Ingresar al proyecto:

```bash
cd balloon-pop-challenge
```

Instalar dependencias:

```bash
npm install
```

Ejecutar en modo desarrollo:

```bash
npm run dev
```

Generar build de producción:

```bash
npm run build
```

Vista previa del build:

```bash
npm run preview
```

## Reglas del Juego

1. Presiona "Jugar" para iniciar la partida.
2. Explota tantos globos como sea posible.
3. Cada globo explotado suma puntos.
4. El tiempo máximo es de 30 segundos.
5. Cuando el contador llegue a cero, la partida termina.
6. Intenta superar tu mejor puntuación en cada intento.

## Desarrollo

Proyecto desarrollado como ejercicio práctico de nivelación y fortalecimiento de habilidades en React, TypeScript y desarrollo de interfaces interactivas.

## Posibles Mejoras Futuras

* Niveles de dificultad.
* Diferentes tipos de globos con puntuaciones especiales.
* Ranking de puntuaciones.
* Efectos de sonido.
* Persistencia de récords locales.
* Modos de juego adicionales.

## Licencia

Proyecto con fines educativos y demostrativos.
