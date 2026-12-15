import { useEffect, useState } from 'react'
import { agendaExemplo, gobarber } from '../data/perfil'
import { semMovimento, useNaTela } from '../movimento'
import { Icone } from './Icone'

// Etapas da demonstração: 0 horário livre, 1 reservado, 2 aviso, 3 atendido, 4 faturamento, 5 pontos.
// As duas primeiras pertencem ao mesmo passo do fluxo ("o cliente escolhe o horário").
const ULTIMA = 5
const reais = (n: number) => `R$ ${n}`

export function DemoGoBarber() {
  const [ref, naTela] = useNaTela<HTMLDivElement>()
  const [etapa, setEtapa] = useState(0)
  const [tocando, setTocando] = useState(() => !semMovimento())
  const passo = Math.max(0, etapa - 1)
  const { horarios, titulo } = agendaExemplo
  const total = horarios.reduce((soma, h) => soma + h.preco, 0)

  useEffect(() => {
    if (!tocando || !naTela) return
    const id = setTimeout(() => setEtapa((e) => (e === ULTIMA ? 0 : e + 1)), etapa === 0 ? 2400 : 3400)
    return () => clearTimeout(id)
  }, [tocando, naTela, etapa])

  const irPara = (nova: number) => {
    setTocando(false)
    setEtapa(nova)
  }

  const selo = (reserva?: boolean) => {
    if (etapa === 2 && reserva) return 'Novo'
    if (etapa === 3) return 'Atendido'
    if (etapa === 5) return '+1 ponto'
    return 'Confirmado'
  }
  const rodape = [
    '1 horário livre',
    'Agenda completa',
    '1 novo horário',
    `${horarios.length} atendimentos`,
    reais(total),
    `${horarios.length} pontos`,
  ]

  return (
    <div className="demo" ref={ref}>
      <ol className="fluxo">
        {gobarber.fluxo.map((f, i) => (
          <li key={f}>
            <button type="button" aria-pressed={passo === i} onClick={() => irPara(i === 0 ? 0 : i + 1)}>
              {f}
            </button>
          </li>
        ))}
      </ol>

      <div className="palco">
        <div className="app">
          <div className="app-topo">
            <strong>{titulo}</strong>
            <span className="logo-gb">
              Go<b>Barber</b>
            </span>
          </div>
          <ul className="slots">
            {horarios.map((h, i) => {
              const livre = h.reserva && etapa === 0
              return (
                <li key={h.hora} className={livre ? 'slot livre' : h.reserva ? 'slot seu' : 'slot'}>
                  <time>{h.hora}</time>
                  <div>
                    <b>{livre ? 'Horário livre' : h.cliente}</b>
                    {!livre && <small>{h.servico}</small>}
                  </div>
                  {livre ? (
                    <button type="button" onClick={() => irPara(1)}>
                      Reservar
                    </button>
                  ) : (
                    <em key={etapa} className={etapa === 4 ? 'preco' : ''} style={{ animationDelay: `${i * 70}ms` }}>
                      {etapa === 4 ? reais(h.preco) : selo(h.reserva)}
                    </em>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="app-pe">
            <span>{etapa === 4 ? 'Faturamento do dia' : etapa === 5 ? 'Fidelidade' : 'Hoje'}</span>
            <strong key={etapa}>{rodape[etapa]}</strong>
          </div>
        </div>
        <div className={etapa === 2 ? 'aviso on' : 'aviso'} aria-hidden={etapa !== 2}>
          <b>Novo agendamento</b>
          <span>Corte, hoje às 11:00</span>
        </div>
      </div>

      <div className="demo-pe">
        <button type="button" onClick={() => setTocando((t) => !t)}>
          <Icone nome={tocando ? 'pause' : 'play'} />
          {tocando ? 'Pausar' : 'Reproduzir'}
        </button>
        <span>Demonstração com dados e preços de exemplo</span>
      </div>
    </div>
  )
}
