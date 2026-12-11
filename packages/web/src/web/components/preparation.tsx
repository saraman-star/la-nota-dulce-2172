import { useState, type Dispatch, type SetStateAction } from "react";
import { Download, Plus, Save, ArrowLeft, Check, Upload } from "lucide-react";
import { Link } from "wouter";
import { downloadJson, withProductImages, type Product } from "../lib/catalog";
import {
  shopFamilies,
  subcategories,
  productTags,
  brandCollections,
  familyOf,
  subcategoryOf,
  flavorsOf,
  collectionsOf,
} from "../lib/architecture";
const tasks = [
  "Confirmar local, dirección y horarios",
  "Elegir la carta de apertura y capacidad de producción",
  "Validar nombres, recetas, formatos y fotografías propias",
  "Calcular escandallos, mermas, precios e impuestos",
  "Validar ingredientes, alérgenos y contaminación cruzada",
  "Definir antelación, franjas de recogida, cupos y stock",
  "Configurar titular legal y condiciones de compra y privacidad",
  "Conectar catálogo y pedidos a una base de datos compartida",
  "Proteger administración con autenticación y permisos",
  "Configurar pasarela de pago y confirmar pagos por webhook",
  "Probar pedido, cobro, confirmación, cancelación y reembolso",
  "Revisar trámites y seguridad alimentaria con profesionales",
];
export function Preparation({
  products,
  setProducts,
}: {
  products: Product[];
  setProducts: Dispatch<SetStateAction<Product[]>>;
}) {
  const [tab, setTab] = useState("catalogo");
  const [editing, setEditing] = useState<Product | null>(null);
  const [message, setMessage] = useState("");
  const [checklist, setChecklist] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("lnd-checklist") || "[]");
    } catch {
      return [];
    }
  });
  const [settings, setSettings] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem("lnd-settings") || "{}");
    } catch {
      return {};
    }
  });
  function saveProduct() {
    if (!editing || !editing.name.trim()) return;
    setProducts((ps) =>
      ps.some((p) => p.id === editing.id)
        ? withProductImages(ps.map((p) => (p.id === editing.id ? editing : p)))
        : withProductImages([...ps, editing]),
    );
    setEditing(null);
    setMessage("Producto guardado en este navegador.");
  }
  return (
    <main className="prep wrap">
      <Link to="/boutique" className="text-button">
        <ArrowLeft size={16} /> Volver a la boutique
      </Link>
      <p className="eyebrow">ESPACIO DE PREPARACIÓN</p>
      <h1>
        Todo comienza
        <br />
        con <em>una buena receta.</em>
      </h1>
      <p className="notice">
        Este editor es local y de demostración: no está protegido, no publica cambios para otros
        clientes y no gestiona ventas. Exporta copias para conservar tu trabajo. No introduzcas
        datos privados ni claves.
      </p>
      <div className="prep-tabs">
        {[
          ["catalogo", "Mi catálogo"],
          ["apertura", "Datos de apertura"],
          ["checklist", "Lista de lanzamiento"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={tab === key ? "tab active" : "tab"}
            onClick={() => {
              setTab(key);
              setMessage("");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {message && (
        <output className="success">
          <Check size={17} />
          {message}
        </output>
      )}
      {tab === "catalogo" && (
        <>
          <p className="notice">
            Las fotos son referencias visuales, no elaboraciones de La Nota Dulce. No confirman
            receta, tamaño ni ingredientes. Antes de un uso comercial, sustituye las imágenes de
            terceros por fotografías propias o verifica licencia y atribución.{" "}
            <a href="/referencias-fotograficas.json" download>
              Descargar registro de referencias
            </a>
            .
          </p>
          <div className="prep-toolbar">
            <span>{products.length} propuestas de productos</span>
            <button
              className="button secondary"
              onClick={() =>
                downloadJson("la-nota-dulce-catalogo.json", {
                  version: 1,
                  products,
                  settings,
                  checklist,
                })
              }
            >
              <Download size={16} />
              Exportar copia
            </button>
            <label className="button secondary upload">
              <Upload size={16} />
              Importar copia
              <input
                aria-label="Importar copia del catálogo"
                type="file"
                accept="application/json"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const d = JSON.parse(await f.text());
                    if (
                      !Array.isArray(d.products) ||
                      !d.products.every(
                        (p: Product) =>
                          typeof p.id === "string" &&
                          typeof p.name === "string" &&
                          typeof p.category === "string" &&
                          (p.price === null || typeof p.price === "number"),
                      )
                    )
                      throw Error();
                    setProducts(withProductImages(d.products));
                    setMessage(
                      "Catálogo importado. Los datos de apertura y checklist no se modificaron.",
                    );
                  } catch {
                    setMessage("Archivo no válido. Usa una copia exportada desde esta web.");
                  }
                  e.target.value = "";
                }}
              />
            </label>
            <button
              className="button"
              onClick={() =>
                setEditing({
                  id: `custom-${Date.now()}`,
                  name: "",
                  category: "Tartas y Entremets",
                  family: "Tartas y Entremets",
                  subcategory: "",
                  tags: [],
                  collections: [],
                  flavors: "",
                  description: "",
                  price: null,
                  format: "",
                  allergens: "",
                  note: "",
                  visible: true,
                })
              }
            >
              <Plus size={16} />
              Nuevo producto
            </button>
          </div>
          <div className="editor-list">
            {products.map((p) => (
              <div className="editor-row" key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {familyOf(p)} · {subcategoryOf(p)}
                    {p.note ? " · revisar nombre" : ""}
                  </small>
                </div>
                <span>{p.price === null ? "Sin precio" : `${p.price.toFixed(2)} €`}</span>
                <button
                  className="tab"
                  onClick={() =>
                    setProducts((ps) =>
                      ps.map((x) => (x.id === p.id ? { ...x, visible: !x.visible } : x)),
                    )
                  }
                >
                  {p.visible ? "Visible" : "Oculto"}
                </button>
                <button
                  className="text-button"
                  onClick={() =>
                    setEditing({
                      ...p,
                      family: familyOf(p),
                      subcategory: subcategoryOf(p),
                      flavors: flavorsOf(p),
                      tags: p.tags || [],
                      collections: collectionsOf(p),
                    })
                  }
                >
                  Editar
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {tab === "apertura" && (
        <div className="settings">
          <h2>Datos para el día de apertura</h2>
          <p>
            Son notas internas de preparación. No se publican automáticamente ni activan ventas.
          </p>
          {[
            ["address", "Dirección del local"],
            ["hours", "Horarios"],
            ["date", "Fecha prevista de apertura"],
            ["phone", "Teléfono comercial"],
            ["email", "Email comercial"],
            ["lead", "Antelación mínima de pedidos"],
            ["capacity", "Capacidad por franja de recogida"],
          ].map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                aria-label={label}
                value={settings[key] || ""}
                onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
              />
            </label>
          ))}
          <button
            className="button"
            onClick={() => {
              localStorage.setItem("lnd-settings", JSON.stringify(settings));
              setMessage("Notas de apertura guardadas en este navegador.");
            }}
          >
            <Save size={17} />
            Guardar notas
          </button>
        </div>
      )}
      {tab === "checklist" && (
        <div className="checklist">
          <h2>Antes del primer pedido</h2>
          <p>
            {checklist.length} de {tasks.length} tareas marcadas. Esto no certifica que el negocio
            sea legal ni que esté listo para vender.
          </p>
          {tasks.map((t, i) => (
            <label key={t}>
              <input
                aria-label={t}
                type="checkbox"
                checked={checklist.includes(i)}
                onChange={() => {
                  const c = checklist.includes(i)
                    ? checklist.filter((x) => x !== i)
                    : [...checklist, i];
                  setChecklist(c);
                  localStorage.setItem("lnd-checklist", JSON.stringify(c));
                }}
              />
              {t}
            </label>
          ))}
        </div>
      )}
      {editing && (
        <div className="overlay">
          <form
            className="edit-modal"
            onSubmit={(e) => {
              e.preventDefault();
              saveProduct();
            }}
          >
            <h2>Ficha de producto</h2>
            <label>
              Nombre
              <input
                required
                aria-label="Nombre"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
            </label>
            <label>
              Familia principal
              <select
                aria-label="Familia principal"
                value={editing.family || familyOf(editing)}
                onChange={(e) =>
                  setEditing({ ...editing, family: e.target.value, subcategory: "" })
                }
              >
                {shopFamilies.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Subcategoría
              <input
                aria-label="Subcategoría"
                list="product-subcategories"
                value={editing.subcategory || ""}
                onChange={(e) => setEditing({ ...editing, subcategory: e.target.value })}
              />
              <datalist id="product-subcategories">
                {(subcategories[editing.family || familyOf(editing)] || []).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </datalist>
            </label>
            <label>
              Sabores principales
              <input
                aria-label="Sabores principales"
                placeholder="Pistacho · frambuesa · vainilla"
                value={editing.flavors || ""}
                onChange={(e) => setEditing({ ...editing, flavors: e.target.value })}
              />
            </label>
            <fieldset className="editor-tags">
              <legend>Etiquetas y filtros</legend>
              <p className="small">
                Marca opciones alimentarias solo después de validar receta y contaminación cruzada.
                «Frutos secos» indica presencia, no ausencia.
              </p>
              {productTags.map((t) => (
                <label key={t}>
                  <input
                    type="checkbox"
                    aria-label={`Etiqueta ${t}`}
                    checked={editing.tags?.includes(t) || false}
                    onChange={() =>
                      setEditing({
                        ...editing,
                        tags: editing.tags?.includes(t)
                          ? editing.tags.filter((x) => x !== t)
                          : [...(editing.tags || []), t],
                      })
                    }
                  />
                  {t}
                </label>
              ))}
            </fieldset>
            <fieldset className="editor-tags">
              <legend>Colecciones de marca · opcionales</legend>
              {brandCollections.map((c) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    aria-label={`Colección ${c}`}
                    checked={editing.collections?.includes(c) || false}
                    onChange={() =>
                      setEditing({
                        ...editing,
                        collections: editing.collections?.includes(c)
                          ? editing.collections.filter((x) => x !== c)
                          : [...(editing.collections || []), c],
                      })
                    }
                  />
                  {c}
                </label>
              ))}
            </fieldset>
            <label>
              Fotografía de referencia · ruta o URL
              <input
                aria-label="Fotografía de referencia"
                placeholder="/images/products/mi-foto.webp"
                value={editing.image || ""}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
              />
            </label>
            <p className="small">
              Usa una imagen propia o con permiso. Este campo no sube archivos: indica una ruta
              existente o una URL HTTPS. Si lo dejas vacío, recupera la referencia inicial cuando
              exista. Los cambios solo se guardan en este navegador.
            </p>
            <label>
              Descripción
              <textarea
                aria-label="Descripción"
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </label>
            <div className="form-grid">
              <label>
                Precio propuesto (€)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  aria-label="Precio propuesto"
                  value={editing.price ?? ""}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      price: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                />
              </label>
              <label>
                Formato / tamaño
                <input
                  aria-label="Formato"
                  value={editing.format}
                  onChange={(e) => setEditing({ ...editing, format: e.target.value })}
                />
              </label>
            </div>
            <label>
              Alérgenos (validar receta)
              <input
                aria-label="Alérgenos"
                value={editing.allergens}
                onChange={(e) => setEditing({ ...editing, allergens: e.target.value })}
              />
            </label>
            <label>
              Nota interna de revisión
              <textarea
                aria-label="Nota interna"
                value={editing.note}
                onChange={(e) => setEditing({ ...editing, note: e.target.value })}
              />
            </label>
            <label>
              <input
                type="checkbox"
                aria-label="Mostrar producto en la web"
                checked={editing.visible}
                onChange={(e) => setEditing({ ...editing, visible: e.target.checked })}
              />
              Mostrar producto en la web (desmarca para retirarlo sin perder la ficha)
            </label>
            <div className="form-grid">
              <button type="button" className="button secondary" onClick={() => setEditing(null)}>
                Cancelar
              </button>
              <button className="button" type="submit">
                <Save size={16} />
                Guardar ficha
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
