import { useRef } from 'react'

export default function WordForm({ input, error, isValidating, lastWord, onChange, onSubmit }) {
  const inputRef = useRef(null)
  const lastLetter = lastWord?.at(-1)

  function handleSubmit(event) {
    event.preventDefault()
    inputRef.current.focus()
    onSubmit()
  }

  let inputState = ''
  if (error) inputState = ' word-form__input--error'
  else if (lastWord) inputState = ' word-form__input--active'

  return (
    <form className="word-form" onSubmit={handleSubmit}>
      <label htmlFor="game-word">
        {lastLetter
          ? <>Avanzá con una palabra que empiece con <strong>«{lastLetter}»</strong></>
          : 'Escribí cualquier palabra para empezar'}
      </label>
      <input
        id="game-word"
        ref={inputRef}
        className={`word-form__input${inputState}`}
        autoFocus
        value={input}
        onChange={(event) => onChange(event.target.value)}
        placeholder={lastLetter ? `${lastLetter}…` : 'por ejemplo: casa'}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        readOnly={isValidating}
        aria-invalid={Boolean(error)}
        aria-describedby="game-feedback"
      />
      <button className="button" type="submit" disabled={isValidating || !input.trim()}>
        {isValidating ? 'Validando…' : lastWord ? 'Validar' : 'Jugar'}
      </button>
      <p id="game-feedback" className="status status--error" role="status">
        {error && `${error} No avanzás y el reloj sigue.`}
      </p>
    </form>
  )
}
