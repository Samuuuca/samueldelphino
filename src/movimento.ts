import { useEffect, useRef, useState } from 'react'

export const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Diz se o elemento está na tela, para só animar o que o visitante pode ver. */
export function useNaTela<T extends Element>(limiar = 0.3) {
  const ref = useRef<T>(null)
  const [naTela, setNaTela] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: limiar })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [limiar])
  return [ref, naTela] as const
}

let ultima: ViewTransition | undefined

/**
 * Aplica uma mudança com View Transition, marcando a raiz com `classe` enquanto ela dura.
 * Sem suporte no navegador, ou com movimento reduzido, aplica direto.
 */
export function transicao(classe: string, aplicar: () => void) {
  if (!document.startViewTransition || semMovimento()) return aplicar()
  const raiz = document.documentElement
  raiz.classList.remove('filtrando', 'trocando-tema')
  raiz.classList.add(classe)
  const atual = document.startViewTransition(aplicar)
  ultima = atual
  // Um novo clique interrompe a transição anterior; isso é esperado, não é erro.
  atual.ready.catch(() => {})
  atual.finished.finally(() => {
    if (ultima === atual) raiz.classList.remove(classe)
  })
}
