// Lógica da ferramenta de PDF. Tudo roda no navegador: nenhum arquivo é enviado a um servidor.
import type { PDFDocument } from 'pdf-lib'

export type Arquivo = { id: number; nome: string; paginas: number; doc: PDFDocument }
export type Resultado = { url: string; nome: string; paginas: number; bytes: number }

// A biblioteca só é baixada quando alguém usa a ferramenta.
const biblioteca = () => import('pdf-lib')

let proximoId = 1

/** Abre um PDF. Em caso de falha, lança um erro com mensagem pronta para mostrar. */
export async function abrir(arquivo: File): Promise<Arquivo> {
  const { PDFDocument } = await biblioteca()
  try {
    const doc = await PDFDocument.load(await arquivo.arrayBuffer())
    return { id: proximoId++, nome: arquivo.name, paginas: doc.getPageCount(), doc }
  } catch (erro) {
    // A pdf-lib perde o tipo do erro ao compilar (instanceof falha), então a checagem é pelo texto.
    if (erro instanceof Error && /encrypted/i.test(erro.message)) {
      throw new Error(`"${arquivo.name}" é protegido por senha. Tire a proteção e tente de novo.`, { cause: erro })
    }
    throw new Error(`Não consegui ler "${arquivo.name}". Confira se é um PDF válido.`, { cause: erro })
  }
}

/** Cria um PDF com as páginas pedidas (a partir de 1) de cada parte, na ordem recebida. */
export async function montar(partes: { doc: PDFDocument; paginas: number[] }[], nome: string): Promise<Resultado> {
  const { PDFDocument } = await biblioteca()
  const novo = await PDFDocument.create()
  for (const parte of partes) {
    const copias = await novo.copyPages(
      parte.doc,
      parte.paginas.map((p) => p - 1),
    )
    copias.forEach((p) => novo.addPage(p))
  }
  const blob = new Blob([(await novo.save()) as BlobPart], { type: 'application/pdf' })
  return { url: URL.createObjectURL(blob), nome, paginas: novo.getPageCount(), bytes: blob.size }
}

export const todas = (total: number) => Array.from({ length: total }, (_, i) => i + 1)

/** "1-3, 8" vira [1, 2, 3, 8]. Ignora o que não for página do documento. */
export function lerPaginas(texto: string, total: number): number[] {
  const paginas = new Set<number>()
  for (const trecho of texto.replace(/\s*[-–]\s*/g, '-').split(/[,;\s]+/)) {
    const m = trecho.match(/^(\d+)(?:-(\d+))?$/)
    if (!m) continue
    const a = Number(m[1])
    const b = Number(m[2] ?? m[1])
    for (let p = Math.max(1, Math.min(a, b)); p <= Math.min(total, Math.max(a, b)); p++) paginas.add(p)
  }
  return [...paginas].sort((x, y) => x - y)
}

/** [1, 2, 3, 8] vira "1-3, 8". Espera as páginas em ordem. */
export function escreverPaginas(paginas: number[]): string {
  const trechos: [number, number][] = []
  for (const p of paginas) {
    const ultimo = trechos.at(-1)
    if (ultimo && p === ultimo[1] + 1) ultimo[1] = p
    else trechos.push([p, p])
  }
  return trechos.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ')
}

export function tamanho(bytes: number): string {
  const kb = bytes / 1024
  return kb < 1024
    ? `${Math.max(1, Math.round(kb))} KB`
    : `${(kb / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`
}
