import type { CSSProperties, ReactNode } from 'react'
import { useNaTela } from '../movimento'

// Uma pequena cena animada por projeto, mostrando o que ele faz.
// --e e --c são as cores escura e clara do projeto (perfil.ts). As animações ficam em cenas.css.

const dedos = [
  { x: 122, y: 130, alt: 44, giro: -42 },
  { x: 134, y: 102, alt: 60, giro: -10 },
  { x: 155, y: 96, alt: 70, giro: -2 },
  { x: 176, y: 100, alt: 62, giro: 6 },
  { x: 194, y: 110, alt: 46, giro: 16 },
]

const jogadores = [
  [70, 60],
  [70, 142],
  [128, 100],
  [186, 52],
  [196, 146],
  [250, 100],
]

const cenas: Record<string, ReactNode> = {
  SITRAS: (
    <>
      <path className="escuro" d="M0 0h96v58H0zM124 0h92v44h-92zM0 150h70v50H0zM236 120h84v80h-84z" />
      <path className="via" d="M30 112C90 112 92 78 150 78S206 154 262 82" />
      <path className="faixa" d="M30 112C90 112 92 78 150 78S206 154 262 82" />
      <g transform="translate(34 88)">
        <path className="branco" d="M-19 0 0-18 19 0v22h-38z" />
        <path className="sombra" d="M-5 6H5v16H-5z" />
      </g>
      <g transform="translate(274 58)">
        <rect className="branco" x="-24" y="-26" width="48" height="50" rx="4" />
        <path className="alerta" d="M-5-16H5v10h10V4H5v10H-5V4h-10V-6h10z" />
      </g>
      <g className="van">
        <rect className="branco" x="-21" y="-14" width="42" height="24" rx="5" />
        <path className="sombra" d="M8-10h7q4 0 4 9H8zM-15-10H3v8h-18z" />
        <circle className="preto" cx="-11" cy="11" r="5" />
        <circle className="preto" cx="12" cy="11" r="5" />
      </g>
    </>
  ),
  Facilibras: (
    <>
      <circle className="escuro" cx="160" cy="112" r="84" />
      {dedos.map((d, i) => (
        <g key={d.x} transform={`translate(${d.x} ${d.y}) rotate(${d.giro})`}>
          <path className="pele-linha dedo" style={{ animationDelay: `${i * -0.12}s` }} d={`M0 8V-${d.alt}`} />
        </g>
      ))}
      <path className="pele" d="M122 104q38-14 82 4l-10 52q-4 12-10 16v30h-46v-30q-14-10-20-42z" />
      <path className="osso" d="M160 176 122 130 134 102 155 96 176 100 194 110z" />
      {dedos.map((d, i) => (
        <g key={d.x} transform={`translate(${d.x} ${d.y}) rotate(${d.giro})`}>
          <g className="dedo" style={{ animationDelay: `${i * -0.12}s` }}>
            <path className="osso" d={`M0 0V-${d.alt}`} />
            <circle className="ponto" r="4" />
            <circle className="ponto" r="4" cy={-d.alt / 2} />
            <circle className="ponto" r="4" cy={-d.alt} />
          </g>
        </g>
      ))}
      <circle className="ponto" r="5" cx="160" cy="176" />
    </>
  ),
  'Door Detect': (
    <>
      <path className="escuro" d="M0 168h320v32H0z" />
      <path className="claro" d="M110 24h84v144h-84z" />
      <path className="sombra" d="M118 32h68v136h-68z" />
      <g className="pessoa">
        <circle className="branco" cx="0" cy="72" r="13" />
        <path className="branco" d="M-17 168v-54q0-24 17-24t17 24v54H4v-36h-8v36z" />
        <path className="mira" d="M-30 68V50h18M12 50h18v18M30 156v18H12M-12 174h-18v-18" />
      </g>
      <g transform="translate(262 136)">
        <path className="claro" d="M-20 0v32q20 9 40 0V0z" />
        <ellipse className="branco" rx="20" ry="7" />
        <path className="onda" d="M-18-18q18-14 36 0" />
        <path className="onda o2" d="M-28-31q28-21 56 0" />
        <path className="onda o3" d="M-38-44q38-28 76 0" />
      </g>
    </>
  ),
  'World Cup API': (
    <>
      <path className="grama" d="M64 0h64v200H64zM192 0h64v200h-64z" />
      <g className="risco">
        <path d="M24 20h272v160H24zM160 20v160M24 62h44v76H24M296 62h-44v76h44" />
        <circle cx="160" cy="100" r="30" />
      </g>
      <path className="passe" d="M70 60 128 100 70 142 196 146 250 100 186 52z" />
      {jogadores.map(([x, y]) => (
        <circle className="claro" key={`${x}-${y}`} cx={x} cy={y} r="11" />
      ))}
      <g className="bola">
        <circle className="branco" r="8" />
        <path className="preto" d="m0-4 4 3-2 5h-4l-2-5z" />
      </g>
    </>
  ),
  SmartStock: (
    <>
      <path className="escuro" d="M168 0h152v200H168z" />
      <path className="claro" d="M176 88h136v7H176zM176 170h136v7H176z" />
      <g className="lata">
        <rect className="branco" x="186" y="48" width="30" height="40" rx="4" />
        <path className="alerta" d="M186 60h30v15h-30z" />
      </g>
      <g className="lata l2">
        <path className="amarelo" d="M234 88V56l6-8v-8h12v8l6 8v32z" />
        <path className="branco" d="M234 64h24v13h-24z" />
      </g>
      <g className="lata l3">
        <rect className="branco" x="272" y="38" width="30" height="50" rx="2" />
        <circle className="amarelo" cx="287" cy="63" r="9" />
      </g>
      <g className="lata l4">
        <rect className="amarelo" x="186" y="126" width="42" height="44" rx="3" />
        <path className="branco" d="M194 138h26v14h-26z" />
      </g>
      <g className="lata l5">
        <path className="branco" d="M248 170v-30q0-8 8-8h28q8 0 8 8v30z" />
        <path className="alerta" d="M252 122h36v10h-36zM248 146h44v12h-44z" />
      </g>
      <path className="branco" d="M40 22h88v150l-11-9-11 9-11-9-11 9-11-9-11 9-11-9-11 9z" />
      <path
        className="texto"
        d="M54 42h40M54 62h30M106 62h10M54 80h36M106 80h10M54 98h26M106 98h10M54 116h34M106 116h10M54 138h62"
      />
      <path className="leitor" d="M28 30h112" />
    </>
  ),
  'Soluções em PDF': (
    <>
      <circle className="escuro" cx="160" cy="100" r="88" />
      {['f1', 'f2', 'f3'].map((f) => (
        <g className={`folha ${f}`} key={f}>
          <path className="sombra" d="M-32-42h52l18 18v72h-70z" />
          <path className="branco" d="M-36-46h50l20 20v70h-70z" />
          <path className="claro" d="M14-46v20h20z" />
          <path className="texto" d="M-24-16h44M-24-2h44M-24 12h30" />
          <path className="alerta" d="M-36 24h38v14h-38z" />
        </g>
      ))}
    </>
  ),
}

export function Cena({ nome, cores }: { nome: string; cores: [string, string] }) {
  const [ref, naTela] = useNaTela<HTMLDivElement>(0.2)
  const desenho = cenas[nome]
  return (
    <div
      ref={ref}
      className={naTela ? 'cena ativa' : 'cena'}
      style={{ '--e': cores[0], '--c': cores[1] } as CSSProperties}
      aria-hidden="true"
    >
      {/* Projeto novo sem cena própria: usa o nome como capa. */}
      {desenho ? (
        <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
          {desenho}
        </svg>
      ) : (
        <b>{nome}</b>
      )}
    </div>
  )
}
