
import { Header } from "@/components/layout/header";
import { PredictiveMaintenanceClient } from "./_components/predictive-maintenance-client";

export default function PredictiveMaintenancePage() {
  return (
    <>
      <Header title="Predictive Maintenance" description="Use AI to anticipate vehicle issues before they happen." />
      <main className="p-4 md:p-6">
        <PredictiveMaintenanceClient />
      </main>
    </>
  );
}
