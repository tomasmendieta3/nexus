import { Card, Elevation, Icon } from "@blueprintjs/core";
import { KPIS } from "../../data/mockData";

interface KPIConfig {
  label: string;
  value: string;
  sub: string;
  colorClass: string;
  icon: string;
  trend: string;
  trendUp: boolean;
}

const KPI_CONFIGS: KPIConfig[] = [
  {
    label: "Costo Promedio / Unidad",
    value: `$${KPIS.costoPromedio.toFixed(1)}`,
    sub: "Promedio ponderado todos los productos",
    colorClass: "blue",
    icon: "dollar",
    trend: "+2.3% vs mes anterior",
    trendUp: false,
  },
  {
    label: "Margen Bruto Estimado",
    value: `${KPIS.margenBruto}%`,
    sub: "Sobre precio de venta promedio",
    colorClass: "green",
    icon: "trending-up",
    trend: "+0.8% vs mes anterior",
    trendUp: true,
  },
  {
    label: "Lotes Activos",
    value: `${KPIS.lotesActivos}`,
    sub: "En proceso de producción",
    colorClass: "amber",
    icon: "layers",
    trend: "3 próximos a cerrar",
    trendUp: true,
  },
  {
    label: "Productos en Seguimiento",
    value: `${KPIS.productosEnSeguimiento}`,
    sub: "Con costeo actualizado",
    colorClass: "violet",
    icon: "eye-open",
    trend: "Actualizado hoy",
    trendUp: true,
  },
];

export default function KPICards() {
  return (
    <div className="kpi-grid">
      {KPI_CONFIGS.map((kpi) => (
        <Card
          key={kpi.label}
          elevation={Elevation.ONE}
          className="kpi-card"
          style={{ background: "#252a31", border: "1px solid #2d333d" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="kpi-label">{kpi.label}</span>
            <Icon
              icon={kpi.icon as any}
              size={14}
              color="#8f99a8"
            />
          </div>
          <div className={`kpi-value ${kpi.colorClass}`}>{kpi.value}</div>
          <div className="kpi-sub">{kpi.sub}</div>
          <div
            style={{
              fontSize: 11,
              color: kpi.trendUp ? "#32a467" : "#e76a6e",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Icon icon={kpi.trendUp ? "arrow-up" : "arrow-down"} size={10} />
            {kpi.trend}
          </div>
        </Card>
      ))}
    </div>
  );
}
