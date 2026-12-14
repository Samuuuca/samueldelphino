import { agendaExemplo } from '../data/perfil'

export function AgendaIlustracao() {
  const livres = agendaExemplo.horarios.filter((h) => h.status === 'Livre').length

  return (
    <div>
      <div className="app" role="img" aria-label="Ilustração da tela de agenda do GoBarber">
        <div className="bar">
          <i />
          <i />
          <i />
          <b>GoBarber · Agenda</b>
        </div>
        <div className="top">
          <h4>Quarta, 16</h4>
          <span>
            {agendaExemplo.horarios.length} horários · {livres} livre
          </span>
        </div>
        <div className="days">
          {agendaExemplo.dias.map((d) => (
            <b key={d} className={d === agendaExemplo.diaAtivo ? 'on' : ''}>
              {d}
            </b>
          ))}
        </div>
        <div className="slots">
          {agendaExemplo.horarios.map((h) => (
            <div key={h.hora} className={h.status === 'Livre' ? 'slot free' : 'slot'}>
              <time>{h.hora}</time>
              <div>
                {h.cliente}
                {h.servico && <small>{h.servico}</small>}
              </div>
              <em>{h.status}</em>
            </div>
          ))}
        </div>
      </div>
      <p className="caption">Ilustração da agenda do GoBarber, com dados de exemplo</p>
    </div>
  )
}
