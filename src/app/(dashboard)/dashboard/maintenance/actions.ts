'use server'

import { predictMaintenance, type PredictiveMaintenanceInput, type PredictiveMaintenanceOutput } from '@/ai/flows/predictive-maintenance';

export async function getMaintenancePrediction(input: PredictiveMaintenanceInput): Promise<{ success: boolean; data?: PredictiveMaintenanceOutput; error?: string }> {
  try {
    const result = await predictMaintenance(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error predicting maintenance:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get maintenance prediction. ${errorMessage}` };
  }
}
