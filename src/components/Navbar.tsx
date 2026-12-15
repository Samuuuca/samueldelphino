import { useEffect, useRef, useState } from 'react'
import { transicao } from '../movimento'
import { Icone } from './Icone'

const secoes = [
  { id: 'oficina', rotulo: 'Oficina' },
  { id: 'projetos', rotulo: 'Projetos' },
  { id: 'pdf', rotulo: 'PDF' },
  { id: 'tecnologias', rotulo: 'Tecnologias' },
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'experiencia', rotulo: 'Experiência' },
  { id: 'contato', rotulo: 'Contato' },
]

function trocarTema(botao: HTMLElement) {
  const raiz = document.documentElement
  const proximo = raiz.dataset.theme === 'dark' ? 'light' : 'dark'
  const aplicar = () => {
    raiz.dataset.theme = proximo
  }
  try {
    localStorage.setItem('tema', proximo)
  } catch {
    // sem armazenamento: o tema vale só nesta visita
  }

  // O novo tema se abre em círculo a partir do botão.
  const r = botao.getBoundingClientRect()
  raiz.style.setProperty('--tx', `${r.left + r.width / 2}px`)
  raiz.style.setProperty('--ty', `${r.top + r.height / 2}px`)
  transicao('trocando-tema', aplicar)
}

export function Navbar() {
  const [ativa, setAtiva] = useState('')
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const barra = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const aoRolar = () => {
      const altura = document.documentElement.scrollHeight - innerHeight
      if (barra.current) barra.current.style.transform = `scaleX(${altura > 0 ? scrollY / altura : 0})`
      let atual = ''
      for (const s of secoes) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) atual = s.id
      }
      setAtiva(atual)
      setRolou(scrollY > 20)
    }
    aoRolar()
    addEventListener('scroll', aoRolar, { passive: true })
    return () => removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    addEventListener('keydown', aoTeclar)
    return () => removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <header className={`${rolou ? 'rolou' : ''} ${aberto ? 'aberto' : ''}`}>
      <div className="wrap">
        <a className="marca" href="#inicio" onClick={() => setAberto(false)}>
          Samuel Delphino
        </a>
        <nav id="menu" aria-label="Seções">
          {secoes.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={ativa === s.id ? 'location' : undefined}
              onClick={() => setAberto(false)}
            >
              {s.rotulo}
            </a>
          ))}
        </nav>
        <button
          className="quad"
          type="button"
          aria-label="Alternar tema claro e escuro"
          onClick={(e) => trocarTema(e.currentTarget)}
        >
          <Icone nome="sun" className="sun" />
          <Icone nome="moon" className="moon" />
        </button>
        <button
          className="quad abre-menu"
          type="button"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto((a) => !a)}
        >
          <Icone nome={aberto ? 'x' : 'menu'} />
        </button>
      </div>
      <div className="prog" ref={barra} />
    </header>
  )
}
