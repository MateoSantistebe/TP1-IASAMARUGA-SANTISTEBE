# Entrega 1 - Desarrollo de la Idea

## 1. Referentes

Me basé principalmente en el artista llamado Richard D. James, mejor conocido como Aphex Twin o AFX, ya que tiene varios nombres. Es un DJ y compositor irlandés el cual hace música experimental y abstracta. Me parece muy copado todo el arte que tiene, no solo en las canciones sino también en las tapas de los discos, en las portadas y en todo eso.

## 2. Disparadores

La idea que me disparó a hacer esta obra es justamente la música de Aphex Twin y un poco el ambient en general. Hay muchos más artistas también que me gustan, pero tomé como ejemplo el disco Selected Ambient Works 85-92 y el track IZ-US. Estos tienen una imagen y canciones que me gustan y me atrapan bastante. Todo esto me disparó a hacer este proyecto, una obra que es minimalista, que es ambient y que busca un poco relajar (o hay algo de eso).

## 3. Estructura

El proyecto se forma por una clase llamada "Mundo" y una clase llamada "Escena", las cuales son el núcleo de la obra. De la clase "Escena" heredan 6 escenas más:

-EscenaComienzo: Es justamente la pantalla de inicio.
-EscenaNavegacion: Es la escena para navegar entre las escenas que tienen contenido.
-Escena01, Escena02 y Escena03: Son las escenas que deberían tener contenido (que todavía no lo hice), donde van a estar las ideas de interactividad y las de código generativo.
-EscenaFinal: Es simplemente una pantalla final donde termina ahí.

## 4. Herramientas

-Programación Orientada a Objetos: El uso de clases, herencia y métodos para encapsular.
-Input:Por ahora nada más usé funciones como `keyPressed` y `keyTyped`.
-Preload: Carga y manejo de la imagen y de la pista de audio.

## 5. Algoritmo

## 6. Paleta de Colores / Visual

La paleta de colores elegida fue prácticamente de blancos, negros y grises.
Me gustaría también darle algo visual más analógico, hacerle como un sistema medio VHS, o darle una textura de monitor CRT.

## 7. Guion de Desarrollo de la Aplicación

Los pasos principales que estructuraron el desarrollo hasta ahora fueron:

1. Definición de la arquitectura base: Creación del "motor" de escenas con la clase "Mundo" y la clase "Escena" para asegurar escalabilidad.
2. Implementación de la navegación global: Configuración de los controles y saltos entre pantallas (ESPACIO para avanzar, ESC para menú).
3. Carga de assets: Incorporación de archivos multimedia (imagen y sonido flac) asegurando que se carguen antes de iniciar el programa mediante "preload".
4. Armado del esqueleto del proyecto: Creación de las 6 clases correspondientes a las escenas con textos de prueba y fondos para verificar la transición de escenas.
