import { useEffect, useState } from "react"

export function useDebounce(valor: string, retraso: number) {
  const [valorAtrasado, setValorAtrasado] = useState(valor)

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setValorAtrasado(valor)
    }, retraso)

    return () => clearTimeout(temporizador)
  }, [valor, retraso])

  return valorAtrasado
}