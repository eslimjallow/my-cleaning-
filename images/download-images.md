# Guía para Descargar Imágenes Profesionales

## 📥 Descargar Imágenes de Pexels

Este documento te ayuda a descargar las imágenes profesionales que se están usando en el sitio web.

### Imágenes Requeridas:

1. **Imagen 1 (cleaner1.jpg)**: Hombre negro profesional usando máquina de limpieza profesional
   - Tipo: Máquina comercial de limpieza (floor buffer, extractor, floor cleaning machine)
   - NO es una aspiradora doméstica pequeña, sino una máquina profesional más grande
   
2. **Imagen 2 (cleaner2.jpg)**: Mujer negra profesional sosteniendo fregona/mop

### Opción 1: Descarga Manual desde Pexels (Recomendada)

1. **Visita Pexels y busca las imágenes:**

   **Para la primera imagen (Hombre negro con máquina de limpieza profesional):**
   - Busca en: https://www.pexels.com/search/floor%20cleaning%20machine/
   - O busca: "black man floor cleaning machine"
   - O busca: "commercial floor cleaner professional"
   - O busca: "black man floor buffer" o "extractor machine"
   - **Importante**: Busca máquinas grandes profesionales, NO aspiradoras domésticas pequeñas
   - Selecciona una imagen profesional de alta calidad
   - Haz clic en "Download" (botón verde)
   - Descarga la versión original de alta resolución

   **Para la segunda imagen (Mujer negra con fregona):**
   - Busca en: https://www.pexels.com/search/black%20woman%20mop/
   - O busca: "black woman cleaning with mop"
   - Selecciona una imagen profesional de alta calidad
   - Haz clic en "Download" (botón verde)
   - Descarga la versión original de alta resolución

2. **Pasos para preparar las imágenes:**
   - Redimensiona cada imagen a aproximadamente 800x1000px (orientación retrato)
   - Usa herramientas como [Squoosh](https://squoosh.app/) o cualquier editor de imágenes
   - Guarda como `cleaner1.jpg` y `cleaner2.jpg` en la carpeta `images/`

3. **Optimización (Opcional pero recomendado):**
   - Visita [TinyPNG](https://tinypng.com/)
   - Sube las imágenes redimensionadas
   - Descarga las versiones optimizadas
   - Reemplaza los archivos originales
   - Tamaño objetivo: menos de 300KB por imagen

### Opción 2: Búsquedas Alternativas

Si no encuentras imágenes específicas en Pexels, también puedes buscar en:

**Unsplash:**
- Hombre negro con aspiradora: https://unsplash.com/s/photos/black-man-vacuum-cleaner
- Mujer negra con fregona: https://unsplash.com/s/photos/black-woman-mop-cleaning

**Pixabay:**
- Búsqueda general: https://pixabay.com/images/search/cleaning/

### Opción 3: Usar PowerShell (Windows)

Si ya tienes las URLs directas de las imágenes desde Pexels:

```powershell
# Crear carpeta si no existe
New-Item -ItemType Directory -Force -Path "images"

# Descargar primera imagen (reemplaza con URL real)
Invoke-WebRequest -Uri "URL_DE_PEXELS_IMAGEN_1" -OutFile "images/cleaner1.jpg"

# Descargar segunda imagen (reemplaza con URL real)
Invoke-WebRequest -Uri "URL_DE_PEXELS_IMAGEN_2" -OutFile "images/cleaner2.jpg"
```

### Opción 4: Usar curl (Mac/Linux)

```bash
# Descargar primera imagen (reemplaza con URL real)
curl -L "URL_DE_PEXELS_IMAGEN_1" -o images/cleaner1.jpg

# Descargar segunda imagen (reemplaza con URL real)
curl -L "URL_DE_PEXELS_IMAGEN_2" -o images/cleaner2.jpg
```

### Después de Descargar

Una vez que tengas las imágenes localmente, actualiza `index.html` para usar las imágenes locales:

**Cambiar de:**
```html
<img src="https://images.pexels.com/photos/..." 
```

**A:**
```html
<img src="images/cleaner1.jpg"
```

Y lo mismo para la segunda imagen:
```html
<img src="images/cleaner2.jpg"
```

## ✅ Ventajas de Descargar Localmente

- ✅ Mejor rendimiento (sin depender de conexión externa)
- ✅ Control total sobre las imágenes
- ✅ Posibilidad de personalizar/editar
- ✅ Menor dependencia de servicios externos
- ✅ Carga más rápida para usuarios
- ✅ No hay riesgo de que las URLs externas cambien o se eliminen

## 📝 Nota sobre Licencias

Las imágenes de **Pexels** son **gratuitas** y pueden usarse para uso comercial sin necesidad de atribución. Para más información, visita: https://www.pexels.com/license/

**Requisitos de Licencia:**
- ✅ Uso comercial permitido
- ✅ Modificación permitida
- ✅ No requiere atribución (aunque es apreciada)

## 🔍 Términos de Búsqueda Recomendados

Para encontrar las mejores imágenes, usa estos términos de búsqueda:

**Para hombre negro con máquina de limpieza profesional:**
- "black man floor cleaning machine"
- "commercial floor cleaner professional"
- "black man floor buffer"
- "professional cleaning equipment"
- "extractor machine cleaner"
- "black man commercial cleaning machine"
- **NOTA**: Buscar máquinas GRANDES de limpieza comercial, NO aspiradoras domésticas

**Para mujer negra con fregona:**
- "black woman mop"
- "african woman cleaning"
- "black cleaner mop"
- "professional black woman mopping"
