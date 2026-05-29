import KPICards from "../components/dashboard/KPICards";
import ProductTable from "../components/dashboard/ProductTable";
import ConsultoresPanel from "../components/dashboard/ConsultoresPanel";

export default function DashboardSection() {
  return (
    <div>
      <div className="section-header">
        <h2>Dashboard General</h2>
        <p>Vista consolidada del costeo — Período Mayo 2026</p>
      </div>

      <KPICards />

      <div className="dashboard-body">
        <div className="dashboard-main">
          <ProductTable />
        </div>
        <ConsultoresPanel />
      </div>
    </div>
  );
}
