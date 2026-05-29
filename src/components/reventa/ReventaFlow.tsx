import { Card, Elevation, Icon, Tag, Intent } from "@blueprintjs/core";
import { REVENTA_FLOW } from "../../data/mockData";

export default function ReventaFlow() {
  return (
    <div style={{ maxWidth: 700 }}>
      <div className="reventa-flow">
        {REVENTA_FLOW.map((step, idx) => (
          <div key={step.step} className="flow-step">
            <div className="flow-step-connector">
              <div
                className="flow-step-dot"
                style={{ background: step.color + "22", border: `2px solid ${step.color}` }}
              >
                <Icon icon={step.icon as any} size={16} color={step.color} />
              </div>
              {idx < REVENTA_FLOW.length - 1 && <div className="flow-step-line" />}
            </div>

            <Card
              elevation={Elevation.ONE}
              className="flow-step-card"
              style={{
                background: "#252a31",
                border: `1px solid ${step.color}33`,
                padding: "12px 16px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: step.color }}>
                  {step.label}
                </span>
                <Tag minimal style={{ fontFamily: "monospace", fontSize: 12, color: step.color, background: step.color + "22" }}>
                  {step.subtotal}
                </Tag>
              </div>

              <div className="flow-items">
                {step.items.map((item) => (
                  <div key={item.label} className="flow-item-row">
                    <span>{item.label}</span>
                    <span style={{ color: "#f6f7f9", fontFamily: "monospace" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>

      <Card
        elevation={Elevation.ONE}
        style={{
          background: "#252a31",
          border: "1px solid #32a467",
          marginTop: 8,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon icon="tick-circle" color="#32a467" size={20} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#32a467" }}>
                Costo Total de Reventa
              </div>
              <div style={{ fontSize: 12, color: "#8f99a8" }}>
                Incluye directo + indirectos + mermas
              </div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#32a467", fontFamily: "monospace" }}>
              $121/u
            </div>
            <div style={{ fontSize: 12, color: "#8f99a8" }}>
              Precio sugerido: $175/u → <span style={{ color: "#32a467" }}>Margen 30.9%</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
