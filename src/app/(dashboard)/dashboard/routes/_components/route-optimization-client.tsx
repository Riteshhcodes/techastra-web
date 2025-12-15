
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getOptimalRoute } from '../actions';
import type { OptimizeRouteOutput } from '@/ai/flows/ai-route-optimization';
import { Loader2, MapPinned, Fuel, Clock, Route, DollarSign } from 'lucide-react';

const formSchema = z.object({
  startLocation: z.string().min(1, 'Start location is required'),
  endLocation: z.string().min(1, 'End location is required'),
  currentTrafficConditions: z.string().min(1, 'Traffic conditions are required'),
  weatherConditions: z.string().min(1, 'Weather conditions are required'),
  vehicleFuelEfficiency: z.coerce.number().min(1, 'Fuel efficiency must be positive'),
  optimizeFor: z.enum(['time', 'fuel', 'cost']).default('time'),
});

type FormValues = z.infer<typeof formSchema>;

export function RouteOptimizationClient() {
  const [result, setResult] = useState<OptimizeRouteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startLocation: 'Mumbai, MH',
      endLocation: 'Delhi, DL',
      currentTrafficConditions: 'Moderate congestion on highway',
      weatherConditions: 'Clear skies, light wind',
      vehicleFuelEfficiency: 15,
      optimizeFor: 'time',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    const response = await getOptimalRoute({ ...values, wayPoints: [] });
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error || 'Could not generate route.',
      });
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Route Parameters</CardTitle>
          <CardDescription>Enter details to find the optimal route.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="startLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Mumbai, MH" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Delhi, DL" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="vehicleFuelEfficiency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle Fuel Efficiency (MPG)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 15" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentTrafficConditions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Traffic Conditions</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Moderate congestion" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weatherConditions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weather Conditions</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Clear skies" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="optimizeFor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Optimize For</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an optimization goal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="time">Time</SelectItem>
                        <SelectItem value="fuel">Fuel</SelectItem>
                        <SelectItem value="cost">Cost</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  'Generate Optimal Route'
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
              <p className="mt-4 text-muted-foreground">Generating best route with AI...</p>
            </div>
          </div>
        )}
        {result && (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-2xl">Optimized Route Found</CardTitle>
              <CardDescription>{result.routeSummary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 text-primary">
                        <Route className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Optimal Route</h3>
                        <p className="text-muted-foreground">{result.optimalRoute}</p>
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center gap-4">
                         <div className="rounded-full bg-secondary p-3 text-secondary-foreground">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Estimated Travel Time</h3>
                            <p className="text-lg font-bold">{result.estimatedTravelTime}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-secondary p-3 text-secondary-foreground">
                            <Fuel className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Est. Fuel Consumption</h3>
                            <p className="text-lg font-bold">{result.estimatedFuelConsumption.toFixed(2)} gallons</p>
                        </div>
                    </div>
                 </div>
                 {result.costEstimate && (
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-secondary p-3 text-secondary-foreground">
                            <DollarSign className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Estimated Cost</h3>
                            <p className="text-lg font-bold">${result.costEstimate.toFixed(2)}</p>
                        </div>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                 <p className="text-xs text-muted-foreground">This route is optimized for {form.getValues('optimizeFor')}.</p>
            </CardFooter>
          </Card>
        )}
        {!isLoading && !result && (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MapPinned className="h-16 w-16 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-semibold">Your Optimized Route Will Appear Here</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    Fill in the details on the left and let our AI find the best path for your journey.
                </p>
            </div>
        )}
      </div>
    </div>
  );
}
