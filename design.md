 # La Nota Dulce — diseño

Web de pastelería boutique en Valencia. Inspiración: logo de la propietaria y paleta adjunta; editorial delicada, artesanal, cálida y atemporal.

## Identidad
- Marfil #FAF5EF: fondo dominante.
- Rosa empolvado #C78888: superficies de acento.
- Rosa suave #ECD3CC: fondos secundarios.
- Caramelo #CBA27F: detalles.
- Chocolate #593823: texto y botones.
- Display: Cormorant Garamond; cuerpo: Poppins. Serif grande, etiquetas espaciadas, texto legible.
- Logo original recortado sin reinterpretar sus letras. No es una marca registrada verificada.

## Composición
Cabecera clara, hero editorial dividido en texto y fotografía vertical arqueada, franja de valores, colección con filtros, historia, recogida y pie oscuro. Sin esquinas excesivamente redondeadas. Ancho máximo 1240px, ritmo 80–110px, imágenes grandes. Responsive a una columna.

## Flujos
- Explorar colección → filtrar/buscar → detalle → añadir a selección → revisar selección y fecha de prueba. No enviar pedidos ni cobrar.
- /preparar: editor local de catálogo, checklist de apertura y exportación/importación JSON. No es administración autenticada; solo guarda en este navegador y no publica cambios globales.
- Sin datos personales recogidos, sin dirección ni horarios ficticios. Fotos de inspiración no fotos reales de sus productos.
- Precios, formatos, ingredientes y alérgenos pendientes de confirmar. Catálogo transcrito de las fotos con notas de revisión.

## Implementación
React en packages/web. Estado de preparación y carrito localStorage; no API de pedidos ni pagos en esta fase. Guía de activación explicará backend, autenticación, pagos, disponibilidad y requisitos legales pendientes.

## Guía y arquitectura comercial — segunda fase
- Portada /: guía interactiva, índice lateral, referencias francesas, arquitectura comercial y checklist persistente propio. /guia también accesible.
- Tienda conservada en /boutique y editor /preparar. Guía con misma paleta y tipografías; separada de la navegación de clientes.
- Familias de cliente: Tartas, Pastelería individual, Macarons, Cookies y pequeños dulces, Bollería, Desayunos, Salado, Café y bebidas.
- Formatos como segundo nivel, no familias: entera/mini tarta, individual, entremets, cheesecake, tiramisú. Clasificación de recetas ambiguas sigue provisional.
- Investigación: enlaces oficiales de Pierre Hermé, Ladurée y Cédric Grolet leídos 14/10/2026. Observaciones de navegación, no ranking de fama ni prueba de conversión.
- Mantener IDs, precios y fichas locales existentes durante migración; no borrar selecciones.
## Ajuste dirigido de Home — conservar identidad
Mantener hero, frase, paleta, fuentes, tarjetas, historia y recogida sin rediseño. Home / y /boutique: hero → colecciones destacadas → familias y catálogo → productos firma → historia → temporada → encargos → recogida → galería → newsletter. Guía conservada en /guia.
Familias exactas solicitadas; subcategoría y etiquetas independientes y editables. Campos opcionales compatibles con JSON antiguos; IDs, precios, visibilidad y carrito no cambian. No inferir vegano, vegetariano, sin alcohol ni alérgenos de nombres. Newsletter inactiva hasta proveedor/consentimiento; fotos ilustrativas y sin Instagram ficticio. Productos firma son selección editorial provisional, no carta confirmada.
## Actualización de logo y catálogo visual
Usar el nuevo logo caligráfico adjunto, conservando transparencia, letras y corazón; recortar únicamente márgenes transparentes. No cambiar composición, paleta ni fuentes. Fotografías de referencia buscadas para las 54 fichas, con reutilización de recetas entre tartas enteras y mini: no prueban el tamaño final. Etiqueta de inspiración visible en tarjeta y detalle; las recetas ambiguas mantienen su nota pendiente. Completar imágenes ausentes por ID sin sobrescribir ediciones ni imágenes personalizadas. Editor local permite cambiar la ruta de foto. Derechos de las fotografías de terceros pendientes de verificar: reemplazar por fotos propias o licenciadas antes de uso comercial.
