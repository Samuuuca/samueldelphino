import { useEffect, useState } from 'react'
import { AgendaIlustracao } from '../components/AgendaIlustracao'
import { Icone } from '../components/Icone'
import {
  experiencias,
  filtros,
  formacao,
  gobarber,
  perfil,
  projetos,
  tecnologias,
  type Categoria,
} from '../data/perfil'

const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function Chips({ itens }: { itens: string[] }) {
  return (
    <ul className="chips">
      {itens.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function PalavraGiratoria() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (semMovimento()) return
    const id = setInterval(() => setI((n) => (n + 1) % perfil.palavras.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="rot swap" key={i}>
      {perfil.palavras[i]}
    </span>
  )
}

function useRevelar() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || semMovimento()) return
    const raiz = document.documentElement
    raiz.classList.add('js')
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      raiz.classList.remove('js')
    }
  }, [])
}

function BotaoTopo() {
  const [mostrar, setMostrar] = useState(false)
  useEffect(() => {
    const aoRolar = () => setMostrar(scrollY > 600)
    addEventListener('scroll', aoRolar, { passive: true })
    return () => removeEventListener('scroll', aoRolar)
  }, [])
  return (
    <button
      className={mostrar ? 'top-btn show' : 'top-btn'}
      type="button"
      aria-label="Voltar ao topo"
      onClick={() => scrollTo({ top: 0, behavior: semMovimento() ? 'auto' : 'smooth' })}
    >
      <Icone nome="up" />
    </button>
  )
}

function BotaoCopiar() {
  const [texto, setTexto] = useState('Copiar')
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setTexto('Copiado')
    } catch {
      setTexto('Copie ao lado')
    }
    setTimeout(() => setTexto('Copiar'), 2000)
  }
  return (
    <button className="copy" type="button" onClick={copiar}>
      {texto}
    </button>
  )
}

