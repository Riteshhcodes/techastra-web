
import { NextResponse } from 'next/server';
import { getVehicles } from '@/lib/data';

export async function GET() {
  const vehicles = getVehicles();
  return NextResponse.json(vehicles);
}
