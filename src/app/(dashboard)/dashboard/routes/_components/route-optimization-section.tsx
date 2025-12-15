
import { Header } from "@/components/layout/header";
import { RouteOptimizationClient } from "./route-optimization-client";

export default function RouteOptimizationSection() {
  return (
    <>
      <Header title="AI Route Optimization" description="Find the most efficient routes for your fleet using real-time data." />
      <main className="p-4 md:p-6">
        <RouteOptimizationClient />
      </main>
    </>
  );
}
