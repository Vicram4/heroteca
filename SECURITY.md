# Seguridad

## Avisar de un fallo

Si encuentras un fallo de seguridad en [heroteca.vercel.app](https://heroteca.vercel.app) o en este repositorio, avisa en
privado desde **Security → Report a vulnerability** en GitHub. No abras un _issue_ público con los detalles.

Cuenta qué página o archivo es, cómo se reproduce y qué se podría hacer con él. Es un proyecto personal sin ánimo de lucro:
no hay recompensas, pero sí respuesta y agradecimiento.

## Qué entra

- La web publicada: inyección de código, contenido de terceros que se cuela, cabeceras.
- Las tareas de GitHub Actions y los scripts que descargan datos.

No entran los servicios de otros (Vercel, GitHub, TMDB, YouTube, Apple Music, Cloudflare) ni las pruebas de carga o de
denegación de servicio.

## Cómo está hecha

Heroteca es una web estática: no tiene servidor propio, base de datos, cuentas ni formularios que envíen datos. Lo que
marca cada visitante se guarda solo en su navegador. Las medidas están explicadas en
[docs/MANUAL.md](docs/MANUAL.md), apartado «Seguridad».

---

**English:** please report vulnerabilities privately through **Security → Report a vulnerability** on this repository, not
in a public issue. This is a personal, non-commercial project, so there is no bounty.
