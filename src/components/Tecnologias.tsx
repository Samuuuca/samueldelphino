import { useState } from 'react'
import { gobarber, projetos, stackDestePortfolio, tecnologias } from '../data/perfil'

const usos = [
  { nome: 'GoBarber', stack: gobarber.stack, cor: '#ff6a35' },
  ...projetos.map((p) => ({ nome: p.nome, stack: p.stack, cor: p.cores[1] })),
  { nome: 'Este portfólio', stack: stackDestePortfolio, cor: 'var(--ink)' },
]

export function Tecnologias() {
  const [escolhida, setEscolhida] = useState('React')
  const onde = usos.filter((u) => u.stack.includes(escolhida))

  return (
    <div className="tec">
      <div className="tec-grupos">
        {tecnologias.map((g) => (
          <div key={g.grupo}>
            <h3>{g.grupo}</h3>
            <p>{g.descricao}</p>
            <ul>
              {g.itens.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={escolhida === t}
                    onClick={() => setEscolhida(t)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setEscolhida(t)}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="tec-onde" aria-live="polite">
        <strong key={escolhida}>{escolhida}</strong>
        {onde.length ? (
          <ul>
            {onde.map((u) => (
              <li key={u.nome}>
                <i style={{ background: u.cor }} />
                {u.nome}
              </li>
            ))}
          </ul>
        ) : (
          <p>Faz parte do meu repertório, mas não está na lista dos projetos desta página.</p>
        )}
      </div>
    </div>
  )
}
