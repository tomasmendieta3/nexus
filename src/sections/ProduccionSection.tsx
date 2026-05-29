import { Callout, Intent } from "@blueprintjs/core";
import LoteForm from "../components/produccion/LoteForm";
import CostTree from "../components/produccion/CostTree";

export default function ProduccionSection() {
  return (
    <div>
      <div className="section-header">
        <h2>Producción Propia</h2>
        <p>Carga de lotes y árbol de costos — mermeladas, salsas, dulce de leche</p>
      </div>

      <Callout
        intent={Intent.PRIMARY}
        icon="info-sign"
        style={{ marginBottom: 20, background: "#1e2a3a", border: "1px solid #2965cc33" }}
      >
        El flujo de costeo aplica: <strong>Costos Directos → + Indirectos Productivos → + Indirectos Totales</strong>.
        Los ajustes por mermas y HHEE se suman al costo directo unitario antes de imputar indirectos.
      </Callout>

      <div className="produccion-layout">
        <LoteForm />
        <CostTree />
      </div>
    </div>
  );
}
