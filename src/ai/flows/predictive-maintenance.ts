// This is a server-side file, mark it with 'use server'
'use server';

/**
 * @fileOverview AI-powered predictive maintenance flow.
 *
 * - predictMaintenance - Predicts vehicle maintenance needs based on sensor data.
 * - PredictiveMaintenanceInput - The input type for the predictMaintenance function.
 * - PredictiveMaintenanceOutput - The return type for the predictMaintenance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictiveMaintenanceInputSchema = z.object({
  vehicleId: z.string().describe('The unique identifier of the vehicle.'),
  sensorData: z.string().describe('JSON string containing vehicle sensor data, including engine temperature, oil pressure, mileage, and fault codes.'),
  maintenanceHistory: z.string().optional().describe('JSON string describing the vehicle maintenance history.'),
});
export type PredictiveMaintenanceInput = z.infer<typeof PredictiveMaintenanceInputSchema>;

const PredictiveMaintenanceOutputSchema = z.object({
  predictedMaintenance: z.string().describe('Description of the predicted maintenance needs.'),
  urgency: z.enum(['low', 'medium', 'high']).describe('The urgency of the predicted maintenance.'),
  confidence: z.number().describe('The confidence level (0-1) in the prediction.'),
});
export type PredictiveMaintenanceOutput = z.infer<typeof PredictiveMaintenanceOutputSchema>;

export async function predictMaintenance(input: PredictiveMaintenanceInput): Promise<PredictiveMaintenanceOutput> {
  return predictMaintenanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMaintenancePrompt',
  input: {schema: PredictiveMaintenanceInputSchema},
  output: {schema: PredictiveMaintenanceOutputSchema},
  prompt: `You are an AI assistant specialized in predicting vehicle maintenance needs based on sensor data.

  Analyze the provided vehicle sensor data and maintenance history to predict potential maintenance issues.
  Assess the urgency of the predicted maintenance (low, medium, high) and provide a confidence level (0-1).

  Vehicle ID: {{{vehicleId}}}
  Sensor Data: {{{sensorData}}}
  Maintenance History: {{{maintenanceHistory}}}

  Respond with a structured analysis of predicted maintenance, urgency, and confidence.
  `,
});

const predictMaintenanceFlow = ai.defineFlow(
  {
    name: 'predictMaintenanceFlow',
    inputSchema: PredictiveMaintenanceInputSchema,
    outputSchema: PredictiveMaintenanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
