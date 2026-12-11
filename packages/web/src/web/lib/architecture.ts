import type { Product } from "./catalog";
export const shopFamilies = [
  "Tartas y Entremets",
  "Pastelería Individual",
  "Macarons y Pequeños Dulces",
  "Bollería y Desayuno",
  "Salado",
  "Café y Bebidas",
  "Colecciones de Temporada",
  "Encargos y Celebraciones",
];
export const productTags = [
  "Vegano",
  "Vegetariano",
  "Sin alcohol",
  "Frutos secos",
  "Temporada",
  "Desayuno",
  "Salado",
  "Dulce",
  "Edición limitada",
  "Producto firma",
];
export const brandCollections = ["Sinfonías", "Notas", "Acordes", "Preludios"];
export const subcategories: Record<string, string[]> = {
  "Tartas y Entremets": ["Tartas enteras", "Mini tartas", "Entremets", "Cheesecakes"],
  "Pastelería Individual": [
    "Éclairs",
    "Tartaletas",
    "Milhojas",
    "Postres individuales",
    "Tiramisú",
    "Cupcakes",
  ],
  "Macarons y Pequeños Dulces": ["Macarons", "Cookies", "Brownies", "Otros pequeños dulces"],
  "Bollería y Desayuno": [
    "Croissants",
    "Brioches",
    "Rolls",
    "Tostadas",
    "Muffins",
    "Bowls y granolas",
    "Otros bollos",
  ],
  Salado: [
    "Quiches",
    "Focaccias",
    "Sándwiches",
    "Tostadas saladas",
    "Qutab",
    "Blinchiki",
    "Otros salados",
  ],
  "Café y Bebidas": ["Café", "Bebidas modernas"],
  "Colecciones de Temporada": ["Novedades", "Ediciones de temporada"],
  "Encargos y Celebraciones": [
    "Tartas de celebración",
    "Cajas y surtidos",
    "Encargos personalizados",
  ],
};
export function familyOf(p: Product): string {
  if (p.family && shopFamilies.includes(p.family)) return p.family;
  if (
    /Entremets/.test(p.name) ||
    ["Tartas clásicas", "Mini tartas", "Cheesecakes", "Tartas"].includes(p.category)
  )
    return shopFamilies[0];
  if (
    /Muffin|Healthy bowls|Granolas/.test(p.name) ||
    ["Bollería", "Desayunos"].includes(p.category)
  )
    return shopFamilies[3];
  if (
    /Macarons|Cookies|Brownies/.test(p.name) ||
    p.category === "Cookies y pequeños dulces" ||
    p.category === "Macarons"
  )
    return shopFamilies[2];
  if (
    [
      "Individuales",
      "Tiramisú",
      "Pastelería individual",
      "Cupcakes y muffins",
      "Pequeños dulces",
    ].includes(p.category)
  )
    return shopFamilies[1];
  if (p.category === "Salado") return shopFamilies[4];
  if (p.category === "Café y bebidas") return shopFamilies[5];
  return shopFamilies.includes(p.category) ? p.category : shopFamilies[1];
}
export function subcategoryOf(p: Product): string {
  if (p.subcategory) return p.subcategory;
  if (p.category === "Tartas clásicas") return "Tartas enteras";
  if (p.category === "Mini tartas") return "Mini tartas";
  if (p.category === "Cheesecakes") return "Cheesecakes";
  if (p.category === "Tiramisú") return "Tiramisú";
  if (/Entremets/.test(p.name)) return "Entremets";
  if (/Éclairs/.test(p.name)) return "Éclairs";
  if (/Muffin/.test(p.name)) return "Muffins";
  if (/Granolas|Healthy/.test(p.name)) return "Bowls y granolas";
  if (p.name === "Macarons") return "Macarons";
  if (p.name === "Cookies") return "Cookies";
  if (/Brownies/.test(p.name)) return "Brownies";
  if (p.name === "Croissant") return "Croissants";
  if (/Qutab/.test(p.name)) return "Qutab";
  if (/Blinchiki/.test(p.name)) return "Blinchiki";
  if (p.name === "Tostadas") return "Por definir";
  if (/Espresso|Latte|Cappuccino/.test(p.name)) return "Café";
  return "Por definir";
}
export function flavorsOf(p: Product): string {
  if (p.flavors !== undefined) return p.flavors;
  const known: Record<string, string> = {
    "Fresa y vainilla": "Fresa · vainilla",
    "Pistacho y frambuesa": "Pistacho · frambuesa",
    "Matilda · chocolate y caramelo": "Chocolate · caramelo",
    "Chocolate y cacahuete (Snikers)": "Chocolate · cacahuete",
    "Mango y maracuyá": "Mango · maracuyá",
  };
  return known[p.name] || "";
}
export function collectionsOf(p: Product): string[] {
  if (p.collections) return p.collections;
  const result: string[] = [];
  if (familyOf(p) === shopFamilies[0]) result.push("Sinfonías");
  if (familyOf(p) === shopFamilies[1]) result.push("Notas");
  if (/Fresa y vainilla|Pistacho y frambuesa|Mango y maracuyá|chocolate y caramelo/.test(p.name))
    result.push("Acordes");
  return result;
}

export const familyDescriptions = [
  "Tartas enteras, mini tartas y creaciones de autor.",
  "Éclairs, tartaletas, milhojas y postres individuales.",
  "Macarons, cookies y pequeños momentos dulces.",
  "Croissants, bollos y propuestas para empezar el día.",
  "Recetas y rellenos todavía en desarrollo.",
  "Café y bebidas para acompañar tu pausa.",
  "Novedades y creaciones de temporada, por definir.",
  "Para compartir y celebrar; formatos por definir.",
];
