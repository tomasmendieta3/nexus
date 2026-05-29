import { Card, Elevation, Tag, Intent } from "@blueprintjs/core";
import { Column, Table2, Cell, ColumnHeaderCell2 } from "@blueprintjs/table";
import { PRODUCTS, Product } from "../../data/mockData";

const COLUMNS = [
  { name: "Producto",          width: 210 },
  { name: "Tipo",              width: 110 },
  { name: "Costo Directo",     width: 130 },
  { name: "Costo Indirecto",   width: 130 },
  { name: "Costo Total",       width: 120 },
  { name: "Precio",            width: 100 },
  { name: "Margen %",          width: 110 },
];

function margenIntent(m: number): Intent {
  if (m >= 40) return Intent.SUCCESS;
  if (m >= 35) return Intent.WARNING;
  return Intent.DANGER;
}

const base: React.CSSProperties = {
  background: "#1c2127",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 13,
  color: "#d3d8de",
};

function renderCell(rowIndex: number, colIndex: number): JSX.Element {
  const p: Product = PRODUCTS[rowIndex];
  const cells: JSX.Element[] = [
    <Cell key="name" truncated={false}
      style={{ ...base, color: "#f6f7f9", fontWeight: 500 }}>
      {p.name}
    </Cell>,
    <Cell key="type" truncated={false} style={base}>
      <Tag minimal intent={p.type === "Producción" ? Intent.PRIMARY : Intent.SUCCESS}
        style={{ fontSize: 11 }}>
        {p.type}
      </Tag>
    </Cell>,
    <Cell key="cd" truncated={false}
      style={{ ...base, fontFamily: "monospace" }}>
      ${p.costoDirecto}
    </Cell>,
    <Cell key="ci" truncated={false}
      style={{ ...base, fontFamily: "monospace" }}>
      ${p.costoIndirecto}
    </Cell>,
    <Cell key="ct" truncated={false}
      style={{ ...base, fontFamily: "monospace", color: "#f6f7f9", fontWeight: 600 }}>
      ${p.costoTotal}
    </Cell>,
    <Cell key="pr" truncated={false}
      style={{ ...base, fontFamily: "monospace", color: "#32a467" }}>
      ${p.precio}
    </Cell>,
    <Cell key="mg" truncated={false} style={base}>
      <Tag intent={margenIntent(p.margen)} minimal
        style={{ fontFamily: "monospace", fontSize: 12 }}>
        {p.margen.toFixed(1)}%
      </Tag>
    </Cell>,
  ];
  return cells[colIndex];
}

export default function ProductTable() {
  const headerRenderer = (name: string) => (
    <ColumnHeaderCell2
      name={name}
      nameRenderer={() => (
        <div
          style={{
            width: "100%",
            textAlign: "center",
            fontSize: 11,
            fontWeight: 600,
            color: "#8f99a8",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            padding: "0 4px",
          }}
        >
          {name}
        </div>
      )}
      style={{ background: "#252a31" }}
    />
  );

  return (
    <Card
      elevation={Elevation.ONE}
      style={{ background: "#252a31", border: "1px solid #2d333d", padding: 0, overflow: "hidden" }}
    >
      <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #2d333d" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#f6f7f9" }}>
          Productos — Resumen de Costeo
        </span>
        <span style={{ fontSize: 12, color: "#8f99a8", marginLeft: 8 }}>
          {PRODUCTS.length} productos activos
        </span>
      </div>
      <div className="table-wrapper">
        <Table2
          numRows={PRODUCTS.length}
          columnWidths={COLUMNS.map((c) => c.width)}
          rowHeights={Array(PRODUCTS.length).fill(44)}
          enableRowHeader={false}
          enableColumnResizing
          enableRowResizing={false}
          cellRendererDependencies={[]}
        >
          {COLUMNS.map((col, ci) => (
            <Column
              key={col.name}
              name={col.name}
              columnHeaderCellRenderer={() => headerRenderer(col.name)}
              cellRenderer={(ri) => renderCell(ri, ci)}
            />
          ))}
        </Table2>
      </div>
    </Card>
  );
}
