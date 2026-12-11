import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Coffee,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
  Download,
  Check,
  Music2,
} from "lucide-react";
import { loadProducts, downloadJson, type Product } from "../lib/catalog";
import {
  shopFamilies,
  familyOf,
  subcategoryOf,
  productTags,
  collectionsOf,
  flavorsOf,
} from "../lib/architecture";
import { ProductCard } from "../components/product-card";
import {
  FeaturedCollections,
  FamilyOverview,
  SignatureProducts,
  Seasonal,
  Celebrations,
  Gallery,
  Newsletter,
} from "../components/home-sections";
import { Preparation } from "../components/preparation";

type Cart = Record<string, number>;
const money = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
export default function Boutique() {
  const [location] = useLocation();
  const [products, setProducts] = useState<Product[]>(loadProducts);
  const [cart, setCart] = useState<Cart>(() => {
    try {
      return JSON.parse(localStorage.getItem("lnd-cart") || "{}");
    } catch {
      return {};
    }
  });
  const [category, setCategory] = useState(
    () => new URLSearchParams(window.location.search).get("familia") || "Todo",
  );
  const [subtype, setSubtype] = useState("Todo");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [collection, setCollection] = useState("");
  const [catalogMenu, setCatalogMenu] = useState(false);
  const categories = ["Todo", ...shopFamilies];
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    localStorage.setItem("lnd-products", JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem("lnd-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    document.body.style.overflow = selected || bagOpen ? "hidden" : "";
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setBagOpen(false);
      }
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", escape);
    };
  }, [selected, bagOpen]);
  const items = products.filter((p) => cart[p.id] > 0);
  const count = items.reduce((n, p) => n + cart[p.id], 0);
  const change = (id: string, delta: number) => {
    setSaved(false);
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + delta) }));
  };
  const filtered = products.filter(
    (p) =>
      p.visible &&
      (category === "Todo" || familyOf(p) === category) &&
      (subtype === "Todo" || subcategoryOf(p) === subtype) &&
      activeTags.every((t) => p.tags?.includes(t)) &&
      (!collection || collectionsOf(p).includes(collection)) &&
      `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()),
  );
  const ordered = [...filtered].sort(
    (a, b) =>
      shopFamilies.indexOf(familyOf(a)) - shopFamilies.indexOf(familyOf(b)) ||
      a.name.localeCompare(b.name, "es"),
  );
  const subtypes = [
    ...new Set(products.filter((p) => p.visible && familyOf(p) === category).map(subcategoryOf)),
  ];
  const shown = category === "Todo" && !search && !expanded ? ordered.slice(0, 6) : ordered;
  function selectFamily(f: string) {
    setCategory(f);
    setSubtype("Todo");
    setCollection("");
    setActiveTags([]);
    setSearch("");
    setExpanded(true);
    document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" });
  }
  function selectCollection(c: string) {
    setCategory("Todo");
    setSubtype("Todo");
    setActiveTags([]);
    setSearch("");
    setCollection(c);
    setExpanded(true);
    document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" });
  }
  const heroProduct = products.find((p) => p.name === "Medovik");
  return (
    <>
      <div className="announcement">
        Una nueva nota dulce llega a Valencia <span>·</span> Próxima apertura
      </div>
      <header className="header wrap">
        <Link to="/boutique" className="logo-link" aria-label="La Nota Dulce, inicio">
          <img src="/images/logo-nuevo.png" alt="La Nota Dulce · Pastelería Boutique" />
        </Link>
        <nav className={mobileMenu ? "nav open" : "nav"} aria-label="Navegación principal">
          <div className="catalog-nav">
            <button aria-expanded={catalogMenu} onClick={() => setCatalogMenu(!catalogMenu)}>
              La carta <span>⌄</span>
            </button>
            {catalogMenu && (
              <div className="catalog-dropdown">
                <a
                  href={location === "/preparar" ? "/boutique#coleccion" : "#coleccion"}
                  onClick={() => {
                    setCatalogMenu(false);
                    setMobileMenu(false);
                    setCategory("Todo");
                    setSubtype("Todo");
                    setActiveTags([]);
                    setCollection("");
                    setExpanded(true);
                  }}
                >
                  Toda la carta
                </a>
                {shopFamilies.map((f) => (
                  <a
                    key={f}
                    href={
                      location === "/preparar"
                        ? `/boutique?familia=${encodeURIComponent(f)}#coleccion`
                        : "#coleccion"
                    }
                    onClick={() => {
                      selectFamily(f);
                      setCatalogMenu(false);
                      setMobileMenu(false);
                    }}
                  >
                    {f}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="/boutique#historia" onClick={() => setMobileMenu(false)}>
            Nuestra historia
          </a>
          <a href="/boutique#visitanos" onClick={() => setMobileMenu(false)}>
            Visita y recogida
          </a>
        </nav>
        <button className="bag-button" onClick={() => setBagOpen(true)}>
          <ShoppingBag size={18} />
          <span>Mi selección</span>
          <b>{count}</b>
        </button>
        <button
          className="menu-button"
          aria-label="Abrir menú"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>
      {location === "/preparar" ? (
        <Preparation products={products} setProducts={setProducts} />
      ) : (
        <main>
          <section className="hero wrap">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="tiny-line" /> PASTELERÍA BOUTIQUE · VALENCIA
              </p>
              <h1>
                Hay momentos
                <br />
                que merecen una
                <br />
                <em>nota dulce.</em>
              </h1>
              <p className="hero-description">
                Tradición europea, delicadeza francesa y el arte de la pastelería moderna. Un
                pequeño viaje, bocado a bocado.
              </p>
              <a className="button" href="#coleccion">
                Descubre la colección <ArrowRight size={17} />
              </a>
              <div className="hero-foot">
                <Music2 size={17} />
                <span>Hecho con tiempo. Compartido con cariño.</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="image-arch">
                <img
                  src="/images/medovik.jpg"
                  alt="Inspiración: una porción de tarta de miel de varias capas"
                />
                <span className="photo-label">Fotografía de inspiración</span>
              </div>
              <div className="round-seal">
                DELICADA
                <br />
                <Heart size={21} strokeWidth={1} />
                ARTESANAL
              </div>
              <button
                className="hero-caption"
                onClick={() => heroProduct && setSelected(heroProduct)}
              >
                <span>
                  <small>UN CLÁSICO CON ALMA</small>
                  <strong>Medovik, capa a capa.</strong>
                </span>
                <ArrowUpRight size={23} />
              </button>
            </div>
          </section>
          <FeaturedCollections onCollection={selectCollection} />
          <div className="values">
            <span>
              <CakeSlice size={20} strokeWidth={1.3} /> Recetas con historia
            </span>
            <i />{" "}
            <span>
              <Heart size={20} strokeWidth={1.3} /> Pasión por cada detalle
            </span>
            <i />
            <span>
              <Coffee size={20} strokeWidth={1.3} /> Tu próxima pausa favorita
            </span>
          </div>
          <section className="collection wrap" id="coleccion">
            <FamilyOverview onFamily={selectFamily} />
            <div className="section-heading">
              <div>
                <p className="eyebrow">EL UNIVERSO LA NOTA DULCE</p>
                <h2>
                  Una colección para <em>enamorarse.</em>
                </h2>
              </div>
              <p>
                Clásicos que nos acompañan.
                <br />
                Nuevas creaciones que sorprenden.
              </p>
            </div>
            <div className="catalog-notice">
              <span className="dot" /> Nuestra carta está tomando forma. Precios y disponibilidad se
              anunciarán antes de la apertura.
            </div>
            <div className="catalog-controls">
              <div className="tabs" aria-label="Categorías">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={category === c ? "tab active" : "tab"}
                    onClick={() => {
                      selectFamily(c);
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {category !== "Todo" && subtypes.length > 1 && (
                <div className="subtype-tabs" aria-label="Tipos y formatos">
                  {["Todo", ...subtypes].map((t) => (
                    <button
                      key={t}
                      className={subtype === t ? "tab active" : "tab"}
                      onClick={() => setSubtype(t)}
                    >
                      {t === "Todo" ? "Todos los formatos" : t}
                    </button>
                  ))}
                </div>
              )}
              <details className="tag-filter-panel">
                <summary>
                  Filtros y etiquetas {activeTags.length ? `(${activeTags.length})` : ""}
                </summary>
                <p className="small">
                  Solo se muestran coincidencias con etiquetas asignadas y validadas. Sin etiqueta
                  no significa apto para una dieta.
                </p>
                <div className="filter-chips">
                  {productTags.map((t) => (
                    <button
                      key={t}
                      className={activeTags.includes(t) ? "tab active" : "tab"}
                      aria-pressed={activeTags.includes(t)}
                      onClick={() => {
                        setActiveTags((ts) =>
                          ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t],
                        );
                        setExpanded(true);
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </details>
              {collection && (
                <p className="collection-selection">
                  Colección: {collection} · asignación provisional{" "}
                  <button className="text-button" onClick={() => setCollection("")}>
                    Quitar colección
                  </button>
                </p>
              )}
              <label className="search">
                <Search size={17} />
                <input
                  placeholder="Busca tu dulce favorito"
                  aria-label="Buscar productos"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
            </div>
            <div className="product-grid">
              {shown.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={setSelected} />
              ))}
            </div>
            {!shown.length && (
              <div className="empty">
                <CakeSlice />
                <h3>No encontramos ese sabor.</h3>
                <p>Prueba con otro nombre o categoría.</p>
                <button
                  className="button secondary"
                  onClick={() => {
                    setSearch("");
                    setActiveTags([]);
                    setCollection("");
                    setCategory("Todo");
                    setSubtype("Todo");
                    setActiveTags([]);
                    setCollection("");
                    setExpanded(true);
                  }}
                >
                  Ver la colección
                </button>
              </div>
            )}
            {!expanded && category === "Todo" && !search && (
              <button className="text-button" onClick={() => setExpanded(true)}>
                Explorar toda la carta <ArrowRight size={18} />
              </button>
            )}
          </section>
          <SignatureProducts products={products} onOpen={setSelected} />
          <section className="story" id="historia">
            <div className="wrap story-grid">
              <div className="story-image">
                <img
                  src="/images/coffee-cake.jpg"
                  alt="Inspiración: café y tarta para una pausa dulce"
                  loading="lazy"
                />
                <span className="photo-label">Fotografía de inspiración</span>
                <div className="story-note">
                  Un café.
                  <br />
                  Un dulce.
                  <br />
                  <em>Un momento tuyo.</em>
                </div>
              </div>
              <div className="story-copy">
                <p className="eyebrow">NUESTRA HISTORIA</p>
                <h2>
                  La tradición tiene
                  <br />
                  un nuevo <em>acento.</em>
                </h2>
                <p>
                  La Nota Dulce nace de diez años de experiencia en pastelería y de una idea
                  sencilla: compartir los sabores que dejan huella.
                </p>
                <p>
                  Medovik, Napoleón, Karpatka… recetas de distintas tradiciones europeas se
                  encontrarán con los clásicos franceses y la creatividad de la pastelería moderna.
                  Todo, en una nueva pastelería boutique en Valencia.
                </p>
                <span className="signature">Con cariño, La Nota Dulce</span>
                <div className="swatches">
                  <i />
                  <i />
                  <i />
                  <i />
                  <span>Delicada · artesanal · cercana</span>
                </div>
              </div>
            </div>
          </section>
          <Seasonal products={products} onOpen={setSelected} onFamily={selectFamily} />
          <Celebrations onFamily={selectFamily} />
          <section className="pickup wrap" id="visitanos">
            <div>
              <p className="eyebrow">NOS VEMOS MUY PRONTO</p>
              <h2>
                Tu pausa dulce,
                <br />
                <em>en Valencia.</em>
              </h2>
            </div>
            <div className="pickup-details">
              <p>
                Estamos buscando el lugar donde comenzará nuestra historia. Publicaremos la
                dirección, los horarios y la fecha de apertura cuando estén confirmados.
              </p>
              <div>
                <MapPin size={19} />
                <span>Valencia · local por confirmar</span>
              </div>
              <div>
                <ShoppingBag size={19} />
                <span>Pedidos online con recogida · próximamente</span>
              </div>
              <a className="text-button" href="#coleccion">
                Mientras tanto, descubre nuestra carta <ArrowRight size={17} />
              </a>
            </div>
          </section>
          <Gallery />
          <Newsletter />
        </main>
      )}
      <footer>
        <div className="wrap footer-top">
          <div className="footer-brand">
            La Nota Dulce<small>PASTELERÍA BOUTIQUE · VALENCIA</small>
          </div>
          <div>
            <a href={location === "/preparar" ? "/boutique#coleccion" : "#coleccion"}>
              La colección
            </a>
            <a href="/boutique#historia">Nuestra historia</a>
          </div>
          <div>
            <a href="/boutique#visitanos">Próxima apertura</a>
            <Link to="/guia">
              Guía de apertura <ArrowUpRight size={13} />
            </Link>
            <Link to="/preparar">
              Preparar mi pastelería <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} La Nota Dulce</span>
          <span>Web de preapertura. No se aceptan pedidos ni pagos.</span>
        </div>
      </footer>
      {selected && (
        <div className="overlay">
          <dialog open className="detail-modal" aria-modal="true" aria-label={selected.name}>
            <button className="close" aria-label="Cerrar ficha" onClick={() => setSelected(null)}>
              <X />
            </button>
            {selected.image ? (
              <div className="detail-image">
                <img src={selected.image} alt={`Inspiración para ${selected.name}`} />
                <span className="photo-label">Imagen de inspiración, no producto definitivo</span>
              </div>
            ) : (
              <div className="detail-placeholder">
                <Music2 size={48} strokeWidth={1} />
              </div>
            )}
            <div className="detail-content">
              <p className="eyebrow">{familyOf(selected)}</p>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <p className="product-flavors">{flavorsOf(selected) || "Sabores por definir"}</p>
              {!!selected.tags?.length && (
                <div className="product-tags">
                  {selected.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              <dl>
                <dt>Precio</dt>
                <dd>
                  {selected.price === null
                    ? "Por confirmar"
                    : `${money(selected.price)} · borrador`}
                </dd>
                <dt>Formato</dt>
                <dd>{selected.format || "Por definir"}</dd>
                <dt>Alérgenos</dt>
                <dd>{selected.allergens || "Pendientes de validación de la receta"}</dd>
              </dl>
              <p className="small">
                No es posible comprar este producto todavía. La receta, los alérgenos y la
                disponibilidad deben validarse antes de vender.
              </p>
              <button
                className="button"
                onClick={() => {
                  change(selected.id, 1);
                  setSelected(null);
                  setBagOpen(true);
                }}
              >
                Añadir a mi selección <Plus size={18} />
              </button>
              <small className="muted">Selección de prueba: no reserva productos.</small>
            </div>
          </dialog>
        </div>
      )}
      {bagOpen && (
        <div className="overlay drawer-overlay">
          <dialog open className="drawer" aria-modal="true" aria-label="Mi selección">
            <div className="drawer-title">
              <div>
                <p className="eyebrow">UN PEQUEÑO ANTOJO</p>
                <h2>
                  Mi selección <em>({count})</em>
                </h2>
              </div>
              <button
                className="icon-button"
                aria-label="Cerrar selección"
                onClick={() => setBagOpen(false)}
              >
                <X />
              </button>
            </div>
            <p className="notice">
              Modo de preparación. No se envían pedidos ni se realizan cobros.
            </p>
            {!items.length ? (
              <div className="empty">
                <ShoppingBag size={35} strokeWidth={1} />
                <h3>
                  Tu próxima nota favorita
                  <br />
                  te está esperando.
                </h3>
                <button
                  className="button"
                  onClick={() => {
                    setBagOpen(false);
                    window.location.href = "/boutique#coleccion";
                  }}
                >
                  Explorar la colección <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((p) => (
                    <div className="cart-item" key={p.id}>
                      <div className="cart-thumb">
                        {p.image ? <img src={p.image} alt="" /> : <CakeSlice strokeWidth={1} />}
                      </div>
                      <div className="cart-copy">
                        <strong>{p.name}</strong>
                        <small>
                          {p.price === null ? "Precio pendiente" : `${money(p.price)} · borrador`}
                        </small>
                        <div className="quantity">
                          <button
                            aria-label={`Quitar una unidad de ${p.name}`}
                            onClick={() => change(p.id, -1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span>{cart[p.id]}</span>
                          <button
                            aria-label={`Añadir una unidad de ${p.name}`}
                            onClick={() => change(p.id, 1)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="icon-button"
                        aria-label={`Eliminar ${p.name}`}
                        onClick={() => setCart((c) => ({ ...c, [p.id]: 0 }))}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <strong>
                    Total{" "}
                    {items.some((p) => p.price === null)
                      ? "pendiente"
                      : `orientativo: ${money(items.reduce((t, p) => t + (p.price || 0) * cart[p.id], 0))}`}
                  </strong>
                  <small>Precios definitivos e impuestos por configurar.</small>
                </div>
                <h3>Recogida de prueba</h3>
                <p className="small">
                  Fecha y franja solo para ensayar el recorrido. No corresponden a disponibilidad
                  real.
                </p>
                <label>
                  Fecha
                  <input
                    aria-label="Fecha de recogida de prueba"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setSaved(false);
                    }}
                  />
                </label>
                <label>
                  Franja de ejemplo
                  <select
                    value={slot}
                    onChange={(e) => {
                      setSlot(e.target.value);
                      setSaved(false);
                    }}
                  >
                    <option value="">Selecciona una franja</option>
                    <option>10:00–12:00 (ejemplo)</option>
                    <option>12:00–14:00 (ejemplo)</option>
                    <option>16:00–18:00 (ejemplo)</option>
                  </select>
                </label>
                <button
                  className="button full"
                  disabled={!date || !slot}
                  onClick={() => {
                    localStorage.setItem("lnd-selection", JSON.stringify({ cart, date, slot }));
                    setSaved(true);
                  }}
                >
                  {saved ? (
                    <>
                      <Check size={18} /> Guardada en este navegador
                    </>
                  ) : (
                    "Guardar selección de prueba"
                  )}
                </button>
                <button
                  className="text-button"
                  onClick={() =>
                    downloadJson("mi-seleccion-la-nota-dulce.json", {
                      status: "BORRADOR_NO_ES_PEDIDO",
                      date,
                      slot,
                      items: items.map((p) => ({
                        name: p.name,
                        quantity: cart[p.id],
                        price: p.price,
                      })),
                    })
                  }
                >
                  <Download size={16} /> Descargar selección
                </button>
                <p className="small">
                  El pago online se activará después de configurar el negocio y la pasarela.
                </p>
              </>
            )}
          </dialog>
        </div>
      )}
    </>
  );
}
