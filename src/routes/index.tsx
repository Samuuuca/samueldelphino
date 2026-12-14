import { createFileRoute } from '@tanstack/react-router'
import { Inicio } from '../pages/Inicio'

export const Route = createFileRoute('/')({
  component: Inicio,
})
