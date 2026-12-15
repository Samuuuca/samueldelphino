import { useEffect, useRef, useState, type DragEvent, type PointerEvent } from 'react'
import { semMovimento } from '../movimento'
import { abrir, escreverPaginas, lerPaginas, montar, tamanho, todas, type Arquivo, type Resultado } from '../pdf'
import { Icone } from './Icone'

type Modo = 'juntar' | 'separar'

const paginasTexto = (n: number) => (n === 1 ? '1 página' : `${n} páginas`)
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function FerramentaPdf() {
  const [modo, setModo] = useState<Modo>('juntar')
  const [arquivos, setArquivos] = useState<Arquivo[]>([])
  const [unico, setUnico] = useState<Arquivo | null>(null)
  const [texto, setTexto] = useState('')
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [sobre, setSobre] = useState(false)
  const [arrastado, setArrastado] = useState<number | null>(null)
  const mesa = useRef<HTMLUListElement>(null)

  const escolhidas = unico ? lerPaginas(texto, unico.paginas) : []
  const vazio = modo === 'juntar' ? arquivos.length === 0 : !unico

  // Libera a memória do PDF gerado quando ele é trocado ou a página fecha.
  useEffect(() => {
    if (!resultado) return
    return () => URL.revokeObjectURL(resultado.url)
  }, [resultado])

  const receber = async (lista: FileList | null) => {
    const novos = [...(lista ?? [])]
    if (!novos.length || ocupado) return
    setErro('')
    setResultado(null)
    setOcupado(true)
    const falhas: string[] = []
    for (const arquivo of modo === 'juntar' ? novos : novos.slice(0, 1)) {
      try {
        const aberto = await abrir(arquivo)
        if (modo === 'juntar') setArquivos((a) => [...a, aberto])
        else {
          setUnico(aberto)
          setTexto('')
        }
      } catch (e) {
        falhas.push((e as Error).message)
      }
    }
    setErro(falhas.join(' '))
    setOcupado(false)
  }

  const gerar = async () => {
    setErro('')
    setOcupado(true)
    try {
      if (modo === 'juntar') {
        const pronto = montar(
          arquivos.map((a) => ({ doc: a.doc, paginas: todas(a.paginas) })),
          'documentos-juntos.pdf',
        )
        // As folhas se empilham no centro da mesa enquanto o arquivo é montado.
        if (mesa.current && !semMovimento()) {
          const m = mesa.current.getBoundingClientRect()
          for (const folha of mesa.current.querySelectorAll<HTMLElement>('.folha-pdf')) {
            const f = folha.getBoundingClientRect()
            folha.style.translate = `${m.left + m.width / 2 - f.left - f.width / 2}px ${m.top + m.height / 2 - f.top - f.height / 2}px`
          }
          await espera(600)
        }
        setResultado(await pronto)
      } else if (unico) {
        const nome = unico.nome.replace(/\.pdf$/i, '')
        const paginas = escreverPaginas(escolhidas).replaceAll(', ', '_')
        setResultado(
          await montar([{ doc: unico.doc, paginas: escolhidas }], `${nome}-paginas-${paginas.slice(0, 40)}.pdf`),
        )
      }
    } catch {
      setErro('Não consegui montar o arquivo. Um dos PDFs pode estar danificado.')
      mesa.current?.querySelectorAll<HTMLElement>('.folha-pdf').forEach((f) => (f.style.translate = ''))
    }
    setOcupado(false)
  }

  const limpar = () => {
    setResultado(null)
    setErro('')
    setTexto('')
    if (modo === 'juntar') setArquivos([])
    else setUnico(null)
  }

  const mover = (de: number, para: number) =>
    setArquivos((a) => {
      if (de === para || para < 0 || para >= a.length) return a
      const novo = [...a]
      novo.splice(para, 0, ...novo.splice(de, 1))
      return novo
    })

  // Com o mouse, a folha troca de lugar com aquela sobre a qual passa. No toque, usam-se as setas.
  const arrastar = (e: PointerEvent<HTMLUListElement>) => {
    if (arrastado === null) return
    const alvo = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('.folha-pdf')
    if (!alvo || !mesa.current?.contains(alvo)) return
    const de = arquivos.findIndex((a) => a.id === arrastado)
    mover(de, Number(alvo.dataset.indice))
  }

  const alternar = (pagina: number) =>
    setTexto(
      escreverPaginas(
        escolhidas.includes(pagina)
          ? escolhidas.filter((p) => p !== pagina)
          : [...escolhidas, pagina].sort((a, b) => a - b),
      ),
    )

  const soltar = (e: DragEvent) => {
    e.preventDefault()
    setSobre(false)
    receber(e.dataTransfer.files)
  }

  const seletor = (rotulo: string, classe: string) => (
    <label className={classe}>
      <input
        className="sr-only"
        type="file"
        accept="application/pdf,.pdf"
        multiple={modo === 'juntar'}
        disabled={ocupado}
        onChange={(e) => {
          receber(e.target.files)
          // Permite escolher o mesmo arquivo outra vez.
          e.target.value = ''
        }}
      />
      {rotulo}
    </label>
  )

  return (
    <div
      className={sobre ? 'pdf sobre' : 'pdf'}
      onDragOver={(e) => {
        e.preventDefault()
        setSobre(true)
      }}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setSobre(false)}
      onDrop={soltar}
    >
      <div className="segmentos" role="group" aria-label="O que fazer">
        {(['juntar', 'separar'] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={modo === m}
            disabled={ocupado}
            onClick={() => {
              setModo(m)
              setErro('')
              setResultado(null)
            }}
          >
            {m === 'juntar' ? 'Juntar' : 'Separar'}
          </button>
        ))}
      </div>

      <div className="pdf-mesa">
        {resultado ? (
          <div className="pdf-pronto">
            <span className="folha-papel" aria-hidden="true">
              <Icone nome="check" />
            </span>
            <p>
              <strong>Pronto.</strong>
              <span>
                {paginasTexto(resultado.paginas)}, {tamanho(resultado.bytes)}
              </span>
            </p>
            <div className="acoes">
              <a className="btn cheio" href={resultado.url} download={resultado.nome}>
                Baixar PDF
              </a>
              <button className="btn" type="button" onClick={limpar}>
                Começar de novo
              </button>
            </div>
          </div>
        ) : vazio ? (
          <div className="pdf-vazio">
            <div className="leque" aria-hidden="true">
              <span className="folha-papel" />
              <span className="folha-papel" />
              <span className="folha-papel" />
            </div>
            <p>{modo === 'juntar' ? 'Solte seus PDFs aqui.' : 'Solte um PDF aqui.'}</p>
            {seletor(modo === 'juntar' ? 'Escolher arquivos' : 'Escolher arquivo', 'btn cheio')}
          </div>
        ) : modo === 'juntar' ? (
          <ul
            className={ocupado ? 'folhas ocupada' : 'folhas'}
            ref={mesa}
            onPointerMove={arrastar}
            onPointerUp={() => setArrastado(null)}
            onPointerLeave={() => setArrastado(null)}
          >
            {arquivos.map((a, i) => (
              <li
                key={a.id}
                data-indice={i}
                className={arrastado === a.id ? 'folha-pdf pega' : 'folha-pdf'}
                onPointerDown={(e) => {
                  if (e.pointerType !== 'mouse' || ocupado || (e.target as Element).closest('button')) return
                  e.preventDefault()
                  setArrastado(a.id)
                }}
              >
                <span className="folha-papel">
                  <b>{i + 1}</b>
                </span>
                <span className="folha-nome" title={a.nome}>
                  {a.nome}
                </span>
                <small>{paginasTexto(a.paginas)}</small>
                <span className="folha-botoes">
                  <button type="button" aria-label={`Mover ${a.nome} para antes`} disabled={ocupado || i === 0} onClick={() => mover(i, i - 1)}>
                    <Icone nome="arrow" className="vira" />
                  </button>
                  <button type="button" aria-label={`Tirar ${a.nome}`} disabled={ocupado} onClick={() => setArquivos((l) => l.filter((x) => x.id !== a.id))}>
                    <Icone nome="x" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Mover ${a.nome} para depois`}
                    disabled={ocupado || i === arquivos.length - 1}
                    onClick={() => mover(i, i + 1)}
                  >
                    <Icone nome="arrow" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          unico && (
            <div className="pdf-separar">
              <p className="folha-nome" title={unico.nome}>
                {unico.nome}
              </p>
              <label className="pdf-campo" htmlFor="pdf-paginas">
                Quais páginas você quer?
                <input
                  id="pdf-paginas"
                  type="text"
                  autoComplete="off"
                  placeholder="Por exemplo: 1-3, 8"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                />
              </label>
              <div className="paginas" role="group" aria-label="Páginas">
                {todas(unico.paginas).map((p) => (
                  <button key={p} type="button" aria-label={`Página ${p}`} aria-pressed={escolhidas.includes(p)} onClick={() => alternar(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )
        )}
      </div>

      {!vazio && !resultado && (
        <div className="acoes pdf-acoes">
          {seletor(modo === 'juntar' ? 'Adicionar mais' : 'Trocar arquivo', 'btn')}
          <button
            className="btn cheio"
            type="button"
            disabled={ocupado || (modo === 'juntar' ? arquivos.length < 2 : escolhidas.length === 0)}
            onClick={gerar}
          >
            {modo === 'juntar'
              ? arquivos.length < 2
                ? 'Adicione mais um PDF'
                : `Juntar ${arquivos.length} PDFs`
              : escolhidas.length
                ? `Separar ${paginasTexto(escolhidas.length)}`
                : 'Escolha as páginas'}
          </button>
        </div>
      )}
      <p className="pdf-aviso" role="status">
        {erro || (ocupado ? 'Só um instante...' : 'Seus arquivos não saem deste aparelho.')}
      </p>
    </div>
  )
}
