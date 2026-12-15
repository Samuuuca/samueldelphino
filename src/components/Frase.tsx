import type { CSSProperties } from 'react'

/** Um parágrafo grande cujas palavras acendem conforme a página rola. */
export function Frase({ texto }: { texto: string }) {
  const palavras = texto.split(' ')
  return (
    <p className="frase">
      {palavras.map((p, i) => (
        <span key={i} style={{ '--p': i / palavras.length } as CSSProperties}>
          {p}{' '}
        </span>
      ))}
    </p>
  )
}
