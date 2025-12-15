import { Header } from "@/components/layout/header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getShipments } from "@/lib/data";

export default function ShipmentsPage() {
  const shipments = getShipments();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "On Time":
      case "In Transit":
        return "secondary";
      case "Delivered":
        return "default";
      case "Delayed":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <>
      <Header title="Shipments" description="Track and manage all your shipments in real-time." />
      <main className="p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>All Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shipment ID</TableHead>
                  <TableHead>Origin</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>ETA</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shipments.map((shipment) => (
                  <TableRow key={shipment.id}>
                    <TableCell className="font-medium">{shipment.id}</TableCell>
                    <TableCell>{shipment.origin}</TableCell>
                    <TableCell>{shipment.destination}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(shipment.status)} className="capitalize">
                        {shipment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{shipment.driver}</TableCell>
                    <TableCell>{shipment.estimatedDelivery}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
