# Nombre de la app · prototipo

Prototipo web de una plataforma para psicólogos: una página de inicio que explica el sistema y, detrás, el sistema al que se entra con cuenta.

> "Nombre de la app" es un marcador: el nombre del producto todavía no está definido.

## Qué tiene

- **Página de inicio** (`#inicio`): qué es, cómo funciona, para psicólogos, para pacientes y marca propia.
- **Entrar y crear cuenta** (`#login`): el psicólogo crea su espacio con nombre, profesión, logo y color, y recibe un código. El paciente se registra con ese código y queda vinculado solo a ese psicólogo.
- **Panel del psicólogo**: pacientes, ficha por terapia (Activación Conductual, Defusión Cognitiva, Exposición), notas, pruebas psicométricas (DASS-21, AAQ-II, SOGS Colombia), documentos con firma y perfil con marca.
- **Portal del paciente**: tareas asignadas, pruebas habilitadas por fecha y documentos para firmar. Lo enviado queda bloqueado.

## Diseño

- Página de inicio blanca y limpia, con secciones en degradado azul.
- Sistema en tres capas: riel de íconos a la izquierda, panel lateral azul marino con las secciones (en la ficha, las terapias con sus tareas) y el contenido claro con tarjetas redondeadas.
- En celular, el menú es una barra inferior flotante con un botón central para registrar pacientes.
- Las fotos de la página de inicio están pendientes.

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
