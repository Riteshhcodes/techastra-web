'use server';

/**
 * @fileOverview This file defines the AI route optimization flow for TechAstra, the logistics and fleet management platform.
 *
 * - `optimizeRoute` - A function that suggests optimal routes based on real-time traffic, weather, and fuel efficiency.
 * - `OptimizeRouteInput` - The input type for the `optimizeRoute` function.
 * - `OptimizeRouteOutput` - The return type for the `optimizeRoute` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the route optimization flow
const OptimizeRouteInputSchema = z.object({
  startLocation: z.string().describe('The starting location for the route.'),
  endLocation: z.string().describe('The destination location for the route.'),
  currentTrafficConditions: z.string().describe('Real-time traffic conditions.'),
  weatherConditions: z.string().describe('Current weather conditions along the route.'),
  vehicleFuelEfficiency: z.number().describe('The fuel efficiency of the vehicle in MPG.'),
  wayPoints: z.array(z.string()).optional().describe('Optional waypoints along the route'),
  optimizeFor: z.enum(['time', 'fuel', 'cost']).default('time').describe('Optimization criteria: time, fuel, or cost'),
});

export type OptimizeRouteInput = z.infer<typeof OptimizeRouteInputSchema>;

// Define the output schema for the route optimization flow
const OptimizeRouteOutputSchema = z.object({
  optimalRoute: z.string().describe('A description of the optimal route.'),
  estimatedTravelTime: z.string().describe('The estimated travel time for the optimal route.'),
  estimatedFuelConsumption: z.number().describe('The estimated fuel consumption for the optimal route in gallons.'),
  routeSummary: z.string().describe('A summary of the route including major roads and points of interest.'),
  costEstimate: z.number().optional().describe('Estimated cost of the route, if cost optimization is enabled'),
});

export type OptimizeRouteOutput = z.infer<typeof OptimizeRouteOutputSchema>;

// Define the tool to check for traffic, weather and fuel updates.
const areConditionsOptimal = ai.defineTool({
  name: 'areConditionsOptimal',
  description: 'Check if the traffic, weather and fuel efficiency data are available to generate the optimal route.',
  inputSchema: z.object({
    currentTrafficConditions: z.string().describe('Real-time traffic conditions.'),
    weatherConditions: z.string().describe('Current weather conditions along the route.'),
    vehicleFuelEfficiency: z.number().describe('The fuel efficiency of the vehicle in MPG.'),
  }),
  outputSchema: z.boolean(),
}, async (input) => {
  // Simple logic to determine if data is sufficient; can be expanded.
  return input.currentTrafficConditions !== 'unknown' && input.weatherConditions !== 'unknown' && input.vehicleFuelEfficiency > 0;
});

// Define the prompt for the route optimization flow
const optimizeRoutePrompt = ai.definePrompt({
  name: 'optimizeRoutePrompt',
  input: {schema: OptimizeRouteInputSchema},
  output: {schema: OptimizeRouteOutputSchema},
  tools: [areConditionsOptimal],
  prompt: `You are an AI route optimization expert for TechAstra, a logistics and fleet management platform. Based on the provided information, suggest the optimal route for a vehicle.

{% if optimizeFor === 'time' %}
The primary goal is to minimize travel time. Consider real-time traffic and weather conditions to find the fastest route. Provide an accurate estimate of travel time.
{% elseif optimizeFor === 'fuel' %}
The primary goal is to minimize fuel consumption. Find the most fuel-efficient route, considering road conditions and vehicle MPG. Estimate total fuel consumption.
{% elseif optimizeFor === 'cost' %}
The primary goal is to minimize overall cost. Find the cheapest route, combining time and fuel costs.
{% endif %}

Consider these waypoints: {{ wayPoints }}

If the conditions are not optimal, use the areConditionsOptimal tool. If not, explain why you cannot give an optimal route and give the dispatcher steps to ensure that an optimal route can be calucated.

Start Location: {{startLocation}}
End Location: {{endLocation}}
Current Traffic Conditions: {{currentTrafficConditions}}
Weather Conditions: {{weatherConditions}}
Vehicle Fuel Efficiency: {{vehicleFuelEfficiency}} MPG

Output your response as a JSON object with the keys:
- optimalRoute
- estimatedTravelTime
- estimatedFuelConsumption
- routeSummary
{% if optimizeFor === 'cost' %}
- costEstimate
{% endif %}
`,  
});

// Define the Genkit flow for route optimization
const optimizeRouteFlow = ai.defineFlow(
  {
    name: 'optimizeRouteFlow',
    inputSchema: OptimizeRouteInputSchema,
    outputSchema: OptimizeRouteOutputSchema,
  },
  async input => {
    const {output} = await optimizeRoutePrompt(input);
    return output!;
  }
);

/**
 * Analyzes traffic, weather, and vehicle data to suggest an optimized route.
 * @param input - Route optimization parameters.
 * @returns A promise resolving to the route optimization output.
 */
export async function optimizeRoute(input: OptimizeRouteInput): Promise<OptimizeRouteOutput> {
  return optimizeRouteFlow(input);
}