export function Inicio() {
  const [filtro, setFiltro] = useState<'todos' | Categoria>('todos')
  useRevelar()

  return (
    <main>
      <section className="hero band" id="inicio">
        <div className="orb a" />
        <div className="orb b" />
        <div className="dots" />
        <div className="wrap">
          <div>
            <span className="tag">
              <b />
              Disponível para novas oportunidades
            </span>
            <h1>{perfil.nome}</h1>
            <p className="role">
              {perfil.cargo}
              <br />
              <span aria-hidden="true">
                com <PalavraGiratoria />
              </span>
            </p>
            <p className="lead">{perfil.chamada}</p>
            <div className="cta">
              <a className="btn main" href="#projetos">
                Ver projetos
                <Icone nome="arrow" />
              </a>
              <a className="btn ghost" href="#contato">
                Entrar em contato
              </a>
              {perfil.curriculo && (
                <a className="btn ghost" href={perfil.curriculo} download>
                  <Icone nome="download" />
                  Baixar currículo
                </a>
              )}
            </div>
            <div className="social">
              <a href={perfil.github} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
                <Icone nome="github" />
              </a>
              <a href={perfil.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
                <Icone nome="linkedin" />
              </a>
              <a href={`mailto:${perfil.email}`} aria-label="E-mail" title="E-mail">
                <Icone nome="mail" />
              </a>
              <span>{perfil.cidade}</span>
            </div>
          </div>
          <AgendaIlustracao />
        </div>
        <div className="wrap">
          <div className="stats">
            {perfil.estatisticas.map((s) => (
              <div key={s.texto}>
                <b>{s.valor}</b>
                <span>{s.texto}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about band" id="sobre">
        <div className="wrap">
          <div className="rv">
            <h2>Sobre mim</h2>
            {perfil.sobre.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="facts rv">
            {perfil.destaques.map((d) => (
              <div className="fact" key={d.titulo}>
                <span className="ico">
                  <Icone nome={d.icone} />
                </span>
                <div>
                  <b>{d.titulo}</b>
                  <span>{d.texto}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="skills band" id="tecnologias">
        <div className="wrap">
          <div className="head rv">
            <h2>Tecnologias</h2>
            <p>O que uso no dia a dia para construir interfaces e integrar com o back-end.</p>
          </div>
          <div className="groups">
            {tecnologias.map((g) => (
              <div className="group rv" key={g.grupo}>
                <span className="ico">
                  <Icone nome={g.icone} />
                </span>
                <h3>{g.grupo}</h3>
                <p>{g.descricao}</p>
                <Chips itens={g.itens} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="projetos">
        <div className="wrap">
          <div className="head rv">
            <h2>Projetos</h2>
            <p>Do sistema em produção aos projetos da faculdade e de automação pessoal.</p>
          </div>
          <article className="feature rv">
            <div>
              <span className="live">
                <b />
                Em produção
              </span>
              <h3>GoBarber</h3>
              <p className="meta">Sistema de agendamento para barbearias · {gobarber.periodo}</p>
              <ul className="done">
                {gobarber.feitos.map((f) => (
                  <li key={f}>
                    <Icone nome="check" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flowlabel">Como o sistema funciona</p>
              <ol className="flow">
                {gobarber.fluxo.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
              <Chips itens={gobarber.stack} />
              {gobarber.link && (
                <a className="btn main feature-link" href={gobarber.link} target="_blank" rel="noopener">
                  Ver o GoBarber
                </a>
              )}
            </div>
          </article>

          <div className="filters rv" role="group" aria-label="Filtrar projetos">
            {filtros.map((f) => (
              <button key={f.chave} type="button" aria-pressed={filtro === f.chave} onClick={() => setFiltro(f.chave)}>
                {f.rotulo}
              </button>
            ))}
          </div>
          <div className="grid">
            {projetos.map((p) => (
              <article
                className="proj rv in"
                key={p.nome}
                hidden={filtro !== 'todos' && p.categoria !== filtro}
              >
                <div className="cover" style={{ background: `linear-gradient(135deg, ${p.cores[0]}, ${p.cores[1]})` }}>
                  <b>{p.nome.slice(0, 2)}</b>
                  <span>{p.etiqueta}</span>
                </div>
                <div className="body">
                  <h3>{p.nome}</h3>
                  <p>{p.descricao}</p>
                  <Chips itens={p.stack} />
                  {p.codigo ? (
                    <a className="code" href={p.codigo} target="_blank" rel="noopener">
                      <Icone nome="code" />
                      Ver código no GitHub
                    </a>
                  ) : (
                    <span className="priv">Código não publicado</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="xp band" id="experiencia">
        <div className="wrap cols">
          <div className="rv">
            <h2>Experiência</h2>
            <ol className="tl">
              {experiencias.map((e) => (
                <li key={e.titulo} className={e.atual ? 'now' : ''}>
                  <span className="when">{e.quando}</span>
                  <span className="kind">{e.tipo}</span>
                  <h3>{e.titulo}</h3>
                  <ul>
                    {e.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div className="rv">
            <h2>Formação</h2>
            <div className="edu">
              {formacao.map((f) => (
                <div key={f.titulo}>
                  <b>{f.titulo}</b>
                  <span>{f.detalhe}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact band" id="contato">
        <div className="orb a" />
        <div className="dots" />
        <div className="wrap">
          <div className="rv">
            <h2>Vamos conversar?</h2>
            <p>{perfil.objetivo}</p>
          </div>
          <div className="links rv">
            <div className="row">
              <a href={`mailto:${perfil.email}`}>
                <Icone nome="mail" />
                <span>
                  <small>E-mail</small>
                  <b>{perfil.email}</b>
                </span>
              </a>
              <BotaoCopiar />
            </div>
            <a href={perfil.linkedin} target="_blank" rel="noopener">
              <Icone nome="linkedin" />
              <span>
                <small>LinkedIn</small>
                <b>in/samueldelphino</b>
              </span>
            </a>
            <a href={perfil.github} target="_blank" rel="noopener">
              <Icone nome="code" />
              <span>
                <small>GitHub</small>
                <b>github.com/Samuuuca</b>
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>
            {perfil.nomeCompleto} · {perfil.cidade}
          </span>
          <span>Feito com React, Vite e Tailwind CSS</span>
        </div>
      </footer>
      <BotaoTopo />
    </main>
  )
}
