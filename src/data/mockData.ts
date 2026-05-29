export type ProductType = "Producción" | "Reventa";
export type Section = "dashboard" | "produccion" | "reventa" | "productos";

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  categoria: string;
  costoDirecto: number;
  costoIndirecto: number;
  costoTotal: number;
  precio: number;
  margen: number;
}

export interface Consultor {
  area: string;
  color: string;
  nombres: string[];
}

export interface CostNode {
  id: number;
  label: string;
  icon?: string;
  value?: string;
  isExpanded?: boolean;
  childNodes?: CostNode[];
}

export const USUARIOS = ["Hugo", "Santiago", "Sebastián", "Dirección", "Juan"];

export const PRODUCTS: Product[] = [
  {
    id: "mp-frutilla",
    name: "Mermelada de Frutilla",
    type: "Producción",
    categoria: "Mermeladas",
    costoDirecto: 120,
    costoIndirecto: 45,
    costoTotal: 165,
    precio: 280,
    margen: 41.1,
  },
  {
    id: "mp-durazno",
    name: "Mermelada de Durazno",
    type: "Producción",
    categoria: "Mermeladas",
    costoDirecto: 130,
    costoIndirecto: 48,
    costoTotal: 178,
    precio: 290,
    margen: 38.6,
  },
  {
    id: "st-clasica",
    name: "Salsa de Tomate Clásica",
    type: "Producción",
    categoria: "Salsas",
    costoDirecto: 85,
    costoIndirecto: 32,
    costoTotal: 117,
    precio: 195,
    margen: 40.0,
  },
  {
    id: "st-chimichurri",
    name: "Salsa Chimichurri",
    type: "Reventa",
    categoria: "Salsas",
    costoDirecto: 75,
    costoIndirecto: 15,
    costoTotal: 90,
    precio: 145,
    margen: 37.9,
  },
  {
    id: "le-garbanzo",
    name: "Garbanzos Enlatados",
    type: "Reventa",
    categoria: "Legumbres",
    costoDirecto: 95,
    costoIndirecto: 18,
    costoTotal: 113,
    precio: 175,
    margen: 35.4,
  },
  {
    id: "le-lentejas",
    name: "Lentejas Enlatadas",
    type: "Reventa",
    categoria: "Legumbres",
    costoDirecto: 78,
    costoIndirecto: 15,
    costoTotal: 93,
    precio: 148,
    margen: 37.2,
  },
  {
    id: "dl-clasico",
    name: "Dulce de Leche Clásico",
    type: "Producción",
    categoria: "Dulces",
    costoDirecto: 145,
    costoIndirecto: 55,
    costoTotal: 200,
    precio: 340,
    margen: 41.2,
  },
  {
    id: "dl-repostero",
    name: "Dulce de Leche Repostero",
    type: "Producción",
    categoria: "Dulces",
    costoDirecto: 158,
    costoIndirecto: 60,
    costoTotal: 218,
    precio: 370,
    margen: 41.1,
  },
];

export const KPIS = {
  costoPromedio: 147.0,
  margenBruto: 39.1,
  lotesActivos: 8,
  productosEnSeguimiento: 12,
};

export const CONSULTORES: Consultor[] = [
  {
    area: "Producción & Costos",
    color: "#2965CC",
    nombres: ["Hugo García", "Santiago Pérez"],
  },
  {
    area: "Finanzas & Auditoría",
    color: "#00A396",
    nombres: ["Sebastián Torres"],
  },
  {
    area: "Dirección General",
    color: "#A82A2A",
    nombres: ["Juan Martínez"],
  },
  {
    area: "Operaciones",
    color: "#7157D9",
    nombres: ["Dirección Ejecutiva"],
  },
];

export const COST_TREE_NODES: CostNode[] = [
  {
    id: 0,
    label: "Costos Directos",
    isExpanded: true,
    childNodes: [
      { id: 1, label: "Materia Prima", value: "$120/u", icon: "cube" },
      { id: 2, label: "MOD (Mano de Obra Directa)", value: "$35/u", icon: "people" },
      { id: 3, label: "Mermas (5%)", value: "+$8/u", icon: "warning-sign" },
      { id: 4, label: "Reprocesos", value: "+$4/u", icon: "refresh" },
      { id: 5, label: "Ajuste HHEE", value: "+$3/u", icon: "time" },
    ],
  },
  {
    id: 10,
    label: "+ Indirectos Productivos",
    isExpanded: true,
    childNodes: [
      { id: 11, label: "Energía & Servicios", value: "$18/u", icon: "flash" },
      { id: 12, label: "Mantenimiento planta", value: "$12/u", icon: "build" },
      { id: 13, label: "Amortización equipos", value: "$15/u", icon: "timeline-bar-chart" },
    ],
  },
  {
    id: 20,
    label: "+ Indirectos Totales",
    isExpanded: true,
    childNodes: [
      { id: 21, label: "Administración y Ventas", value: "$22/u", icon: "office" },
      { id: 22, label: "Financieros", value: "$8/u", icon: "bank-account" },
      { id: 23, label: "Distribución", value: "$15/u", icon: "truck" },
    ],
  },
];

export const REVENTA_FLOW = [
  {
    step: 1,
    label: "Costo de Adquisición",
    icon: "shopping-cart",
    color: "#2965CC",
    items: [
      { label: "Precio proveedor", value: "$85/u" },
      { label: "Flete & logística", value: "$8/u" },
      { label: "Almacenamiento", value: "$5/u" },
    ],
    subtotal: "$98/u",
  },
  {
    step: 2,
    label: "+ Mermas & Ajustes",
    icon: "warning-sign",
    color: "#D9822B",
    items: [
      { label: "Merma por manipuleo (3%)", value: "+$3/u" },
      { label: "Roturas estimadas", value: "+$2/u" },
    ],
    subtotal: "$103/u",
  },
  {
    step: 3,
    label: "= Costos Directos",
    icon: "equals",
    color: "#00A396",
    items: [
      { label: "Subtotal directo", value: "$103/u" },
    ],
    subtotal: "$103/u",
  },
  {
    step: 4,
    label: "+ Costos Indirectos",
    icon: "plus",
    color: "#7157D9",
    items: [
      { label: "Administración asignada", value: "$10/u" },
      { label: "Comercialización", value: "$8/u" },
    ],
    subtotal: "$121/u",
  },
];
