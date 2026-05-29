import { Card, Elevation, Tag, Intent, Button } from "@blueprintjs/core";
import { PRODUCTS } from "../data/mockData";

function margenIntent(m: number): Intent {
  if (m >= 40) return Intent.SUCCESS;
  if (m >= 35) return Intent.WARNING;
  return Intent.DANGER;
}

export default function ProductosSection() {
  const categorias = [...new Set(PRODUCTS.map((p) => p.categoria))];

  return (
    <div>
      <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2>Productos</h2>
          <p>Catálogo completo con breakdown de costos por unidad</p>
        </div>
        <Button icon="add" intent={Intent.PRIMARY} text="Nuevo producto" />
      </div>

      {categorias.map((cat) => (
        <div key={cat} style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#8f99a8",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: 12,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {cat}
            <span style={{ color: "#2d333d", fontWeight: 400 }}>
              ({PRODUCTS.filter((p) => p.categoria === cat).length})
            </span>
          </div>

          <div className="productos-grid">
            {PRODUCTS.filter((p) => p.categoria === cat).map((p) => (
              <Card
                key={p.id}
                elevation={Elevation.ONE}
                interactive
                style={{
                  background: "#252a31",
                  border: "1px solid #2d333d",
                  transition: "border-color 0.15s",
                }}
              >
                <div className="producto-card-header">
                  <div>
                    <div className="producto-name">{p.name}</div>
                    <div className="producto-cat">{p.categoria}</div>
                  </div>
                  <Tag
                    minimal
                    intent={p.type === "Producción" ? Intent.PRIMARY : Intent.SUCCESS}
                    style={{ fontSize: 10, flexShrink: 0 }}
                  >
                    {p.type}
                  </Tag>
                </div>

                <div className="cost-breakdown">
                  {[
                    { label: "Costo Directo", value: `$${p.costoDirecto}` },
                    { label: "Costo Indirecto", value: `$${p.costoIndirecto}` },
                  ].map((row) => (
                    <div key={row.label} className="cost-row">
                      <span>{row.label}</span>
                      <span>{row.value}</span>
                    </div>
                  ))}
                  <div className="cost-row total">
                    <span>Costo Total</span>
                    <span>${p.costoTotal}</span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 12,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#8f99a8" }}>
                    Precio: <span style={{ color: "#32a467", fontFamily: "monospace" }}>${p.precio}</span>
                  </span>
                  <Tag intent={margenIntent(p.margen)} style={{ fontFamily: "monospace", fontSize: 12 }}>
                    {p.margen.toFixed(1)}%
                  </Tag>
                </div>

                <div className="margen-bar-bg">
                  <div
                    className="margen-bar-fill"
                    style={{
                      width: `${p.margen}%`,
                      background: p.margen >= 40 ? "#32a467" : p.margen >= 35 ? "#ec9a3c" : "#e76a6e",
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
