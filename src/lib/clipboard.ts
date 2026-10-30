/**
 * Copia texto para a área de transferência. Usa a Clipboard API e, se ela estiver
 * indisponível ou sem permissão (navegadores embutidos, http sem localhost), cai
 * para o método antigo: um campo oculto + execCommand('copy').
 */
export function copyText(text: string): Promise<void> {
  const fallback = () =>
    new Promise<void>((resolve, reject) => {
      const previousFocus = document.activeElement as HTMLElement | null
      const field = document.createElement('textarea')
      field.value = text
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      field.remove()
      previousFocus?.focus()
      if (copied) resolve()
      else reject(new Error('Cópia não permitida'))
    })

  return navigator.clipboard ? navigator.clipboard.writeText(text).catch(fallback) : fallback()
}
