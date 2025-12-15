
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
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function ShipmentsSection() {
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
                  <TableHead className="text-right">Action</TableHead>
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
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <MapPin className="mr-2 h-4 w-4" />
                        Track
                      </Button>
                    </TableCell>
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
