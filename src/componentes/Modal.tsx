import styled from "@emotion/styled"
import type { ReactNode } from "react"

const Fondo = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.color.negro}

`

const Caja = styled.div`
  width: 100%;
  max-width: 400px;
  padding: ${({ theme }) => theme.espaciado.grande};
  background: ${({ theme }) => theme.color.blanco};
  color: ${({ theme }) => theme.color.negro};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
  text-align: center;
`

interface ModalProps {
  titulo: string
  children: ReactNode
}

function Modal({ titulo, children }: ModalProps) {
  return (
    <Fondo>
      <Caja>
        <h2>{titulo}</h2>
        {children}
      </Caja>
    </Fondo>
  )
}

export default Modal