import { useState } from "react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import { ArrowUpRight, ArrowRight, BookOpen, Check, Download, Search, Music2 } from "lucide-react";
import { guideSections } from "../lib/guide-content";
import { shopFamilies, familyDescriptions } from "../lib/architecture";
import "../guide.css";
const references = [
  {
    name: "Pierre Hermé",
    url: "https://www.pierreherme.com/",
    label: "FAMILIAS & RECOGIDA",
    observation:
      "En la navegación aparecen Macarons, Chocolats, Pâtisseries, Cakes y Viennoiseries. La Maison y Nos adresses se separan del catálogo; el retiro en boutique tiene acceso propio.",
    lesson:
      "Separar productos, historia y visita. Dar acceso directo a las familias sin obligar a recorrer toda la portada.",
    avoid: "No trasladar chocolates, helados ni un catálogo de regalos que todavía no tienes.",
  },
  {
    name: "Ladurée",
    url: "https://laduree.com/",
    label: "PRODUCTO EMBLEMÁTICO & OCASIONES",
    observation:
      "Distingue cajas de macarons, sabores, composición de cajas, pastelería y regalos por ocasión. La historia y las boutiques tienen entradas separadas.",
    lesson: "Dar a los macarons una familia propia y explicar formato y sabor dentro de la ficha.",
    avoid:
      "No activar cajas personalizables ni celebraciones hasta confirmar formatos y capacidad.",
  },
  {
    name: "Cédric Grolet",
    url: "https://cedric-grolet.com/opera/",
    label: "BOUTIQUE & CLICK & COLLECT",
    observation:
      "El sitio general dirige a distintas boutiques. En Opéra hay accesos a Click & collect, reserva de mesa, historia y cambio de boutique.",
    lesson:
      "Cuando tengas local, mostrar claramente recogida, dirección y disponibilidad. El cliente debe saber dónde recibe su pedido.",
    avoid: "No copiar el selector de múltiples tiendas: La Nota Dulce comienza con un solo local.",
  },
];
const checklist = [
  "Local y actividad autorizados; dirección y horarios confirmados",
  "Titular fiscal y contacto comercial definidos",
  "Carta corta de apertura y capacidad de producción validadas",
  "Nombres, recetas, tamaños y fotos propias revisados",
  "Escandallos, mermas, precios finales e impuestos calculados",
  "Ingredientes, alérgenos y conservación validados",
  "Antelación, franjas de recogida, stock y cupos definidos",
  "Condiciones de compra y privacidad adaptadas al negocio",
  "Catálogo y pedidos conectados a base de datos compartida",
  "Administración protegida con autenticación y permisos",
  "Pasarela, webhook y confirmaciones de pedido configurados",
  "Pruebas de pago, fallo, agotado, cancelación y reembolso completadas",
];
export default function Guide() {
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("lnd-guide-checks") || "[]");
    } catch {
      return [];
    }
  });
  const [activeRef, setActiveRef] = useState(0);
  const visible = guideSections.filter((s) =>
    `${s.title} ${s.body}`.toLowerCase().includes(query.toLowerCase()),
  );
  const ref = references[activeRef];
  return (
    <div className="guide-site">
      <header className="guide-header">
        <Link to="/" aria-label="Inicio de la guía">
          <img src="/images/logo-nuevo.png" alt="La Nota Dulce" />
        </Link>
        <span>CUADERNO DE APERTURA</span>
        <Link to="/boutique" className="button secondary">
          Ver la boutique <ArrowUpRight size={15} />
        </Link>
      </header>
      <section className="guide-hero">
        <div>
          <p className="eyebrow">DE LA IDEA AL PRIMER PEDIDO</p>
          <h1>
            Una marca con alma.
            <br />
            <em>Un comienzo con orden.</em>
          </h1>
          <p>
            Tu guía de marca, catálogo y preparación de ventas. Inspirada en la claridad de las
            grandes maisons francesas, pensada para tu pastelería en Valencia.
          </p>
          <a className="button" href="#estructura">
            Explorar la nueva estructura <ArrowRight size={16} />
          </a>
        </div>
        <aside className="guide-status">
          <Music2 size={30} strokeWidth={1} />
          <p className="eyebrow">LA NOTA DULCE</p>
          <h3>
            Primero preparar.
            <br />
            <em>Después, vender.</em>
          </h3>
          <p>
            54 propuestas de productos.
            <br />
            Un local todavía por confirmar.
            <br />
            Pedidos y pagos no activos.
          </p>
          <span>PREAPERTURA · GUÍA DE TRABAJO</span>
        </aside>
      </section>
      <div className="guide-layout">
        <aside className="guide-index">
          <p className="eyebrow">EN ESTE CUADERNO</p>
          <a href="#inspiracion">01 · Referencias francesas</a>
          <a href="#estructura">02 · Navegación y catálogo</a>
          <a href="#cuaderno">03 · Guía completa</a>
          <a href="#lanzamiento">04 · Checklist de apertura</a>
          <div className="index-note">
            <BookOpen size={19} />
            <p>
              Una estructura de trabajo, no una certificación legal ni una tienda lista para cobrar.
            </p>
          </div>
          <a href="/guia-de-apertura.md" download className="text-button">
            <Download size={14} />
            Guía original
          </a>
          <Link to="/preparar" className="text-button">
            Editar el catálogo <ArrowUpRight size={14} />
          </Link>
        </aside>
        <main className="guide-main">
          <section id="inspiracion" className="guide-section">
            <p className="eyebrow">01 · OBSERVAR SIN COPIAR</p>
            <h2>
              Lo que enseñan
              <br />
              las <em>maisons francesas.</em>
            </h2>
            <p>
              Tres referentes seleccionados, no un ranking de «las más famosas». Revisión de
              navegación pública en sus webs oficiales el 14/10/2026; no se probaron compras ni se
              midió conversión.
            </p>
            <div className="reference-tabs">
              {references.map((r, i) => (
                <button
                  className={activeRef === i ? "active" : ""}
                  onClick={() => setActiveRef(i)}
                  key={r.name}
                  aria-pressed={activeRef === i}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <article className="reference-panel">
              <p className="eyebrow">{ref.label}</p>
              <h3>{ref.name}</h3>
              <dl>
                <dt>Qué observamos</dt>
                <dd>{ref.observation}</dd>
                <dt>Qué adaptamos</dt>
                <dd>{ref.lesson}</dd>
                <dt>Qué no copiamos</dt>
                <dd>{ref.avoid}</dd>
              </dl>
              <a href={ref.url} target="_blank" rel="noreferrer" className="text-button">
                Consultar la web oficial <ArrowUpRight size={15} />
              </a>
            </article>
            <p className="guide-footnote">
              La aplicación a La Nota Dulce es una recomendación de arquitectura, no una regla
              universal ni una promesa de resultados.
            </p>
          </section>
          <section id="estructura" className="guide-section">
            <p className="eyebrow">02 · PENSAR COMO EL CLIENTE</p>
            <h2>
              Menos dudas.
              <br />
              <em>Más ganas de descubrir.</em>
            </h2>
            <p>
              El menú se organiza por intención: descubrir productos, conocer la marca o planear la
              visita. Las categorías van por familia; tamaños, recetas y sabores son un segundo
              nivel.
            </p>
            <div className="menu-map">
              <span>INICIO</span>
              <span>
                LA CARTA <small>8 familias principales</small>
              </span>
              <span>NUESTRA HISTORIA</span>
              <span>VISITA Y RECOGIDA</span>
              <span>
                MI SELECCIÓN <small>Prueba, sin reserva</small>
              </span>
            </div>
            <div className="family-map">
              {shopFamilies.map((family, i) => (
                <Link
                  to={`/boutique?familia=${encodeURIComponent(family)}#coleccion`}
                  className="family-map-row"
                  key={family}
                >
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <div>
                    <h3>{family}</h3>
                    <p>{familyDescriptions[i]}</p>
                  </div>
                  <ArrowUpRight size={19} />
                </Link>
              ))}
            </div>
            <div className="architecture-note">
              <strong>Familia → tipo o formato → sabor → ficha</strong>
              <p>
                Ejemplo: Tartas y Entremets → Mini tartas → Medovik → tamaño, precio y alérgenos. El
                origen europeo y la tradición francesa se cuentan en la historia y descripción, no
                se mezclan con tamaños en el menú.
              </p>
            </div>
            <p className="guide-footnote">
              El orden prioriza tu especialidad: tartas y entremets primero, después individuales y
              pequeños dulces, y finalmente desayunos, salado y bebidas. No existe un único «orden
              correcto». Tiramisú y entremets están agrupados provisionalmente: sus formatos finales
              pueden cambiar su ubicación. Los IDs y precios ya editados se conservan.
            </p>
            <Link to="/boutique" className="button">
              Probar la navegación de la tienda <ArrowRight size={16} />
            </Link>
          </section>
          <section id="cuaderno" className="guide-section">
            <p className="eyebrow">03 · TODO EN UN SOLO LUGAR</p>
            <h2>
              Tu cuaderno
              <br />
              <em>de apertura.</em>
            </h2>
            <label className="guide-search">
              <Search size={17} />
              <input
                aria-label="Buscar en la guía"
                placeholder="Buscar: alérgenos, precios, pagos…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <p className="guide-footnote">
              Contenido original íntegro. La nueva estructura de categorías se explica arriba y
              sustituye su orden inicial; el resto de pendientes sigue vigente.
            </p>
            {visible.map((s) => (
              <details className="guide-chapter" key={s.id} open={query ? true : undefined}>
                <summary>
                  <span>{String(guideSections.indexOf(s) + 1).padStart(2, "0")}</span>
                  {s.title}
                  <span className="chapter-plus">+</span>
                </summary>
                <div className="guide-prose">
                  <ReactMarkdown>{s.body}</ReactMarkdown>
                </div>
              </details>
            ))}
            {!visible.length && (
              <p className="notice">No hay coincidencias. Prueba otra palabra.</p>
            )}
          </section>
          <section id="lanzamiento" className="guide-section">
            <p className="eyebrow">04 · PASO A PASO</p>
            <h2>
              Antes de tu
              <br />
              <em>primera venta.</em>
            </h2>
            <p>
              Marca los pasos conforme los revises. El progreso se guarda solo en este navegador y
              no activa pagos ni confirma cumplimiento legal.
            </p>
            <div className="guide-progress">
              <span>
                {checked.length} de {checklist.length} tareas
              </span>
              <strong>{Math.round((checked.length / checklist.length) * 100)}%</strong>
              <progress
                aria-label="Progreso de preparación"
                max={checklist.length}
                value={checked.length}
              />
            </div>
            <div className="guide-checks">
              {checklist.map((task, i) => (
                <label key={task} className={checked.includes(i) ? "done" : ""}>
                  <input
                    aria-label={task}
                    type="checkbox"
                    checked={checked.includes(i)}
                    onChange={() => {
                      const next = checked.includes(i)
                        ? checked.filter((x) => x !== i)
                        : [...checked, i];
                      setChecked(next);
                      localStorage.setItem("lnd-guide-checks", JSON.stringify(next));
                    }}
                  />
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>{task}</p>
                  {checked.includes(i) && <Check size={17} />}
                </label>
              ))}
            </div>
            <div className="notice">
              <strong>El presupuesto aún necesita validación.</strong>
              <p>
                15.000–20.000 € también deben cubrir tus gastos personales, y prevés dos empleados.
                El plan financiero, los trámites detallados y el calendario de seis semanas siguen
                pendientes. No se presupone que licencias, obras o traspaso sean gratuitos.
              </p>
            </div>
            <div className="guide-downloads">
              <a href="/catalogo-inicial.json" download className="button secondary">
                <Download size={15} />
                Catálogo inicial
              </a>
              <Link to="/preparar" className="button">
                Preparar mis productos <ArrowRight size={15} />
              </Link>
            </div>
          </section>
        </main>
      </div>
      <footer className="guide-footer">
        <span>La Nota Dulce · Una buena apertura empieza con claridad.</span>
        <Link to="/boutique">
          Ir a la boutique <ArrowUpRight size={15} />
        </Link>
      </footer>
    </div>
  );
}
