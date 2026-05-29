import { Card, Elevation, Divider } from "@blueprintjs/core";
import { CONSULTORES } from "../../data/mockData";

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function ConsultoresPanel() {
  return (
    <Card
      elevation={Elevation.ONE}
      style={{
        background: "#252a31",
        border: "1px solid #2d333d",
        padding: 0,
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #2d333d" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#f6f7f9" }}>
          Equipo Asignado
        </span>
      </div>

      <div style={{ padding: "12px 16px" }}>
        {CONSULTORES.map((grupo, gi) => (
          <div key={grupo.area} className="consultor-area">
            <div className="consultor-area-title" style={{ color: grupo.color }}>
              {grupo.area}
            </div>
            {grupo.nombres.map((nombre) => (
              <div key={nombre} className="consultor-name">
                <div
                  className="consultor-avatar"
                  style={{ background: grupo.color + "33", color: grupo.color, border: `1px solid ${grupo.color}44` }}
                >
                  {initials(nombre)}
                </div>
                {nombre}
              </div>
            ))}
            {gi < CONSULTORES.length - 1 && (
              <Divider style={{ margin: "12px 0", borderColor: "#2d333d" }} />
            )}
          </div>
        ))}

        <div
          style={{
            marginTop: 16,
            padding: "10px 12px",
            background: "#1c2127",
            borderRadius: 4,
            border: "1px solid #2d333d",
          }}
        >
          <div style={{ fontSize: 11, color: "#8f99a8", marginBottom: 4 }}>PERÍODO ACTIVO</div>
          <div style={{ fontSize: 13, color: "#f6f7f9", fontWeight: 500 }}>
            Mayo 2026 — Lote Q2
          </div>
          <div style={{ fontSize: 12, color: "#8f99a8", marginTop: 2 }}>
            Cierre estimado: 30/06/2026
          </div>
        </div>
      </div>
    </Card>
  );
}
