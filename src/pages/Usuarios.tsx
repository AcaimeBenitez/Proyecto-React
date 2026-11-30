import styled from "@emotion/styled"
import { useState } from "react"
import { useGet } from "../hooks/useGet"
import type { UsuarioAdmin } from "../types"
import { useNavigate } from "react-router"
import { api } from "../services/api"
import Modal from "../componentes/Modal"

const Pagina = styled.div`
  min-height: 900px;
  padding: ${({ theme }) => theme.espaciado.medio};
  background: ${({ theme }) => theme.color.negro};
  color: ${({ theme }) => theme.color.blanco};
`

const Centro = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const Cabezera = styled.div`
  color: ${({ theme }) => theme.color.blanco};
`

const Contenedor = styled.div`
  margin-top: ${({ theme }) => theme.espaciado.medio};
  overflow-x: auto;
  background: ${({ theme }) => theme.color.blanco};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
`

const Tabla = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: ${({ theme }) => theme.color.negro};

  th {
    padding: ${({ theme }) => theme.espaciado.poco} ${({ theme }) => theme.espaciado.medio};
    text-align: left;
    color: ${({ theme }) => theme.color.blanco};
    font-weight: normal;
    background-color: ${({ theme }) => theme.color.azul}
  }

  td {
    padding: ${({ theme }) => theme.espaciado.poco} ${({ theme }) => theme.espaciado.medio};
    border-top: 1px solid ${({ theme }) => theme.color.gris};
  }

  td:first-of-type {
    font-weight: bold;
  }

`

const Acciones = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.espaciado.poco};
`

const BotonEditar = styled.button`
  padding: ${({ theme }) => theme.espaciado.poco};
  border: none;
  border-radius: ${({ theme }) => theme.radio_borde.poco};
  background: ${({ theme }) => theme.color.azul};
  color: ${({ theme }) => theme.color.blanco};
  cursor: pointer;
`

const BotonEliminar = styled.button`
  padding: ${({ theme }) => theme.espaciado.poco};
  border: none;
  border-radius: ${({ theme }) => theme.radio_borde.poco};
  background: ${({ theme }) => theme.color.rojo};
  color: ${({ theme }) => theme.color.blanco};
  cursor: pointer;
`

const BotonCancelar = styled(BotonEliminar)`
  background: ${({ theme }) => theme.color.azul};
`

const MensajeError = styled.p`
  color: ${({ theme }) => theme.color.rojo};
`

const MensajeCargando = styled.p`
  color: ${({ theme }) => theme.color.blanco};
`

function Usuarios() {
  const { datos, setDatos, cargando, error } = useGet<{ data: UsuarioAdmin[] }>("/users?limit=100")
  const navigate = useNavigate()
  const [errorEliminar, setErrorEliminar] = useState("")
  const [usuarioAEliminar, setUsuarioAEliminar] = useState<UsuarioAdmin | null>(null)

  if (cargando) return <MensajeCargando>Cargando usuarios...</MensajeCargando>
  if (error) return <MensajeCargando>{error}</MensajeCargando>

  const usuarios = datos ? datos.data : []

  async function eliminar() {
    if (!usuarioAEliminar) return

    setErrorEliminar("")
    try {
      await api("/users/" + usuarioAEliminar._id, { method: "DELETE" })
      setDatos({ data: usuarios.filter((u) => u._id !== usuarioAEliminar._id) })
    } catch (e) {
      setErrorEliminar(e instanceof Error ? e.message : "No se pudo eliminar el usuario")
    } finally {
      setUsuarioAEliminar(null)
    }
  }

  return (
    <Pagina>
      <Centro>
        <Cabezera>
          <h1>Usuarios</h1>
          <p>Mostrando {usuarios.length} usuarios</p>
        </Cabezera>

        {errorEliminar && <MensajeError>{errorEliminar}</MensajeError>}

        {usuarios.length === 0 && <p>No hay usuarios</p>}

        <Contenedor>
          <Tabla>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u._id}>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>{u.rol}</td>
                  <td>
                    <Acciones>
                      <BotonEditar type="button" onClick={() => navigate("/usuarios/" + u._id + "/editar")}>Editar</BotonEditar>
                      <BotonEliminar type="button" onClick={() => setUsuarioAEliminar(u)}>Eliminar</BotonEliminar>
                    </Acciones>
                  </td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </Contenedor>
      </Centro>

      {usuarioAEliminar && (
        <Modal titulo="Eliminar usuario">
          <p>¿Seguro que quieres eliminar al usuario con nombre "{usuarioAEliminar.nombre}"?</p>
          <Acciones>
            <BotonCancelar type="button" onClick={() => setUsuarioAEliminar(null)}>Cancelar</BotonCancelar>
            <BotonEliminar type="button" onClick={eliminar}>Eliminar</BotonEliminar>
          </Acciones>
        </Modal>
      )}
    </Pagina>
  )
}

export default Usuarios