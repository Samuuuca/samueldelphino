import { useEffect, useState } from 'react'
import { Icone } from './Icone'

const secoes = [
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'tecnologias', rotulo: 'Tecnologias' },
  { id: 'projetos', rotulo: 'Projetos' },
  { id: 'experiencia', rotulo: 'Experiência' },
  { id: 'contato', rotulo: 'Contato' },
]

function lerTema(): string | null {
  try {
    return localStorage.getItem('tema')
  } catch {
    return null
  }
}

export function Navbar() {
  const [ativa, setAtiva] = useState('')
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    const salvo = lerTema()
    if (salvo) document.documentElement.dataset.theme = salvo
  }, [])

  useEffect(() => {
    const aoRolar = () => {
      const altura = document.documentElement.scrollHeight - innerHeight
      setProgresso(altura > 0 ? scrollY / altura : 0)
      let atual = ''
      for (const s of secoes) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) atual = s.id
      }
      setAtiva(atual)
    }
    aoRolar()
    addEventListener('scroll', aoRolar, { passive: true })
    return () => removeEventListener('scroll', aoRolar)
  }, [])

  const trocarTema = () => {
    const raiz = document.documentElement
    const atual = raiz.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const proximo = atual === 'dark' ? 'light' : 'dark'
    raiz.dataset.theme = proximo
    try {
      localStorage.setItem('tema', proximo)
    } catch {
      // sem armazenamento: o tema vale só nesta visita
    }
  }

  return (
    <header>
      <div className="wrap">
        <a className="me" href="#inicio">
          <i>SD</i>
          <span>Samuel Delphino</span>
        </a>
        <nav aria-label="Seções">
          {secoes.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={ativa === s.id ? 'on' : ''}>
              {s.rotulo}
            </a>
          ))}
        </nav>
        <button className="tbtn" type="button" aria-label="Alternar tema claro e escuro" onClick={trocarTema}>
          <Icone nome="sun" className="sun" />
          <Icone nome="moon" className="moon" />
        </button>
      </div>
      <div className="prog" style={{ transform: `scaleX(${progresso})` }} />
    </header>
  )
}
