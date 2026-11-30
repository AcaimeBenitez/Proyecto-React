import styled from "@emotion/styled"
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import FormularioUsuario from "../componentes/FormularioUsuario"
import { useGet } from "../hooks/useGet"
import { api } from "../services/api"
import type { DatosUsuario, UsuarioAdmin } from "../types"

const Pagina = styled.div`
  padding: ${({ theme }) => theme.espaciado.grande};
  color: ${({ theme }) => theme.color.blanco};
`

const MensajeError = styled.p`
  color: ${({ theme }) => theme.color.rojo};
`
const MensajeCargando = styled.p`
  color: ${({ theme }) => theme.color.blanco};
` 

function EditarUsuario() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { datos, cargando, error } = useGet<UsuarioAdmin>("/users/" + id)
  const [errorGuardar, setErrorGuardar] = useState("")
  const [enviando, setEnviando] = useState(false)

  async function guardar(nuevos: DatosUsuario) {
    setEnviando(true)
    setErrorGuardar("")
    try {
      await api("/users/" + id, {
        method: "PUT",
        body: JSON.stringify(nuevos),
      })
      navigate("/usuarios")
    } catch (e) {
      setErrorGuardar(e instanceof Error ? e.message : "No se pudieron guardar los cambios")
      setEnviando(false)
    }
  }

  if (cargando) return <MensajeCargando>Cargando usuario...</MensajeCargando>
  if (error) return <Pagina><MensajeError>{error}</MensajeError></Pagina>
  if (!datos) return <MensajeCargando>El usuario no existe</MensajeCargando>

  return (
    <Pagina>
      <h1>Editar usuario</h1>
      {errorGuardar && <MensajeError>{errorGuardar}</MensajeError>}
      <FormularioUsuario
        inicial={datos}
        onGuardar={guardar}
        onCancelar={() => navigate("/usuarios")}
        enviando={enviando}
      />
    </Pagina>
  )
}

export default EditarUsuario