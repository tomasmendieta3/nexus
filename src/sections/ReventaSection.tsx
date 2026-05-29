import { Card, Elevation, Tag, Intent } from "@blueprintjs/core";
import ReventaFlow from "../components/reventa/ReventaFlow";
import { PRODUCTS } from "../data/mockData";

const reventaProducts = PRODUCTS.filter((p) => p.type === "Reventa");

export default function ReventaSection() {
  return (
    <div>
      <div className="section-header">
        <h2>Reventa</h2>
        <p>Costeo de productos de terceros — legumbres, salsas y otros</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, alignItems: "start" }}>
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#8f99a8",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: 12,
            }}
          >
            Flujo de costeo — Reventa
          </div>
          <ReventaFlow />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#8f99a8",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: 0,
            }}
          >
            Productos de Reventa Activos
          </div>
          {reventaProducts.map((p) => (
            <Card
              key={p.id}
              elevation={Elevation.ONE}
              style={{ background: "#252a31", border: "1px solid #2d333d", padding: "12px 14px" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#f6f7f9" }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "#8f99a8", marginTop: 2 }}>{p.categoria}</div>
                </div>
                <Tag minimal intent={Intent.SUCCESS} style={{ fontSize: 11 }}>
                  {p.margen.toFixed(1)}% margen
                </Tag>
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 10, fontSize: 12 }}>
                <div>
                  <div style={{ color: "#8f99a8" }}>Costo total</div>
                  <div style={{ color: "#f6f7f9", fontFamily: "monospace", fontWeight: 600 }}>
                    ${p.costoTotal}
                  </div>
                </div>
                <div>
                  <div style={{ color: "#8f99a8" }}>Precio venta</div>
                  <div style={{ color: "#32a467", fontFamily: "monospace", fontWeight: 600 }}>
                    ${p.precio}
                  </div>
                </div>
                <div>
                  <div style={{ color: "#8f99a8" }}>Costo directo</div>
                  <div style={{ color: "#d3d8de", fontFamily: "monospace" }}>
                    ${p.costoDirecto}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
