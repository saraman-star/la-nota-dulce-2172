import { productImages } from "./product-images";

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number | null;
  format: string;
  allergens: string;
  note: string;
  visible: boolean;
  image?: string;
  family?: string;
  subcategory?: string;
  flavors?: string;
  tags?: string[];
  collections?: string[];
};
const groups: [string, string[]][] = [
  [
    "Tartas clásicas",
    [
      "Napoleón",
      "Skazka",
      "Medovik",
      "Kievskiy",
      "Ptichye moloko",
      "Ópera",
      "Fresa y vainilla",
      "Pistacho y frambuesa",
      "Matilda · chocolate y caramelo",
      "Rafaelo",
      "Karpatka",
    ],
  ],
  [
    "Mini tartas",
    ["Pyanaya sliva", "Medovik", "Napoleón", "Fresa y vainilla", "Pistacho y frambuesa"],
  ],
  [
    "Individuales",
    ["Chocolate y cacahuete (Snikers)", "Paris-Brest", "Macaron de frambuesa · iri"],
  ],
  ["Cheesecakes", ["Clásica", "Mango y maracuyá", "Pistacho", "Caramelo"]],
  ["Tiramisú", ["Clásico", "Limón"]],
  [
    "Pequeños dulces",
    [
      "Brownies · sabores de temporada",
      "Perojnalar",
      "Éclairs · sabores de temporada",
      "Macarons",
      "Cookies",
      "Entremets · colección moderna",
    ],
  ],
  [
    "Cupcakes y muffins",
    [
      "Muffin de almendra y arándanos",
      "Muffin red velvet y frambuesa",
      "Muffin de chocolate",
      "Cupcakes decorados",
    ],
  ],
  ["Bollería", ["Bulkalar", "Croissant", "Milfoil", "Rosas", "Makoviy"]],
  [
    "Salado",
    [
      "Qutab · carne (Etli)",
      "Qutab · hierbas (Goylu)",
      "Qutab · queso (Pendirli)",
      "Tostadas",
      "Blinchiki · carne (Etli)",
      "Blinchiki · requesón (Tvoroqlu)",
      "Blinchiki · hígado (Ciyərli)",
      "Blinchiki · pollo (Toyuqlu)",
      "Healthy bowls",
      "Granolas variadas",
    ],
  ],
  [
    "Café y bebidas",
    ["Espresso", "Cappuccino", "Latte", "Bebidas modernas · selección por definir"],
  ],
];
export const categories = ["Todo", ...groups.map((g) => g[0])];
const descriptions: Record<string, string> = {
  Medovik:
    "Un clásico de capas delicadas y miel. Una de las inspiraciones de nuestra futura colección.",
  Napoleón: "El encanto del hojaldre, capa a capa. Un clásico que queremos compartir contigo.",
  "Paris-Brest": "La elegancia de la pastelería francesa en un pequeño momento de placer.",
  Macarons: "Pequeños, delicados y llenos de color. Sabores y cajas por definir.",
  Karpatka: "Un clásico de la tradición polaca que tendrá su lugar en nuestra colección.",
};
export const initialProducts: Product[] = groups.flatMap(([category, names], g) =>
  names.map((name, i) => ({
    id: `p-${g}-${i}`,
    name,
    category,
    description:
      descriptions[name] ||
      "Una propuesta para nuestra futura carta. Estamos afinando la receta, el formato y todos sus detalles.",
    price: null,
    format: "",
    allergens: "",
    note: /Perojnalar|Bulkalar|Milfoil|Rosas|Makoviy|iri|Pyanaya|Rafaelo|Matilda|Snikers/.test(name)
      ? "Nombre, traducción y receta pendientes de confirmar con la propietaria."
      : "",
    visible: true,
    image: productImages[`p-${g}-${i}`],
  })),
);
// Solo completa fotos ausentes: conserva IDs, recetas, precios y fotos personalizadas.
export function withProductImages(products: Product[]): Product[] {
  return products.map((p) => ({
    ...p,
    image: p.image?.trim() || productImages[p.id],
  }));
}
export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem("lnd-products");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        Array.isArray(parsed) &&
        parsed.every((p) => typeof p.id === "string" && typeof p.name === "string")
      )
        return withProductImages(parsed);
    }
  } catch {
    /* defaults */
  }
  return initialProducts;
}
export function downloadJson(name: string, data: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
