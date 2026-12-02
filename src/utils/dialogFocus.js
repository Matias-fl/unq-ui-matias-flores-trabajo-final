const FOCUSABLE = 'button, a[href], input, select, textarea'


export function keepFocusInDialog(event) {
  if (event.key !== 'Tab') return

  const dialog = event.currentTarget
  const focusables = [...dialog.querySelectorAll(FOCUSABLE)]
  if (focusables.length === 0) return

  const first = focusables[0]
  const last = focusables.at(-1)
  const active = document.activeElement

  if (event.shiftKey && (active === first || active === dialog)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}
