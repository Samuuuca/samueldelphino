import { useState, type CSSProperties, type PointerEvent } from 'react'
import { semMovimento } from '../movimento'

// As cores de cada acabamento ficam em index.css, em [data-acento=...].
const acabamentos = [
  { chave: 'azul', nome: 'Azul' },
  { chave: 'violeta', nome: 'Violeta' },
  { chave: 'rosa', nome: 'Rosa' },
  { chave: 'laranja', nome: 'Laranja' },
  { chave: 'verde', nome: 'Verde' },
]

const curvas = [
  { nome: 'Suave', css: 'ease-in-out' },
  { nome: 'Mola', css: 'cubic-bezier(.3, 2.2, .5, 1)' },
  { nome: 'Linear', css: 'linear' },
]

const medidas = [
  { chave: 'cantos', rotulo: 'Cantos', max: 56 },
  { chave: 'espaco', rotulo: 'Espaço', max: 48, min: 12 },
  { chave: 'sombra', rotulo: 'Profundidade', max: 60 },
] as const

function pintarSite(chave: string) {
  document.documentElement.dataset.acento = chave
  try {
    localStorage.setItem('acento', chave)
  } catch {
    // sem armazenamento: a cor vale só nesta visita
  }
}

/** Um componente de verdade para o visitante ajustar, com o CSS correspondente ao lado. */
export function Oficina() {
  const [valores, setValores] = useState({ cantos: 28, espaco: 28, sombra: 30 })
  const [curva, setCurva] = useState(1)
  const [jogada, setJogada] = useState(0)
  const [acento, setAcento] = useState(() => document.documentElement.dataset.acento || 'azul')

  const escolherAcento = (chave: string) => {
    setAcento(chave)
    pintarSite(chave)
  }

  // O cartão se inclina na direção do cursor.
  const inclinar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || semMovimento()) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 24}deg`)
    e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -24}deg`)
  }
  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--ry', '0deg')
    e.currentTarget.style.setProperty('--rx', '0deg')
  }

  const { cantos, espaco, sombra } = valores
  const estilo = {
    borderRadius: cantos,
    padding: espaco,
    gap: espaco / 2,
    boxShadow: `0 ${sombra}px ${sombra * 2}px rgb(0 0 0 / .22)`,
    '--curva': curvas[curva].css,
  } as CSSProperties

  return (
    <div className="oficina">
      <div className="bancada" onPointerMove={inclinar} onPointerLeave={soltar}>
        <div className="inclina">
          <div className={jogada ? 'peca joga' : 'peca'} key={jogada} style={estilo}>
            <span className="peca-data">
              <b>16</b>qua
            </span>
            <strong>Corte e barba</strong>
            <span>Quarta, às 09:00</span>
            <span className="peca-botao" style={{ borderRadius: cantos / 2 }}>
              Reservar
            </span>
          </div>
        </div>
      </div>

      <div className="ajustes">
        <fieldset className="acabamentos">
          <legend>Cor do site</legend>
          {acabamentos.map((a) => (
            <button
              key={a.chave}
              type="button"
              data-acento={a.chave}
              aria-label={a.nome}
              aria-pressed={acento === a.chave}
              onClick={() => escolherAcento(a.chave)}
            />
          ))}
          <span>{acabamentos.find((a) => a.chave === acento)?.nome}</span>
        </fieldset>

        {medidas.map((m) => (
          <label key={m.chave} className="medida">
            <span>{m.rotulo}</span>
            <output>{valores[m.chave]}px</output>
            <input
              id={`medida-${m.chave}`}
              type="range"
              min={'min' in m ? m.min : 0}
              max={m.max}
              value={valores[m.chave]}
              onChange={(e) => setValores((v) => ({ ...v, [m.chave]: Number(e.target.value) }))}
            />
          </label>
        ))}

        <div className="segmentos" role="group" aria-label="Movimento">
          {curvas.map((c, i) => (
            <button
              key={c.nome}
              type="button"
              aria-pressed={curva === i}
              onClick={() => {
                setCurva(i)
                setJogada((n) => n + 1)
              }}
            >
              {c.nome}
            </button>
          ))}
        </div>

        <pre className="css-vivo">
          {`.cartao {
  border-radius: ${cantos}px;
  padding: ${espaco}px;
  box-shadow: 0 ${sombra}px ${sombra * 2}px rgb(0 0 0 / .22);
  transition: transform .7s
    ${curvas[curva].css};
}`}
        </pre>
      </div>
    </div>
  )
}
