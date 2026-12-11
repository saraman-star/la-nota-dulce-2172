import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductCard } from "./product-card";
import { shopFamilies, familyDescriptions, familyOf, collectionsOf } from "../lib/architecture";
import type { Product } from "../lib/catalog";
const collections = [
  ["Sinfonías", "Tartas y entremets de autor"],
  ["Notas", "Pequeñas creaciones individuales"],
  ["Acordes", "Combinaciones de sabores"],
  ["Preludios", "Novedades y temporada"],
];
export function FeaturedCollections({ onCollection }: { onCollection: (c: string) => void }) {
  return (
    <section className="home-block wrap" id="destacadas">
      <p className="eyebrow">COLECCIONES DESTACADAS · LENGUAJE DE MARCA</p>
      <h2>
        Un universo de <em>matices.</em>
      </h2>
      <div className="brand-collection-grid">
        {collections.map(([name, description], i) => (
          <button
            key={name}
            className={`brand-collection tone-${i}`}
            onClick={() => onCollection(name)}
          >
            <span className="eyebrow">0{i + 1} · EN PREPARACIÓN</span>
            <h3>{name}</h3>
            <p>{description}</p>
            <ArrowUpRight size={18} />
          </button>
        ))}
      </div>
    </section>
  );
}
export function FamilyOverview({ onFamily }: { onFamily: (family: string) => void }) {
  return (
    <div className="family-overview">
      <p className="eyebrow">FAMILIAS DE PRODUCTOS</p>
      <div className="home-family-grid">
        {shopFamilies.map((f, i) => (
          <button key={f} onClick={() => onFamily(f)}>
            <h3>{f}</h3>
            <p>{familyDescriptions[i]}</p>
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
export function SignatureProducts({
  products,
  onOpen,
}: {
  products: Product[];
  onOpen: (p: Product) => void;
}) {
  const explicit = products.filter((p) => p.visible && p.tags?.includes("Producto firma"));
  const selected = explicit.length
    ? explicit
    : products
        .filter(
          (p) =>
            p.visible &&
            ["Medovik", "Napoleón", "Pistacho y frambuesa"].includes(p.name) &&
            p.category === "Tartas clásicas",
        )
        .slice(0, 3);
  return (
    <section className="home-block wrap" id="firma">
      <p className="eyebrow">PRODUCTOS FIRMA · SELECCIÓN PROVISIONAL</p>
      <h2>
        Sabores que dejan <em>huella.</em>
      </h2>
      <p className="section-note">
        Una primera propuesta; la selección definitiva está por confirmar.
      </p>
      <div className="product-grid">
        {selected.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} onOpen={onOpen} />
        ))}
      </div>
      {!selected.length && (
        <p className="section-note">La selección firma se anunciará próximamente.</p>
      )}
    </section>
  );
}
export function Seasonal({
  products,
  onOpen,
  onFamily,
}: {
  products: Product[];
  onOpen: (p: Product) => void;
  onFamily: (f: string) => void;
}) {
  const selected = products.filter(
    (p) =>
      p.visible &&
      (p.tags?.includes("Temporada") ||
        familyOf(p) === "Colecciones de Temporada" ||
        collectionsOf(p).includes("Preludios")),
  );
  return (
    <section className="season-block" id="temporada">
      <div className="wrap">
        <p className="eyebrow">PRELUDIOS · TEMPORADA</p>
        <h2>
          Lo nuevo tiene su <em>momento.</em>
        </h2>
        <p className="section-note">
          Estamos preparando nuestras próximas creaciones. Sin fechas ni sabores definitivos
          todavía.
        </p>
        {selected.length > 0 && (
          <div className="product-grid">
            {selected.slice(0, 3).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onOpen={onOpen} />
            ))}
          </div>
        )}
        <button className="text-button" onClick={() => onFamily("Colecciones de Temporada")}>
          Explorar temporada <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
export function Celebrations({ onFamily }: { onFamily: (f: string) => void }) {
  return (
    <section className="home-block wrap celebration-block" id="celebraciones">
      <div>
        <p className="eyebrow">ENCARGOS Y CELEBRACIONES</p>
        <h2>
          Para compartir.
          <br />
          <em>Para recordar.</em>
        </h2>
      </div>
      <div>
        <p className="section-note">
          Tartas, formatos y surtidos para ocasiones especiales: una propuesta todavía en
          desarrollo.
        </p>
        <details>
          <summary>¿Cómo funcionarán los encargos?</summary>
          <p>
            Publicaremos tamaños, plazos, precios y capacidad cuando estén confirmados. Por ahora no
            aceptamos reservas ni anticipos.
          </p>
        </details>
        <button className="text-button" onClick={() => onFamily("Encargos y Celebraciones")}>
          Ver propuestas de celebración <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
export function Gallery() {
  return (
    <section className="home-block wrap" id="galeria">
      <p className="eyebrow">GALERÍA · PRÓXIMAMENTE EN INSTAGRAM</p>
      <h2>
        El detalle también <em>se saborea.</em>
      </h2>
      <p className="section-note">
        Imágenes de inspiración. Las fotos propias y la cuenta oficial se publicarán cuando estén
        listas.
      </p>
      <div className="home-gallery">
        {[
          ["medovik", "Tarta de miel"],
          ["macarons", "Macarons"],
          ["croissant", "Croissant"],
        ].map(([image, alt]) => (
          <figure key={image}>
            <img src={`/images/${image}.jpg`} alt={`Inspiración: ${alt}`} loading="lazy" />
            <figcaption>Imagen de inspiración</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
export function Newsletter() {
  const [message, setMessage] = useState(false);
  return (
    <section className="newsletter-block" id="newsletter">
      <div className="wrap">
        <p className="eyebrow">LAS PRÓXIMAS NOTAS</p>
        <h2>
          Algo dulce <em>está por llegar.</em>
        </h2>
        <p>Noticias de apertura y nuevas colecciones, próximamente.</p>
        <button className="button secondary" onClick={() => setMessage(true)}>
          Newsletter · próximamente <ArrowRight size={16} />
        </button>
        {message && (
          <output>La suscripción aún no está activa. No se ha recogido ningún email.</output>
        )}
      </div>
    </section>
  );
}
