'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getMaintenancePrediction } from '../actions';
import type { PredictiveMaintenanceOutput } from '@/ai/flows/predictive-maintenance';
import { Loader2, AlertTriangle, ShieldCheck, Thermometer, Gauge } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { WrenchIcon } from '@/components/icons/WrenchIcon';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  vehicleId: z.string().min(1, 'Vehicle ID is required'),
  sensorData: z.string().min(1, 'Sensor data is required'),
  maintenanceHistory: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const defaultSensorData = JSON.stringify({
  engineTemp: '205°F',
  oilPressure: '45 psi',
  mileage: 85230,
  faultCodes: ['P0300', 'P0420'],
}, null, 2);

const defaultMaintenanceHistory = JSON.stringify([
  { date: '2023-11-15', service: 'Oil Change', mileage: 75100 },
  { date: '2023-05-20', service: 'Tire Rotation', mileage: 65000 },
], null, 2);

export function PredictiveMaintenanceClient() {
  const [result, setResult] = useState<PredictiveMaintenanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vehicleId: 'MH01AB1234',
      sensorData: defaultSensorData,
      maintenanceHistory: defaultMaintenanceHistory,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    const response = await getMaintenancePrediction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error || 'Could not generate prediction.',
      });
    }
  }

  const getUrgencyBadge = (urgency: 'low' | 'medium' | 'high') => {
    switch (urgency) {
      case 'low': return <Badge variant="secondary">Low</Badge>;
      case 'medium': return <Badge variant="default">Medium</Badge>;
      case 'high': return <Badge variant="destructive">High</Badge>;
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Vehicle Data</CardTitle>
          <CardDescription>Enter sensor data to predict maintenance needs.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="vehicleId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., MH01AB1234" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sensorData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sensor Data (JSON)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter JSON data" {...field} rows={8} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="maintenanceHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maintenance History (JSON)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter JSON data" {...field} rows={6} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Predict Maintenance'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {isLoading && (
          <div className="flex h-full min-h-[400px] items-center justify-center rounded-lg border border-dashed">
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">AI is analyzing sensor data...</p>
            </div>
          </div>
        )}
        {result && (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-2xl">Maintenance Prediction</CardTitle>
              <CardDescription>
                Analysis for vehicle: <span className="font-semibold text-primary">{form.getValues('vehicleId')}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 text-primary">
                        <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Predicted Maintenance</h3>
                        <p className="text-muted-foreground">{result.predictedMaintenance}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-secondary p-3 text-secondary-foreground">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Urgency Level</h3>
                            <div className="mt-1">{getUrgencyBadge(result.urgency)}</div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                         <h3 className="font-semibold text-sm">Confidence Score</h3>
                         <div className="flex items-center gap-2">
                            <Progress value={result.confidence * 100} className="w-[60%]" />
                            <span className="font-bold text-lg">{(result.confidence * 100).toFixed(0)}%</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Next Steps</h3>
                    <p className="text-sm text-muted-foreground">
                        Based on the <span className="lowercase">{result.urgency}</span> urgency, it is recommended to schedule a check-up with a certified mechanic. Please refer to the vehicle's manual for more details on the flagged fault codes.
                    </p>
                </div>
            </CardContent>
          </Card>
        )}
        {!isLoading && !result && (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <WrenchIcon className="h-16 w-16 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-semibold">Maintenance Predictions Will Appear Here</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    Provide your vehicle's sensor data and let our AI predict potential issues before they happen.
                </p>
            </div>
        )}
      </div>
    </div>
  );
}
