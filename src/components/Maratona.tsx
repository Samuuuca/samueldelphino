import { useEffect, useState, type CSSProperties } from 'react'
import { maratona } from '../data/perfil'
import { useNaTela } from '../movimento'

// Posição (em % da área), tamanho em px e cor de cada balão. Os últimos ficam na frente.
const baloes = [
  { x: 30, y: 4, t: 74, cor: '#5aa5ff' },
  { x: 72, y: 0, t: 84, cor: '#ffc52e' },
  { x: 4, y: 24, t: 96, cor: '#ffc52e' },
  { x: 52, y: 16, t: 118, cor: '#f0402f' },
  { x: 78, y: 36, t: 108, cor: '#2f7de0' },
  { x: 24, y: 36, t: 134, cor: '#2f7de0' },
]

function Balao({ x, y, t, cor, i }: (typeof baloes)[number] & { i: number }) {
  const [estourado, setEstourado] = useState(false)

  // Um balão novo sobe no lugar do que estourou.
  useEffect(() => {
    if (!estourado) return
    const id = setTimeout(() => setEstourado(false), 1300)
    return () => clearTimeout(id)
  }, [estourado])

  return (
    <div
      className={estourado ? 'balao estourado' : 'balao'}
      style={{ left: `${x}%`, top: `${y}%`, width: t, '--cor': cor, '--i': i } as CSSProperties}
    >
      <svg key={String(estourado)} viewBox="0 0 100 210">
        <path className="fio" d="M50 124q-14 22 0 42t0 42" />
        <g className="bexiga" onPointerDown={() => setEstourado(true)}>
          <path d="M50 2c29 0 46 22 46 50 0 32-26 58-41 64l5 9H40l5-9C30 110 4 84 4 52 4 24 21 2 50 2z" />
          <path className="brilho" d="M22 46c1-14 9-24 20-27" />
        </g>
        <path className="estalo" d="M50 30V8M72 40l16-16M80 62h22M72 84l16 16M50 94v22M28 84 12 100M20 62H-2M28 40 12 24" />
      </svg>
    </div>
  )
}

export function Maratona() {
  const [ref, naTela] = useNaTela<HTMLDivElement>(0.1)
  return (
    <div className="maratona" ref={ref}>
      <div className="maratona-texto">
        <p className="cargo">{maratona.evento}</p>
        <h2>{maratona.titulo}</h2>
        <p>{maratona.texto}</p>
        <p className="maratona-nota">Na maratona, cada problema resolvido rende um balão. Estes são só para estourar.</p>
      </div>
      <div className={naTela ? 'baloes ativa' : 'baloes'} aria-hidden="true">
        {baloes.map((b, i) => (
          <Balao key={i} {...b} i={i} />
        ))}
      </div>
    </div>
  )
}
