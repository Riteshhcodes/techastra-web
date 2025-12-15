
'use client';
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getDashboardStats, getShipments, getTopDrivers } from "@/lib/data";
import { Activity, AlertTriangle, Wallet, Star } from "lucide-react";
import { TruckIcon } from "@/components/icons/TruckIcon";
import { useLanguage } from "@/context/language-context";

export default function DashboardContent() {
  const stats = getDashboardStats();
  const recentShipments = getShipments().slice(0, 5);
  const topDrivers = getTopDrivers();
  const { t } = useLanguage();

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
      <Header title="Dashboard" description="Welcome back, here's your fleet overview." />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t('Active Shipments')}
              </CardTitle>
              <TruckIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeShipments}</div>
              <p className="text-xs text-muted-foreground">
                {t('Currently on the move')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t('Vehicles on Road')}
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.vehiclesOnRoad}</div>
              <p className="text-xs text-muted-foreground">
                {t('Total active vehicles')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('Pending Payments')}</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingPayments}</div>
              <p className="text-xs text-muted-foreground">
                {t('Awaiting settlement')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t('Maintenance Alerts')}
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.maintenanceAlerts}</div>
              <p className="text-xs text-muted-foreground">
                {t('Vehicles needing attention')}
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>{t('Recent Shipments')}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('Shipment ID')}</TableHead>
                    <TableHead>{t('Destination')}</TableHead>
                    <TableHead className="hidden md:table-cell">{t('Driver')}</TableHead>
                    <TableHead>{t('Status')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentShipments.map((shipment) => (
                    <TableRow key={shipment.id}>
                      <TableCell className="font-medium">{shipment.id}</TableCell>
                      <TableCell>{shipment.destination}</TableCell>
                      <TableCell className="hidden md:table-cell">{shipment.driver}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(shipment.status)}>
                          {t(shipment.status)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>{t('Top Rated Drivers')}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {t("Last month's most hired drivers with 4+ stars.")}
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topDrivers.map((driver) => (
                  <div key={driver.id} className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={driver.avatar} alt={driver.name} />
                      <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{driver.name}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span>{driver.rating.toFixed(1)}</span>
                        <span className="text-xs">({driver.hires} {t('hires')})</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4">
            <Card>
                <CardHeader>
                <CardTitle>{t('Live Fleet View')}</CardTitle>
                </CardHeader>
                <CardContent>
                <div className="flex h-full min-h-[300px] w-full items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-4">
                    <p className="text-muted-foreground">{t('Map Placeholder')}</p>
                </div>
                </CardContent>
            </Card>
        </div>
      </main>
    </>
  );
}
