import { useEffect, useRef } from 'react'
import { semMovimento } from '../movimento'

// Largura das letras no eixo wdth da fonte Archivo, que vai de 62 a 125.
const BASE = 92
const AMPLITUDE = 125

/**
 * O nome em letras que esticam perto do cursor e apertam longe dele.
 * A soma das larguras de cada linha fica quase constante, então o nome não muda de tamanho.
 */
export function NomeElastico({ nome }: { nome: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const h1 = ref.current
    const area = h1?.parentElement
    if (!h1 || !area || semMovimento()) return

    const palavras = [...h1.querySelectorAll<HTMLElement>('.palavra')].map((el) => ({
      el,
      letras: ([...el.children] as HTMLElement[]).map((letra) => ({ letra, largura: BASE })),
    }))
    // Foco em pixels da janela. Sem y, todas as linhas reagem por igual.
    const foco: { x: number; y?: number; forca: number } = { x: 0, forca: 1 }
    let quadro = 0
    let inicio = 0
    let abertura = true

    const passo = (agora: number) => {
      const corpo = parseFloat(getComputedStyle(h1).fontSize)
      if (abertura) {
        // Ao carregar, uma onda atravessa o nome uma vez.
        inicio ||= agora
        const t = (agora - inicio) / 1800
        const r = h1.getBoundingClientRect()
        foco.x = r.left + r.width * (-0.2 + t * 1.4)
        if (t >= 1) {
          abertura = false
          foco.forca = 0
        }
      }

      // Mede tudo antes de alterar, e agrupa as palavras que estão na mesma linha.
      const linhas = new Map<number, { item: { letra: HTMLElement; largura: number }; g: number }[]>()
      for (const p of palavras) {
        const r = p.el.getBoundingClientRect()
        const dy = foco.y === undefined ? 0 : Math.abs(foco.y - (r.top + r.height / 2)) / corpo
        const perto = Math.max(0, 1 - Math.max(0, dy - 0.5) * 0.6) * foco.forca
        const linha = linhas.get(Math.round(r.top)) ?? []
        p.letras.forEach((item, j) => {
          const centro = r.left + ((j + 0.5) / p.letras.length) * r.width
          linha.push({ item, g: Math.exp(-(((foco.x - centro) / (corpo * 1.15)) ** 2)) * perto })
        })
        linhas.set(Math.round(r.top), linha)
      }

      let mexeu = abertura
      for (const linha of linhas.values()) {
        const media = linha.reduce((soma, l) => soma + l.g, 0) / linha.length
        for (const { item, g } of linha) {
          const alvo = Math.min(125, Math.max(62, BASE + AMPLITUDE * (g - media)))
          const falta = alvo - item.largura
          if (Math.abs(falta) < 0.15) continue
          item.largura += falta * 0.16
          item.letra.style.fontStretch = `${item.largura.toFixed(1)}%`
          mexeu = true
        }
      }
      quadro = mexeu ? requestAnimationFrame(passo) : 0
    }
    const acordar = () => {
      quadro ||= requestAnimationFrame(passo)
    }
    const aoMover = (e: PointerEvent) => {
      abertura = false
      foco.x = e.clientX
      foco.y = e.clientY
      foco.forca = 1
      acordar()
    }
    const aoSair = () => {
      abertura = false
      foco.forca = 0
      acordar()
    }
    // Em telas de toque não há cursor: rolar a página faz a onda atravessar o nome.
    const aoRolar = () => {
      if (scrollY > area.clientHeight || matchMedia('(hover: hover)').matches) return
      abertura = false
      foco.x = (scrollY / area.clientHeight) * innerWidth * 1.8
      foco.y = undefined
      foco.forca = scrollY > 4 ? 1 : 0
      acordar()
    }

    acordar()
    area.addEventListener('pointermove', aoMover)
    area.addEventListener('pointerleave', aoSair)
    addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      cancelAnimationFrame(quadro)
      area.removeEventListener('pointermove', aoMover)
      area.removeEventListener('pointerleave', aoSair)
      removeEventListener('scroll', aoRolar)
    }
  }, [])

  return (
    <h1 ref={ref}>
      <span className="sr-only">{nome}</span>
      <span className="letras" aria-hidden="true">
        {nome.split(' ').map((palavra) => (
          <span className="palavra" key={palavra}>
            {[...palavra].map((letra, i) => (
              <span key={i}>{letra}</span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  )
}
