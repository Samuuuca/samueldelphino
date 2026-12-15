import { useState, type CSSProperties } from 'react'
import { cursos } from '../data/perfil'

const total = cursos.reduce((soma, c) => soma + c.horas, 0)

/** Os cursos como cartões em uma carteira: um toque puxa o cartão e mostra o conteúdo. */
export function Carteira() {
  const [aberto, setAberto] = useState<number | null>(0)

  return (
    <div className="carteira">
      <ul>
        {cursos.map((c, i) => {
          const on = aberto === i
          return (
            <li key={c.nome} className={on ? 'passe-curso on' : 'passe-curso'} style={{ '--cor': c.cor, '--i': i } as CSSProperties}>
              <button type="button" aria-expanded={on} aria-controls={`curso-${i}`} onClick={() => setAberto(on ? null : i)}>
                <span>{c.nome}</span>
                <b>{c.horas} h</b>
              </button>
              <div className="curso-dentro" id={`curso-${i}`} inert={!on}>
                <div>
                  <p>{c.conteudo}</p>
                  <p className="curso-pe">
                    <span>{c.instituicao}</span>
                    <span>{c.quando}</span>
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="bolso">
        <strong>{total} horas</strong>
        <span>em {cursos.length} cursos</span>
      </p>
    </div>
  )
}
