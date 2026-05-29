import { useState } from "react";
import {
  Card,
  Elevation,
  FormGroup,
  HTMLSelect,
  NumericInput,
  Button,
  Intent,
  Callout,
  Divider,
} from "@blueprintjs/core";
import { PRODUCTS } from "../../data/mockData";

const RECETAS = [
  "Receta Base v1",
  "Receta Artesanal v2",
  "Receta Industrial v3",
  "Receta Export v1",
];

export default function LoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [producto, setProducto] = useState(PRODUCTS[0].name);
  const [receta, setReceta] = useState(RECETAS[0]);
  const [mermas, setMermas] = useState(5);
  const [reprocesos, setReprocesos] = useState(2);
  const [ajusteHHEE, setAjusteHHEE] = useState(3);
  const [cantidad, setCantidad] = useState(500);

  const handleSubmit = () => setSubmitted(true);
  const handleReset = () => setSubmitted(false);

  if (submitted) {
    return (
      <Card
        elevation={Elevation.ONE}
        style={{ background: "#252a31", border: "1px solid #2d333d" }}
      >
        <Callout intent={Intent.SUCCESS} icon="tick-circle" title="Lote registrado">
          El lote de <strong>{producto}</strong> ({cantidad} unidades) fue cargado
          correctamente con los ajustes indicados.
        </Callout>
        <Button
          minimal
          intent={Intent.PRIMARY}
          icon="arrow-left"
          text="Cargar nuevo lote"
          onClick={handleReset}
          style={{ marginTop: 16 }}
        />
      </Card>
    );
  }

  return (
    <Card
      elevation={Elevation.ONE}
      style={{ background: "#252a31", border: "1px solid #2d333d", padding: 0, overflow: "hidden" }}
    >
      <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #2d333d" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#f6f7f9" }}>
          Carga de Lote
        </span>
        <span style={{ fontSize: 12, color: "#8f99a8", marginLeft: 8 }}>
          Producción Propia
        </span>
      </div>

      <div style={{ padding: 16 }}>
        <FormGroup label="Producto" labelInfo="(requerido)">
          <HTMLSelect
            fill
            value={producto}
            onChange={(e) => setProducto(e.target.value)}
            options={PRODUCTS.filter((p) => p.type === "Producción").map((p) => p.name)}
          />
        </FormGroup>

        <FormGroup label="Receta / MOD">
          <HTMLSelect
            fill
            value={receta}
            onChange={(e) => setReceta(e.target.value)}
            options={RECETAS}
          />
        </FormGroup>

        <FormGroup label="Cantidad de unidades">
          <NumericInput
            fill
            value={cantidad}
            onValueChange={(v) => setCantidad(v)}
            min={1}
            stepSize={50}
            placeholder="500"
            leftIcon="cube"
          />
        </FormGroup>

        <Divider style={{ borderColor: "#2d333d", margin: "12px 0" }} />

        <div style={{ fontSize: 12, fontWeight: 600, color: "#8f99a8", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Ajustes de costo
        </div>

        <FormGroup
          label="Mermas (%)"
          helperText="Pérdida estimada en proceso productivo"
        >
          <NumericInput
            fill
            value={mermas}
            onValueChange={(v) => setMermas(v)}
            min={0}
            max={30}
            stepSize={0.5}
            leftIcon="warning-sign"
            rightElement={
              <span style={{ padding: "0 10px", lineHeight: "30px", color: "#8f99a8", fontSize: 13 }}>
                %
              </span>
            }
          />
        </FormGroup>

        <FormGroup
          label="Reprocesos (%)"
          helperText="Unidades que requieren re-elaboración"
        >
          <NumericInput
            fill
            value={reprocesos}
            onValueChange={(v) => setReprocesos(v)}
            min={0}
            max={20}
            stepSize={0.5}
            leftIcon="refresh"
            rightElement={
              <span style={{ padding: "0 10px", lineHeight: "30px", color: "#8f99a8", fontSize: 13 }}>
                %
              </span>
            }
          />
        </FormGroup>

        <FormGroup
          label="Ajuste HHEE ($)"
          helperText="Costo adicional por horas extra de MOD"
        >
          <NumericInput
            fill
            value={ajusteHHEE}
            onValueChange={(v) => setAjusteHHEE(v)}
            min={0}
            stepSize={0.5}
            leftIcon="time"
            leftElement={
              <span style={{ padding: "0 10px", lineHeight: "30px", color: "#8f99a8", fontSize: 13 }}>
                $
              </span>
            }
          />
        </FormGroup>

        <div
          style={{
            background: "#1c2127",
            border: "1px solid #2d333d",
            borderRadius: 4,
            padding: "10px 12px",
            marginBottom: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#8f99a8", marginBottom: 6 }}>IMPACTO ESTIMADO</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#8f99a8" }}>Ajuste por mermas:</span>
            <span style={{ color: "#ec9a3c", fontFamily: "monospace" }}>
              +${((PRODUCTS.find((p) => p.name === producto)?.costoDirecto ?? 120) * mermas / 100).toFixed(2)}/u
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 4 }}>
            <span style={{ color: "#8f99a8" }}>Ajuste HHEE total:</span>
            <span style={{ color: "#ec9a3c", fontFamily: "monospace" }}>
              +${(ajusteHHEE * cantidad).toFixed(0)} (lote)
            </span>
          </div>
        </div>

        <Button
          intent={Intent.PRIMARY}
          text="Registrar Lote"
          icon="add"
          fill
          onClick={handleSubmit}
          large
        />
      </div>
    </Card>
  );
}
