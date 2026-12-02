# Videojuegos API

## Título y Breve Descripción
- Front hecho con react para la API realizada en la Clase de Despliegue web entorno desarrollo. La Página se llama Videojuegos API y mostrará en el front los videojuegos, reseñas y usuarios que hay en la API.

## Tecnologías
- React y TypeScript para construir la interfaz, Vite para arrancar el proyecto, React Router para las páginas y Emotion para los estilos.

## Requisitos
- Node instalado y la API arrancada en el puerto 3000.

## Manera de Usarlo
- Descargamos las dependencias necesarias con npm install y lo iniciamos con npm run dev estando en la carpeta del proyecto.

## Cosas a poder hacer
- Iniciar sesión para poder usar la página en modo admin.
- Podemos ver los videojuegos existentes, como a su vez añadir nuevos, editarlos o eliminarlos. Tambien tenemos un hook que nos permite buscar juegos por su nombre.
- Podemos ver las reseñas hechas por los usuarios y eliminar alguna si incumple las normativas de la página, el administrador no deberia poder crear o modificar las existentes por si mismo.
- Podemos ver los usuarios registrados en nuestra página, editar alguno si hay algún problema o eliminarlo por si se da de baja en la página web. el administrador no deberia poder crear nuevos usuarios por si mismo.

## Página de Inicio
- La página de inicio es una sala de control donde se encuentra el total de videojuegos, usuarios y reseñas.

## Usuario Admin
- Usuario:admin@example.com
- Contraseña:DawSeguro2026A

## No exigir admin
- Al ser solo un trabajo vista administrador, quite las comprobaciones de admin para poder editar, eliminar y crear los modelos dado que la vista de usuarios no se realizo y si estuviera si tendria que delimitar lo que ven.