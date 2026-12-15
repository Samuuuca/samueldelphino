import { useState } from 'react'
import { perfil } from '../data/perfil'
import { Icone } from './Icone'

const periodos = ['de manhã', 'à tarde', 'à noite']

function proximosDiasUteis(quantos: number) {
  const dias: Date[] = []
  const d = new Date()
  while (dias.length < quantos) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) dias.push(new Date(d))
  }
  return dias
}

const formatar = (d: Date, opcoes: Intl.DateTimeFormatOptions) => d.toLocaleDateString('pt-BR', opcoes)

/** Monta um e-mail com o dia e o período que o visitante escolher. */
export function Convite() {
  const [dias] = useState(() => proximosDiasUteis(5))
  const [dia, setDia] = useState(0)
  const [periodo, setPeriodo] = useState(1)
  const [copiado, setCopiado] = useState('Copiar e-mail')

  const data = `${formatar(dias[dia], { weekday: 'long' })}, ${formatar(dias[dia], { day: '2-digit', month: '2-digit' })}`
  const mensagem = `Olá, Samuel! Podemos conversar na ${data}, ${periodos[periodo]}?`
  const link = `mailto:${perfil.email}?subject=${encodeURIComponent('Vamos conversar?')}&body=${encodeURIComponent(mensagem)}`

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado('E-mail copiado')
      setTimeout(() => setCopiado('Copiar e-mail'), 2500)
    } catch {
      // sem acesso à área de transferência: mostra o endereço para copiar à mão
      setCopiado(perfil.email)
    }
  }

  return (
    <div className="convite">
      <div className="dias" role="group" aria-label="Dia">
        {dias.map((d, i) => (
          <button key={d.getTime()} type="button" aria-pressed={dia === i} onClick={() => setDia(i)}>
            <span>{formatar(d, { weekday: 'short' }).replace('.', '')}</span>
            <b>{d.getDate()}</b>
          </button>
        ))}
      </div>
      <div className="periodos" role="group" aria-label="Período">
        {periodos.map((p, i) => (
          <button key={p} type="button" aria-pressed={periodo === i} onClick={() => setPeriodo(i)}>
            {p}
          </button>
        ))}
      </div>
      <p className="mensagem" aria-live="polite">
        {mensagem}
      </p>
      <div className="acoes">
        <a className="btn cheio" href={link}>
          <Icone nome="mail" />
          Enviar por e-mail
        </a>
        <button className="btn" type="button" onClick={copiar}>
          {copiado}
        </button>
      </div>
    </div>
  )
}
