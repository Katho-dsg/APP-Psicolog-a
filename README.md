# Nombre de la app · prototipo

Prototipo web de una plataforma para psicólogos: una página de inicio que explica el sistema y, detrás, el sistema al que se entra con cuenta.

> "Nombre de la app" es un marcador: el nombre del producto todavía no está definido.

## Qué tiene

- **Página de inicio** (`#inicio`): qué es, cómo funciona, para psicólogos, para pacientes y marca propia.
- **Entrar y crear cuenta** (`#login`): el psicólogo crea su espacio con nombre, profesión, logo y color, y recibe un código. El paciente se registra con ese código y queda vinculado solo a ese psicólogo.
- **Panel del psicólogo**: pacientes, ficha por terapia (Activación Conductual, Defusión Cognitiva, Exposición), notas, pruebas psicométricas (DASS-21, AAQ-II, SOGS Colombia), documentos con firma y perfil con marca.
- **Portal del paciente**: tareas asignadas, pruebas habilitadas por fecha y documentos para firmar. Lo enviado queda bloqueado.

## Diseño

- Tipografía: Instrument Sans (Google Fonts) en todo el sitio y el sistema.
- Página de inicio blanca, con un solo azul fuerte (#2c5cc5), una captura grande del sistema arriba y fotos de stock de prueba.
- Sistema en tres capas: riel de íconos a la izquierda, panel lateral azul marino con las secciones (en la ficha, las terapias con sus tareas) y el contenido sobre fondo blanco. Siempre en modo claro, aunque el computador esté en modo oscuro.
- En celular, el menú es una barra inferior flotante con un botón central para registrar pacientes.

## Fotos

Fotos de stock de [Pexels](https://www.pexels.com/license/), de uso libre, mientras llegan las fotos propias. Se cargan desde Pexels por enlace:

- [Sesión de psicoterapia](https://www.pexels.com/photo/man-in-a-psychotherapy-session-with-a-psychologist-7579312/)
- [Terapeuta tomando notas](https://www.pexels.com/photo/therapist-taking-notes-3958422/)
- [Mujer escribiendo en su cuaderno](https://www.pexels.com/photo/woman-journaling-in-a-cozy-chair-at-home-33359322/)

Si una foto no carga, su espacio muestra "Foto pendiente".

## Cuentas de ejemplo

Todas con la contraseña `demo1234`:

| Correo | Rol |
| --- | --- |
| laura.mendez@correo.com | Psicóloga |
| andres.rojas@correo.com | Psicólogo |
| prueba@correo.com | Paciente |

## Importante

- Todos los nombres y datos son inventados.
- Los datos se guardan solo en el navegador (`localStorage`). No hay servidor ni base de datos, así que no sirve para datos reales de pacientes. En "Controles del prototipo" (esquina inferior) puedes reiniciar los datos de ejemplo.
- Para usarlo con pacientes reales hace falta un backend con cuentas seguras, base de datos cifrada y hosting que cumpla la normativa de datos de salud.

## Archivos

- `index.html`: estructura de la página.
- `css/styles.css`: estilos.
- `js/app.js`: vistas, datos de ejemplo y lógica.
- `js/tablas.js`: etiquetas de las tablas en celular.

Se abre directo en el navegador o en GitHub Pages, sin instalar nada.
