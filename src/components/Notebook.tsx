import { useEffect, useState } from 'react'
import { perfil } from '../data/perfil'
import { semMovimento, useNaTela } from '../movimento'

// O código que se escreve sozinho na tela. Cada linha pronta acende uma parte do cartão ao lado.
const linhas = [
  '<Cartao>',
  '  <Foto iniciais="SD" />',
  '  <Titulo>Oi, eu sou o Samuel</Titulo>',
  "  <Tags itens={['React', 'Next.js']} />",
  '  <Botao>Vamos conversar</Botao>',
  '</Cartao>',
]
const total = linhas.join('').length

/** Colore uma linha de JSX: tags, textos entre aspas e o resto. */
function Colorida({ texto }: { texto: string }) {
  return texto.split(/(<\/?\w*|\/?>|"[^"]*"?|'[^']*'?)/).map((t, i) => {
    const classe = /^(<|\/?>)/.test(t) ? 'cod-tag' : /^["']/.test(t) ? 'cod-texto' : ''
    return (
      <span key={i} className={classe}>
        {t}
      </span>
    )
  })
}

export function Notebook() {
  const [ref, naTela] = useNaTela<HTMLDivElement>(0.4)
  const [letras, setLetras] = useState(() => (semMovimento() ? total : 0))
  const pronto = letras >= total

  useEffect(() => {
    if (!naTela || pronto) return
    const id = setInterval(() => setLetras((n) => n + 1), 32)
    return () => clearInterval(id)
  }, [naTela, pronto])

  const inicios = linhas.map((_, i) => linhas.slice(0, i).join('').length)
  const feita = (i: number) => letras >= inicios[i] + linhas[i].length
  const parte = (i: number) => (feita(i) ? 'parte on' : 'parte')

  return (
    <div className="notebook" ref={ref}>
      <div className="tampa">
        <div className="tela">
          <div className="editor" aria-hidden="true">
            <p className="aba">Cartao.tsx</p>
            <pre>
              {linhas.map((l, i) => {
                const escrito = l.slice(0, Math.max(0, letras - inicios[i]))
                const cursor = pronto ? i === linhas.length - 1 : letras >= inicios[i] && !feita(i)
                return (
                  <code key={l}>
                    <Colorida texto={escrito} />
                    {cursor && <i className="cursor" />}
                  </code>
                )
              })}
            </pre>
          </div>
          <div className="previa">
            <div className={letras > 0 ? `${parte(0)} cartao` : 'parte cartao'}>
              <span className={`${parte(1)} foto`}>SD</span>
              <strong className={parte(2)}>Oi, eu sou o Samuel</strong>
              <span className={`${parte(3)} tags`}>
                <span>React</span>
                <span>Next.js</span>
              </span>
              <a className={`${parte(4)} btn cheio`} href={`mailto:${perfil.email}`}>
                Vamos conversar
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="base" />
    </div>
  )
}
