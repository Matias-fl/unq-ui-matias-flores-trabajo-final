export const TURN_SECONDS = 15

export const RULES = [
  {
    title: 'Arrancá con cualquier palabra',
    text: 'Tiene que existir en el diccionario español. El reloj empieza cuando la aceptamos.',
  },
  {
    title: 'Encadená por la última letra',
    text: 'Cada palabra empieza con la última letra de la anterior: gato → oveja → avión. No podés repetir palabras.',
  },
  {
    title: `${TURN_SECONDS} segundos por casillero`,
    text: `Cada palabra válida avanza un casillero y vuelve el reloj a ${TURN_SECONDS}. Si llega a 0, termina la partida.`,
  },
  {
    title: 'Un punto por letra',
    text: 'gato (4) + oveja (5) + avión (5) = 14 puntos. Las palabras rechazadas no suman ni reinician el reloj.',
  },
]

export function normalizeWord(word) {
  return word.trim().toLowerCase().normalize('NFC')
}

export function chainLetter(letter) {
  return letter.normalize('NFD').replace(/[\u0301\u0308]/g, '').normalize('NFC')
}

export function getWordError(word, words) {
  if (!/^[a-záéíóúüñ]+$/u.test(word)) {
    return 'Ingresá una sola palabra, usando letras.'
  }

  if (words.includes(word)) {
    return `«${word}» ya fue utilizada en esta partida.`
  }

  const previousWord = words.at(-1)
  if (previousWord && chainLetter(word[0]) !== chainLetter(previousWord.at(-1))) {
    return `«${word}» no respeta la regla de encadenamiento: tiene que empezar con «${previousWord.at(-1)}».`
  }

  return ''
}

export function pointsLabel(points) {
  return points === 1 ? 'punto' : 'puntos'
}
