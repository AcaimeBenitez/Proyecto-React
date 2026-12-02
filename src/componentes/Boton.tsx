import styled from "@emotion/styled"

const Boton = styled.button`
  padding: ${({ theme }) => theme.espaciado.poco} ${({ theme }) => theme.espaciado.medio};
  border: none;
  border-radius: ${({ theme }) => theme.radio_borde.poco};
  background: ${({ theme }) => theme.color.azul};
  color: ${({ theme }) => theme.color.blanco};
  cursor: pointer;
`

export const BotonEliminar = styled(Boton)`
  background: ${({ theme }) => theme.color.rojo};
`

export const BotonCancelar = styled(Boton)`
  background: ${({ theme }) => theme.color.gris};
`

export const BotonAnadir = styled(Boton)`
  background: ${({ theme }) => theme.color.verde};
`

export default Boton