import { ArrowUpRight, Music2 } from "lucide-react";
import { familyOf, flavorsOf } from "../lib/architecture";
import type { Product } from "../lib/catalog";
export function ProductCard({
  product: p,
  index = 0,
  onOpen,
}: {
  product: Product;
  index?: number;
  onOpen: (p: Product) => void;
}) {
  const price =
    p.price === null
      ? "Desde: precio por confirmar"
      : `Desde ${new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(p.price)} · borrador`;
  return (
    <article className="product-card">
      <button
        className={`product-photo tone-${index % 4}`}
        aria-label={`Ver ${p.name}`}
        onClick={() => onOpen(p)}
      >
        {p.image ? (
          <>
            <img src={p.image} alt={`Inspiración visual para ${p.name}`} loading="lazy" />
            <span className="photo-label">Imagen de inspiración</span>
          </>
        ) : (
          <div className="art-placeholder">
            <Music2 size={44} strokeWidth={0.7} />
            <span>
              Una nueva creación
              <br />
              está en camino
            </span>
          </div>
        )}
        <span className="product-arrow">
          <ArrowUpRight size={19} />
        </span>
      </button>
      <div className="product-info">
        <span className="eyebrow">{familyOf(p)}</span>
        <h3>{p.name}</h3>
        <p className="product-flavors">{flavorsOf(p) || "Sabores por definir"}</p>
        <div className="product-meta">
          <span>{price}</span>
          <span>Provisional</span>
        </div>
        {!!p.tags?.length && (
          <div className="product-tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}
        <button className="text-button" onClick={() => onOpen(p)}>
          Ver producto <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}
