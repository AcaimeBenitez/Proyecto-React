import { useNavigate } from "react-router"
import Boton from "../componentes/Boton"
import styled from "@emotion/styled"

const Mensaje = styled.p`
  color: ${({ theme }) => theme.color.blanco};
`
function NotFound() {
  const navigate = useNavigate()

  return (
    <div>
      <Mensaje><h1>Página no encontrada</h1></Mensaje>
      <Mensaje>La dirección que has escrito no existe.</Mensaje>
      <Boton onClick={() => navigate("/")}>Volver al inicio</Boton>
    </div>
  )
}

export default NotFound