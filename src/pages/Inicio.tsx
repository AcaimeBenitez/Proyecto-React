import styled from "@emotion/styled"
import { useGet } from "../hooks/useGet"
import type { Review, UsuarioAdmin, Videojuego } from "../types"

const Pagina = styled.div`
  min-height: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.color.negro};
  color: ${({ theme }) => theme.color.blanco};
`

const Resumen = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.espaciado.medio};
  margin-top: ${({ theme }) => theme.espaciado.grande};
`

const Tarjeta = styled.div`
  padding: ${({ theme }) => theme.espaciado.medio};
  background: ${({ theme }) => theme.color.blanco};
  border-radius: ${({ theme }) => theme.radio_borde.medio};
`

const Numero = styled.p`
  margin: 0;
  font-size: 32px;
  font-weight: bold;
  color: ${({ theme }) => theme.color.azul};
  text-align: center;
`

const Etiqueta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.gris};
  text-align: center;
`

function Inicio() {
  const { datos: videojuegos } = useGet<Videojuego[]>("/videojuegos?limit=100")
  const { datos: resenas } = useGet<Review[]>("/reviews?limit=100")
  const { datos: usuarios } = useGet<{ data: UsuarioAdmin[] }>("/users?limit=100")

  return (
    <Pagina>
      <div>
        <h1>Bienvenido a Videojuegos</h1>
        <Resumen>
          <Tarjeta>
            <Numero>{videojuegos ? videojuegos.length : "..."}</Numero>
            <Etiqueta>Videojuegos</Etiqueta>
          </Tarjeta>
          <Tarjeta>
            <Numero>{resenas ? resenas.length : "..."}</Numero>
            <Etiqueta>Reseñas</Etiqueta>
          </Tarjeta>
          <Tarjeta>
            <Numero>{usuarios ? usuarios.data.length : "..."}</Numero>
            <Etiqueta>Usuarios</Etiqueta>
          </Tarjeta>
        </Resumen>
      </div>
    </Pagina>
  )
}

export default Inicio