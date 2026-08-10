CARPETA DE ASSETS - Novela Gráfica Miguel
==========================================

IMÁGENES
--------
Coloca aquí las imágenes con estos nombres exactos:

  - navi.jpg          -> JPG de Navi (personaje asistente). ~500x750.
  - ttt.jpg           -> JPG de Tung Tung Tung Sahur. ~500x750.
  - donquijote.jpg    -> Imagen del acertijo 1 (autor del Quijote).

Opcional (para acertijos y recuerdos):
  - riddle2.jpg                (acertijo 2: es solo imagen)
  - riddle3.png                (imagen opcional del acertijo 3)
  - memory1.png, memory2.png, memory3.png

Para usar las imágenes opcionales de acertijos/recuerdos, editar `script.js`
y poner la ruta en el campo `image` correspondiente (dentro de RIDDLES y MEMORIES).


AUDIO
-----
Coloca aquí los mp3 con estos nombres exactos:

  MÚSICA (loops):
  - fondo.mp3              -> Música suave de fondo. Empieza cuando Navi
                              aparece y suena en bucle. Se apaga con fade
                              cuando arranca el brainrot. Vuelve al derrotar
                              a TTT.
  - musicabrainrot1.mp3    -> Loop. Empieza tras el 1er acertijo (cuando TTT
                              vuelve diciendo "voy a combatir con brainrot").
  - musicabrainrot2.mp3    -> Loop. Sustituye a la 1 tras el 2º acertijo
                              y suena hasta que TTT es derrotado
                              (fade-out lento en la derrota).
  - victory.mp3            -> Música de victoria. Empieza tras el "yay"
                              en la pantalla de cumpleaños, en bucle.
  - ticking.mp3            -> Tictac durante los acertijos (bucle). Suena
                              a la vez que la música malvada (se solapan).
                              Arranca al abrir el modal del acertijo y no
                              se reinicia entre reintentos por timeout.

  EFECTOS / VOCES (una sola reproducción):
  - navi.mp3               -> Voz de Navi. Suena al empezar cada diálogo
                              suyo. Se desvanece al terminar el texto.
  - ttt.mp3                -> Voz de TTT. Igual, cada vez que habla.
  - yay.mp3                -> Grito de "yay" al aparecer la pantalla de
                              cumpleaños. Justo después empieza victory.mp3.
  - error.mp3              -> Efecto al fallar. Suena cuando se introduce
                              un nombre incorrecto en la pantalla inicial,
                              cuando se falla una respuesta en un acertijo
                              y cuando se agota el tiempo de un acertijo.
  - digital.mp3            -> Sonido digital de "escribiendo". Arranca al
                              empezar cada línea de la terminal de carga
                              y se para al terminar esa línea (~5 s de
                              cabecera; cada línea es más corta que eso).

Notas:
  - Si algún mp3 no está, se salta silenciosamente (el juego sigue).
  - Volúmenes ajustables en `script.js` -> const AUDIO_VOLUMES.
  - Todas las transiciones de música son con fade in/out (no cortes secos).
  - Cada vez que se agota el tiempo de un acertijo, el brainrot sube su
    volumen un 10% (multiplicador acumulativo).
  - Los diálogos NO se pueden saltar: siempre completan su animación y su
    voz correspondiente.
