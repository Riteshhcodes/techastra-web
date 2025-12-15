export type Shipment = {
  id: string;
  origin: string;
  destination: string;
  status: 'On Time' | 'Delayed' | 'Delivered' | 'In Transit';
  driver: string;
  vehicleId: string;
  estimatedDelivery: string;
};

export type Document = {
  id: string;
  name: string;
  type: 'e-Way Bill' | 'Delivery Receipt' | 'Consignment Note';
  status: 'Verified' | 'Pending' | 'Rejected';
  uploadDate: string;
  shipmentId: string;
};

export type Payment = {
  id: string;
  shipmentId: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed';
  transactionDate: string;
  driver: string;
};

export type Vehicle = {
  id:string;
  driver: string;
  status: 'On Road' | 'Idle' | 'Maintenance';
};

export type TopDriver = {
  id: string;
  name: string;
  rating: number;
  hires: number;
  avatar: string;
};

const shipments: Shipment[] = [
  { id: 'SH-6483A', origin: 'Mumbai, MH', destination: 'Delhi, DL', status: 'On Time', driver: 'Rajesh Kumar', vehicleId: 'MH01AB1234', estimatedDelivery: '2024-08-15' },
  { id: 'SH-92B4F', origin: 'Chennai, TN', destination: 'Bengaluru, KA', status: 'In Transit', driver: 'Suresh Patel', vehicleId: 'TN02CD5678', estimatedDelivery: '2024-08-12' },
  { id: 'SH-1D8C7', origin: 'Kolkata, WB', destination: 'Patna, BR', status: 'Delayed', driver: 'Amit Singh', vehicleId: 'WB03EF9012', estimatedDelivery: '2024-08-11' },
  { id: 'SH-5E0A9', origin: 'Pune, MH', destination: 'Hyderabad, TS', status: 'Delivered', driver: 'Vijay Sharma', vehicleId: 'MH04GH3456', estimatedDelivery: '2024-08-09' },
  { id: 'SH-A9F3E', origin: 'Ahmedabad, GJ', destination: 'Jaipur, RJ', status: 'In Transit', driver: 'Manish Verma', vehicleId: 'GJ05IJ7890', estimatedDelivery: '2024-08-14' },
];

const documents: Document[] = [
    { id: 'DOC-101', name: 'EWB-SH-6483A', type: 'e-Way Bill', status: 'Verified', uploadDate: '2024-08-10', shipmentId: 'SH-6483A' },
    { id: 'DOC-102', name: 'DR-SH-5E0A9', type: 'Delivery Receipt', status: 'Verified', uploadDate: '2024-08-09', shipmentId: 'SH-5E0A9' },
    { id: 'DOC-103', name: 'CN-SH-92B4F', type: 'Consignment Note', status: 'Pending', uploadDate: '2024-08-11', shipmentId: 'SH-92B4F' },
    { id: 'DOC-104', name: 'EWB-SH-1D8C7', type: 'e-Way Bill', status: 'Rejected', uploadDate: '2024-08-09', shipmentId: 'SH-1D8C7' },
];

const payments: Payment[] = [
    { id: 'PAY-201', shipmentId: 'SH-5E0A9', amount: 15000, status: 'Paid', transactionDate: '2024-08-09', driver: 'Vijay Sharma' },
    { id: 'PAY-202', shipmentId: 'SH-6483A', amount: 45000, status: 'Pending', transactionDate: '2024-08-10', driver: 'Rajesh Kumar' },
    { id: 'PAY-203', shipmentId: 'SH-92B4F', amount: 22000, status: 'Pending', transactionDate: '2024-08-11', driver: 'Suresh Patel' },
    { id: 'PAY-204', shipmentId: 'SH-1D8C7', amount: 18000, status: 'Failed', transactionDate: '2024-08-10', driver: 'Amit Singh' },
];

const vehicles: Vehicle[] = [
    { id: 'MH01AB1234', driver: 'Rajesh Kumar', status: 'On Road' },
    { id: 'TN02CD5678', driver: 'Suresh Patel', status: 'On Road' },
    { id: 'WB03EF9012', driver: 'Amit Singh', status: 'On Road' },
    { id: 'MH04GH3456', driver: 'Vijay Sharma', status: 'Idle' },
    { id: 'GJ05IJ7890', driver: 'Manish Verma', status: 'Maintenance' },
];

const topDrivers: TopDriver[] = [
    { id: 'DRV-001', name: 'Rajesh Kumar', rating: 4.8, hires: 25, avatar: 'https://picsum.photos/seed/101/40/40' },
    { id: 'DRV-002', name: 'Suresh Patel', rating: 4.6, hires: 22, avatar: 'https://picsum.photos/seed/102/40/40' },
    { id: 'DRV-003', name: 'Manish Verma', rating: 4.9, hires: 28, avatar: 'https://picsum.photos/seed/103/40/40' },
    { id: 'DRV-004', name: 'Karan Sharma', rating: 4.5, hires: 20, avatar: 'https://picsum.photos/seed/104/40/40' },
];


export const getShipments = () => shipments;
export const getDocuments = () => documents;
export const getPayments = () => payments;
export const getVehicles = () => vehicles;
export const getTopDrivers = () => topDrivers.filter(d => d.rating >= 4).sort((a, b) => b.hires - a.hires);

export const getDashboardStats = () => {
    return {
        activeShipments: shipments.filter(s => s.status === 'In Transit' || s.status === 'On Time' || s.status === 'Delayed').length,
        vehiclesOnRoad: vehicles.filter(v => v.status === 'On Road').length,
        pendingPayments: payments.filter(p => p.status === 'Pending').length,
        maintenanceAlerts: vehicles.filter(v => v.status === 'Maintenance').length,
    }
}