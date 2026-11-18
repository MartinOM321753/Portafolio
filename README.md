# Martín Ortega Montes · Sitio profesional

Portafolio y sitio de servicios de desarrollo Full Stack, páginas web, automatización, soporte y hosting.

Proyecto estático en HTML, CSS y JavaScript. Todos los recursos se incluyen localmente; no hay pasos de instalación ni compilación.

## Subir a GitHub

1. Crea un repositorio en tu cuenta de GitHub.
2. Descomprime el archivo descargado.
3. Sube el **contenido** de esta carpeta al repositorio: `index.html`, todos los archivos `.css` y `.js`, la carpeta `assets/`, `.nojekyll`, `.gitignore` y este README.
4. Confirma los cambios en la rama `main`.

`index.html` debe quedar en la raíz del repositorio, al mismo nivel que este README y la carpeta `assets/`.

## Publicar con GitHub Pages

1. Abre **Settings → Pages** en tu repositorio.
2. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
3. Selecciona la rama **main** y la carpeta **/(root)**.
4. Pulsa **Save** y espera a que GitHub termine la publicación.
5. La dirección del sitio aparecerá en esa misma página.

Las rutas de los recursos son relativas y funcionan también cuando el sitio se publica dentro de una carpeta de repositorio.

[Guía oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Ejecutar en tu equipo

Abre una terminal dentro de esta carpeta y ejecuta:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8000` en tu navegador. Para detener el servidor, pulsa `Ctrl+C` en la terminal.

## Animaciones

Las animaciones están **activadas automáticamente desde la primera carga y en cada recarga**. La clase `motion-enabled` está presente en el HTML inicial y el JavaScript inicia las entradas de secciones, las capas flotantes y las interacciones.

Las preferencias antiguas de sesión y la configuración de movimiento reducido del navegador no desactivan los efectos. El sitio conserva las pausas de rendimiento cuando una animación decorativa queda fuera de pantalla o la pestaña está oculta; se reanuda al volver a verla.

## Estructura

```text
index.html          Contenido y estructura de la página
premium.css         Diseño, colores y tipografía
marketing.css       Servicios y logos de tecnologías
motion.css          Sombras y animaciones
interfaces.css      Demostraciones de sitio y flujo
app.js              Menú, módulos y proyectos
motion.js           Animaciones de aparición y cursor
interfaces.js       Vistas adaptables y flujo de ejemplo
assets/             Logo, tipografías, SVG y logos de tecnologías
.nojekyll           Publicación estática en GitHub Pages
```

## Editar el sitio

- Cambia los textos y enlaces en `index.html`.
- Ajusta los colores en las variables de `premium.css`.
- Modifica las animaciones en `motion.css` y `motion.js`.
- El contacto de WhatsApp es `https://wa.link/7tbobz` y el correo es `martinortegamontes@gmail.com`.
- El sitio de la Cohorte es `https://hwcs.cipps.unam.mx/`.

El proyecto principal es la plataforma de la Cohorte de Trabajadores de la Salud. Los demás proyectos y la formación proceden del CV y de la información proporcionada por Martín.

Las interfaces de los servicios son demostraciones construidas con HTML y CSS. El flujo utiliza datos de ejemplo y se ejecuta localmente; no envía formularios ni correos.

## Créditos

Tipografía Manrope bajo SIL Open Font License. Licencia en `assets/OFL.txt`.

## Créditos de los logos


- [Devicon](https://github.com/devicons/devicon): HTML, CSS, JavaScript, Java, Spring, MySQL, PHP, Python, WordPress y React. Licencia MIT incluida en `assets/icons/DEVICON-LICENSE.txt`.
- [Simple Icons](https://github.com/simple-icons/simple-icons): n8n y WhatsApp. Licencia incluida en `assets/icons/SIMPLE-ICONS-LICENSE.txt`.
- [Divi / Elegant Themes](https://www.elegantthemes.com/gallery/divi/): símbolo servido por Elegant Themes en [su recurso de marca](https://www.elegantthemes.com/images/favicon/favicon-divi-192.png).

Los nombres y logos pertenecen a sus titulares y se usan para identificar tecnologías con las que trabaja el desarrollador.
