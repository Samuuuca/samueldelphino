import { useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { Carteira } from '../components/Carteira'
import { Cena } from '../components/Cena'
import { Convite } from '../components/Convite'
import { DemoGoBarber } from '../components/DemoGoBarber'
import { Maratona } from '../components/Maratona'
import { FerramentaPdf } from '../components/FerramentaPdf'
import { Frase } from '../components/Frase'
import { Icone } from '../components/Icone'
import { NomeElastico } from '../components/NomeElastico'
import { Notebook } from '../components/Notebook'
import { Oficina } from '../components/Oficina'
import { Tecnologias } from '../components/Tecnologias'
import { disciplinas, experiencias, filtros, formacao, gobarber, perfil, projetos, type Categoria } from '../data/perfil'
import { transicao } from '../movimento'

type Filtro = 'todos' | Categoria

function Projetos() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const galeria = useRef<HTMLDivElement>(null)
  const visiveis = projetos.filter((p) => filtro === 'todos' || p.categoria === filtro)

  // Os cartões deslizam até a nova posição em vez de saltar.
  const filtrar = (novo: Filtro) => {
    if (novo !== filtro) transicao('filtrando', () => flushSync(() => setFiltro(novo)))
  }

  // Avança um cartão; no fim, volta ao começo (e vice-versa).
  const passar = (direcao: 1 | -1) => {
    const el = galeria.current
    const cartao = el?.firstElementChild
    if (!el || !cartao) return
    const fim = el.scrollWidth - el.clientWidth
    const destino = el.scrollLeft + direcao * (cartao.clientWidth + 20)
    const noFim = direcao === 1 && el.scrollLeft >= fim - 4
    const noInicio = direcao === -1 && el.scrollLeft <= 4
    el.scrollTo({ left: noFim ? 0 : noInicio ? fim : destino })
  }

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar projetos">
        {filtros.map((f) => (
          <button key={f.chave} type="button" aria-pressed={filtro === f.chave} onClick={() => filtrar(f.chave)}>
            {f.rotulo}
          </button>
        ))}
      </div>
      <div className="galeria" ref={galeria} role="region" aria-label="Projetos" tabIndex={0}>
        {visiveis.map((p) => (
          <article className="proj" key={p.nome} style={{ '--vt': `proj-${projetos.indexOf(p)}` } as CSSProperties}>
            <Cena nome={p.nome} cores={p.cores} />
            <div className="proj-corpo">
              <span className="etiqueta">{p.etiqueta}</span>
              <h3>{p.nome}</h3>
              <p>{p.descricao}</p>
              <p className="stack">{p.stack.join(', ')}</p>
              <div className="proj-links">
                {p.usar && (
                  <a className="seta" href={p.usar}>
                    Usar aqui
                  </a>
                )}
                {p.codigo ? (
                  <a className="seta" href={p.codigo} target="_blank" rel="noopener">
                    Ver código<span className="sr-only"> de {p.nome} no GitHub</span>
                  </a>
                ) : (
                  <span className="priv">Código não publicado</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="passadores">
        <button type="button" aria-label="Projeto anterior" onClick={() => passar(-1)}>
          <Icone nome="arrow" className="vira" />
        </button>
        <button type="button" aria-label="Próximo projeto" onClick={() => passar(1)}>
          <Icone nome="arrow" />
        </button>
      </div>
    </>
  )
}

export function Inicio() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="hero-texto">
          <p className="cargo">{perfil.cargo}</p>
          <NomeElastico nome={perfil.nome} />
          <p className="chamada">{perfil.chamada}</p>
          <div className="acoes">
            <a className="btn cheio" href="#projetos">
              Ver projetos
            </a>
            <a className="btn" href="#contato">
              Entrar em contato
            </a>
            {perfil.curriculo && (
              <a className="btn" href={perfil.curriculo} download>
                Baixar currículo
              </a>
            )}
          </div>
        </div>
        <Notebook />
      </section>

      <section className="cinza band" id="oficina">
        <div className="wrap">
          <div className="titulo">
            <h2>Mexa à vontade.</h2>
            <p>Um componente, o CSS dele e os controles. A cor que você escolher vale para o site todo.</p>
          </div>
          <Oficina />
        </div>
      </section>

      <section className="gobarber band" id="projetos">
        <div className="wrap">
          <div className="titulo">
            <p className="gb-meta">Em produção. {gobarber.periodo}.</p>
            <h2>GoBarber</h2>
          </div>
          <Frase texto={gobarber.resumo} />
          {gobarber.link && (
            <div className="acoes gb-visita">
              <a className="btn cheio" href={gobarber.link} target="_blank" rel="noopener">
                Visitar o GoBarber
              </a>
            </div>
          )}
          <DemoGoBarber />
          <ul className="recursos">
            {gobarber.recursos.map((r) => (
              <li key={r.titulo}>
                <b>{r.titulo}</b>
                <span>{r.texto}</span>
              </li>
            ))}
          </ul>
          <h3 className="gb-fiz">O que eu fiz</h3>
          <ul className="feitos">
            {gobarber.feitos.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="gb-pe">{gobarber.stack.join(', ')}</p>
        </div>
      </section>

      <section className="cinza band" aria-labelledby="mais-projetos">
        <div className="wrap">
          <h2 id="mais-projetos">Mais projetos</h2>
          <Projetos />
        </div>
      </section>

      <section className="band" id="pdf">
        <div className="wrap">
          <div className="titulo">
            <h2>Leve algo útil daqui.</h2>
            <p>Junte vários PDFs em um ou separe só as páginas que precisa. É de graça e roda no seu navegador.</p>
          </div>
          <FerramentaPdf />
        </div>
      </section>

      <section className="band sem-topo" id="tecnologias">
        <div className="wrap">
          <h2>Tecnologias</h2>
          <p className="intro">Escolha uma para ver em quais projetos ela aparece.</p>
          <Tecnologias />
        </div>
      </section>

      <section className="cinza band" id="sobre">
        <div className="wrap">
          <h2>Sobre mim</h2>
          <div className="sobre">
            {perfil.sobre.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="destaques">
            {perfil.destaques.map((d) => (
              <li key={d.titulo}>
                <Icone nome={d.icone} />
                <b>{d.titulo}</b>
                <span>{d.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="xp band" id="experiencia">
        <div className="wrap">
          <h2>Experiência</h2>
          <ol className="linha-tempo">
            {experiencias.map((e) => (
              <li key={e.titulo} className={e.atual ? 'atual' : ''}>
                <p className="quando">
                  {e.quando}
                  <span>{e.tipo}</span>
                </p>
                <div>
                  <h3>{e.titulo}</h3>
                  <ul>
                    {e.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <h2 className="formacao-titulo">Formação</h2>
          <dl className="formacao">
            {formacao.map((f) => (
              <div key={f.titulo}>
                <dt>{f.titulo}</dt>
                <dd>{f.detalhe}</dd>
              </div>
            ))}
          </dl>
          <h3 className="disciplinas-titulo">Disciplinas em destaque</h3>
          <ul className="disciplinas">
            {disciplinas.map((d) => (
              <li key={d.nome}>
                <div className="anel">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="43" />
                    <circle className="nota" cx="50" cy="50" r="43" pathLength="10" strokeDasharray={`${d.nota} 10`} />
                  </svg>
                  <b>{d.nota.toLocaleString('pt-BR')}</b>
                </div>
                <span>{d.nome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band sem-topo" id="maratona">
        <div className="wrap">
          <Maratona />
        </div>
      </section>

      <section className="cursos band" id="cursos">
        <div className="wrap">
          <div>
            <h2>Sempre estudando.</h2>
            <p className="intro">Toque em um cartão para ver o que aprendi em cada curso.</p>
          </div>
          <Carteira />
        </div>
      </section>

      <section className="contato cinza band" id="contato">
        <div className="wrap">
          <div>
            <h2>Vamos conversar?</h2>
            <p>{perfil.objetivo}</p>
            <ul className="redes">
              <li>
                <a href={perfil.linkedin} target="_blank" rel="noopener">
                  <Icone nome="linkedin" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={perfil.github} target="_blank" rel="noopener">
                  <Icone nome="github" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <Convite />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>
            {perfil.nomeCompleto}, {perfil.cidade}
          </span>
          <a href="#inicio">Voltar ao topo</a>
        </div>
      </footer>
    </main>
  )
}
