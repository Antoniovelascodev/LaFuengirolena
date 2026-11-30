# La Fuengiroleña · Web

Web estática (HTML + CSS + JS, sin dependencias ni build) de la Panadería y Pastelería La Fuengiroleña, Las Lagunas de Mijas.

## Ver en local
Abre `index.html` en el navegador, o:
```bash
python3 -m http.server 8000   # y visita http://localhost:8000
```

## Personalizar
- **Fotos**: copia tus imágenes a `images/` como `foto1.jpg` … `foto6.jpg`. Se muestran solas en la galería.
- **Facebook**: en `index.html`, busca el bloque comentado en la sección de contacto y pon la URL real.
- **TikTok**: ahora apunta a `@diniet.batista.al`; cámbialo si la tienda tiene cuenta propia.
- **Horario/teléfono**: `index.html` (tabla) y `js/main.js` (`schedule`).

## Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `lafuengirolena`).
2. Sube el proyecto:
   ```bash
   git add . && git commit -m "Web inicial" 
   git remote add origin https://github.com/TU_USUARIO/lafuengirolena.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
4. La web quedará en `https://TU_USUARIO.github.io/lafuengirolena/`.
