import { useState } from "react";
import { Card, Elevation, Tree, TreeNodeInfo, Icon } from "@blueprintjs/core";
import { COST_TREE_NODES, CostNode } from "../../data/mockData";

function buildTreeNodes(nodes: CostNode[]): TreeNodeInfo[] {
  return nodes.map((n) => ({
    id: n.id,
    label: (
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        <span style={{ flex: 1, color: "#d3d8de" }}>{n.label}</span>
        {n.value && (
          <span style={{ fontSize: 12, fontWeight: 600, color: "#4c90f0", paddingRight: 8 }}>
            {n.value}
          </span>
        )}
      </div>
    ),
    icon: n.icon ? (
      <Icon icon={n.icon as any} size={14} color="#8f99a8" style={{ marginRight: 6 }} />
    ) : undefined,
    isExpanded: n.isExpanded,
    childNodes: n.childNodes ? buildTreeNodes(n.childNodes) : undefined,
    hasCaret: !!n.childNodes?.length,
  }));
}

const SUMMARY_ROWS = [
  { label: "Costos Directos", value: "$170/u", color: "#4c90f0" },
  { label: "+ Indirectos Productivos", value: "$45/u", color: "#9881f3" },
  { label: "+ Indirectos Totales", value: "$45/u", color: "#00a396" },
  { label: "= Costo Total Unitario", value: "$260/u", color: "#f6f7f9", bold: true },
  { label: "Precio de Venta", value: "$340/u", color: "#32a467", bold: true },
  { label: "Margen Bruto", value: "23.5%", color: "#32a467", bold: true },
];

export default function CostTree() {
  const [nodes, setNodes] = useState<TreeNodeInfo[]>(() =>
    buildTreeNodes(COST_TREE_NODES)
  );

  const handleNodeCollapse = (node: TreeNodeInfo) => {
    node.isExpanded = false;
    setNodes([...nodes]);
  };

  const handleNodeExpand = (node: TreeNodeInfo) => {
    node.isExpanded = true;
    setNodes([...nodes]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
            Árbol de Costos
          </span>
          <span style={{ fontSize: 12, color: "#8f99a8", marginLeft: 8 }}>
            Mermelada de Frutilla (lote ejemplo)
          </span>
        </div>

        <div style={{ padding: "8px 0" }}>
          <Tree
            contents={nodes}
            onNodeCollapse={handleNodeCollapse}
            onNodeExpand={handleNodeExpand}
          />
        </div>
      </Card>

      <Card
        elevation={Elevation.ONE}
        style={{
          background: "#252a31",
          border: "1px solid #2d333d",
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 600, color: "#8f99a8", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Resumen de Costeo
        </div>

        {SUMMARY_ROWS.map((row, i) => (
          <div
            key={row.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "7px 0",
              borderBottom: i < SUMMARY_ROWS.length - 1 ? "1px solid #2d333d" : "none",
              fontSize: 13,
            }}
          >
            <span style={{ color: "#8f99a8", fontWeight: row.bold ? 600 : 400 }}>
              {row.label}
            </span>
            <span
              style={{
                color: row.color,
                fontFamily: "monospace",
                fontWeight: row.bold ? 700 : 500,
                fontSize: row.bold ? 14 : 13,
              }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}
