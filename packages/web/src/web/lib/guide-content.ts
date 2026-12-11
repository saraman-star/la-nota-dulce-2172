export const guideSections = [
  {
    id: "capitulo-1",
    title: "Lo que tienes ahora",
    body: "Una web de preapertura con tu logo y paleta, colección filtrable, fichas, selección persistente y recogida de prueba. En **/preparar** puedes editar productos, guardar notas de apertura, marcar tareas y exportar el catálogo.\n\n**No está lista para ventas reales:** no hay cobros, pedidos compartidos, inventario, correos de confirmación ni administración protegida. El editor guarda cambios solo en el navegador actual. Publicar esta versión no añade estas funciones.",
  },
  {
    id: "capitulo-2",
    title: "Identidad de marca",
    body: "**Nombre:** La Nota Dulce. **Descriptor:** Pastelería boutique. **Frase principal:** «Hay momentos que merecen una nota dulce». **Frase secundaria:** «Hecho con tiempo. Compartido con cariño».\n\nPromesa propuesta: un encuentro entre recetas europeas, delicadeza francesa y pastelería moderna, con la experiencia de diez años de la propietaria. Voz cálida, precisa y cercana; evitar promesas de ingredientes, premios o procedencias no verificadas.\n\nPaleta aproximada de tu referencia: rosa empolvado #C78888, rosa suave #ECD3CC, caramelo #CBA27F, chocolate #593823 y marfil #FAF5EF. Tipografías: Cormorant Garamond para titulares y Poppins para texto. Logo original conservado; recorte para cabecera. No se ha comprobado disponibilidad registral del nombre ni licencias de terceros para producción de todos los recursos visuales.",
  },
  {
    id: "capitulo-3",
    title: "Catálogo",
    body: "Se transcribió tu lista por familias: tartas clásicas, mini tartas, individuales, cheesecakes, tiramisú, pequeños dulces, cupcakes/muffins, bollería, salado y café/bebidas. Cookies, entremets y bebidas se añadieron de tu descripción inicial. No hay precios inventados ni alérgenos inferidos.\n\nRevisar especialmente: Pyanaya sliva, Perojnalar, Bulkalar, Milfoil, Rosas, Makoviy, «macaron de frambuesa · iri», Rafaelo y Matilda. Las grafías normalizadas son provisionales, no traducciones certificadas. «8Brownies» se interpretó como brownies, sin asumir ocho recetas. Definir si granolas/bowls son salados o una familia de desayunos.\n\n**Sugerencia operativa, no carta definitiva:** empezar con 12–16 referencias y rotación semanal, no producir toda la lista a diario. Priorizar 3 tartas emblemáticas, 2 individuales, 1 cheesecake, 1 tiramisú, 2 pequeños dulces, 2 bollos y 2 salados; ajustar según capacidad y ventas.",
  },
  {
    id: "capitulo-4",
    title: "Cómo usar el editor",
    body: "1. Abre «Preparar mi pastelería» en el pie.\n2. Edita nombre, categoría, descripción, precio propuesto, formato y alérgenos de cada ficha. Oculta lo que no formará parte de la apertura.\n3. Exporta una copia JSON después de cada sesión. No borres el almacenamiento del navegador sin una copia.\n4. «Importar copia» sustituye únicamente el catálogo; no restaura notas ni checklist. Es un editor de preparación, no un panel administrativo comercial.\n5. Los precios introducidos se muestran como borradores. La selección nunca se convierte en pedido real.",
  },
  {
    id: "capitulo-5",
    title: "Información que falta por producto",
    body: "Código estable; receta y escandallo; rendimiento y peso; formatos y raciones; coste de mano de obra, envase, energía y merma; precio final e impuestos; ingredientes/alérgenos validados; conservación; antelación; cupo diario; foto propia; opciones y restricciones. No anunciar «sin gluten» o «sin frutos secos» sin un control adecuado.",
  },
  {
    id: "capitulo-6",
    title: "Trabajo técnico necesario para activar ventas",
    body: "- Catálogo y pedidos en base de datos compartida, con validaciones del servidor; migrar el JSON exportado.\n- Administración autenticada y roles; no confiar en precios ni permisos enviados por el navegador.\n- Configuración de dirección, horarios, cierres, plazos y capacidad por franja; reserva de stock/cupo y liberación por pago fallido.\n- Pasarela de pago con credenciales seguras. Checkout calculado en servidor; webhook firmado e idempotente como fuente de confirmación; no marcar pagado por visitar la página de éxito.\n- Pedidos con estados: pendiente de pago, pagado, en elaboración, listo, recogido y cancelado; confirmaciones al cliente y al equipo; política de reembolsos.\n- Textos legales adaptados al titular, privacidad y condiciones de venta; revisión de analítica/consentimiento cuando corresponda.\n- Pruebas en entorno de prueba: pago correcto, fallo, doble clic, webhook repetido, agotado, cierre, cancelación y reembolso. Después una prueba real controlada con autorización.\n- Sustituir fotos de inspiración por fotos propias y revisar derechos de recursos; revisar accesibilidad, SEO y móvil.",
  },
  {
    id: "capitulo-7",
    title: "Checklist comercial antes de cobrar",
    body: "Local autorizado y operativa confirmada; titular fiscal; precios finales; recetas y alérgenos; disponibilidad; cuenta de pagos; textos y contacto; capacidad de producción y atención; revisión de requisitos sanitarios y municipales. La web no sustituye ninguno de estos pasos.\n\n### Referencias oficiales para la siguiente fase\nConsultadas el 14/10/2026; estos enlaces orientan la revisión, no certifican tu cumplimiento:\n- AESAN, [venta a distancia](https://www.aesan.gob.es/dam/jcr:394e2707-a492-4dcc-9fc0-b933aba25c82/venta_distancia.pdf): revisar información alimentaria y alérgenos antes de comprar y en la entrega según el tipo de producto.\n- Ayuntamiento de València, [declaración responsable de apertura](https://sede.valencia.es/sede/registro/procedimiento/LA.AC.85?lang=1): el procedimiento aplicable debe determinarse para el local y la actividad concreta, incluido el obrador.\n- OEPM, [buscador de marcas y nombres comerciales](https://www.oepm.es/es/herramientas/buscador-base-de-datos/buscador-marcas-y-nombres-comerciales/): verificar «La Nota Dulce», similitudes y clases pertinentes antes de invertir en rotulación. No se ha realizado una búsqueda registral completa.",
  },
  {
    id: "capitulo-8",
    title: "Lanzamiento propuesto",
    body: "**Antes de tener local:** mostrar marca y carta en preparación; no anunciar fecha firme ni aceptar anticipos. **Con local confirmado:** anunciar dirección y fecha, publicar fotos propias y carta corta, validar escandallos. **Antes de abrir ventas:** completar integración y pruebas. **Primera semana:** recogida con cupos conservadores, pocos productos y control diario de merma y tiempos.\n\nTu presupuesto de 15.000–20.000 € cubre también gastos personales y prevés dos empleados: no se ha validado su viabilidad. No se presupone que licencias, adecuación o traspaso sean gratuitos. El plan financiero, trámites detallados y calendario de seis semanas siguen pendientes y deben guiar los compromisos económicos.",
  },
];
