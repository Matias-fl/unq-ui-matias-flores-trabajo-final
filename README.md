# Palabras encadenadas

Trabajo Final Integrador de **Construccion de Interfaces de Usuario** (UNQ, 2.° cuatrimestre 2026).

Juego hecho en React donde el objetivo es armar la cadena de palabras más larga posible antes de que se termine el tiempo. Cada palabra tiene que empezar con la última letra de la anterior, y la cadena se dibuja como un camino de juego de mesa que avanza casillero por casillero.

## Cómo se juega

1. Escribí tu nombre en el inicio y tocá **Empezar partida**.
2. La primera palabra puede ser cualquiera que exista en el diccionario español. El reloj arranca recién cuando se acepta esa primera palabra.
3. Desde la segunda, cada palabra tiene que empezar con la última letra de la anterior: `gato → oveja → avión`. Las tildes no cuentan para encadenar (después de `avión` sigue una palabra con «n»), pero la «ñ» sí es una letra distinta.
4. Cada turno dura **15 segundos**. Con cada palabra válida el reloj vuelve a 15.
5. Cada letra de una palabra válida suma 1 punto: `gato (4) + oveja (5) + avión (5) = 14 puntos`.
6. Si la palabra no existe, ya fue usada o no respeta el encadenamiento, el juego te dice el motivo. La palabra no se agrega y el reloj sigue corriendo.
7. Cuando el reloj llega a 0 termina la partida, y se muestran el puntaje final y la cantidad de palabras encadenadas.


## Requisitos

- [Node.js](https://nodejs.org/) **20.19 o superior** (o 22.12 o superior), que es lo que pide Vite 8.
- npm, que viene con Node.
- Conexión a internet, para validar las palabras con la API.

Para ver qué versión de Node tenés instalada:

```bash
node --version
```

## Descarga e instalación

Cloná el repositorio y entrá a la carpeta:

```bash
git clone https://github.com/Matias-fl/unq-ui-matias-flores-trabajo-final.git
cd unq-ui-matias-flores-trabajo-final
```



Instalá las dependencias:

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

Abrí en el navegador la dirección que muestra la terminal, normalmente [http://localhost:5173](http://localhost:5173).


