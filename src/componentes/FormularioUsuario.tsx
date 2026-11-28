import styled from "@emotion/styled"
import { useState } from "react"
import type { FormEvent } from "react"
import type { DatosUsuario, UsuarioAdmin } from "../types"

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espaciado.medio};
  max-width: 400px;
  padding: ${({ theme }) => theme.espaciado.grande};
  background: ${({ theme }) => theme.color.blanco};
  color: ${({ theme }) => theme.color.negro};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
`

const Campo = styled.input`
  padding: ${({ theme }) => theme.espaciado.poco};
  border: 1px solid ${({ theme }) => theme.color.blanco};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
`

const Selector = styled.select`
  padding: ${({ theme }) => theme.espaciado.poco};
  border: 1px solid ${({ theme }) => theme.color.blanco};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
`

const Acciones = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.espaciado.poco};
  color: ${({ theme }) => theme.color.blanco};
`

const Boton = styled.button`
  padding: ${({ theme }) => theme.espaciado.poco} ${({ theme }) => theme.espaciado.medio};
  border: none;
  border-radius: ${({ theme }) => theme.radio_borde.medio};
  background: ${({ theme }) => theme.color.azul};
  color: ${({ theme }) => theme.color.blanco};
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const BotonCancelar = styled(Boton)`
  background: ${({ theme }) => theme.color.rojo};
`

const MensajeError = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.rojo};
`

interface FormularioUsuarioProps {
  onGuardar: (datos: DatosUsuario) => void
  onCancelar: () => void
  inicial: UsuarioAdmin
  enviando?: boolean
}

function FormularioUsuario({ onGuardar, onCancelar, inicial, enviando }: FormularioUsuarioProps) {
  const [nombre, setNombre] = useState(inicial.nombre)
  const [email, setEmail] = useState(inicial.email)
  const [rol, setRol] = useState(inicial.rol)
  const [error, setError] = useState("")

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (nombre.trim() === "" || email.trim() === "") {
      setError("El nombre y el email son obligatorios")
      return
    }

    setError("")
    onGuardar({
      nombre: nombre.trim(),
      email: email.trim(),
      rol: rol,
    })
  }

  return (
    <Form onSubmit={enviar}>
      <Campo
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre"
        maxLength={100}
      />
      <Campo
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        maxLength={100}
      />
      <Selector value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="usuario">Usuario</option>
        <option value="admin">Administrador</option>
      </Selector>

      {error && <MensajeError>{error}</MensajeError>}

      <Acciones>
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : "Guardar"}
        </Boton>
        <BotonCancelar type="button" onClick={onCancelar}>
          Cancelar
        </BotonCancelar>
      </Acciones>
    </Form>
  )
}

export default FormularioUsuario