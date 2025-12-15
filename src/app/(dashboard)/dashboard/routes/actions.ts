'use server'

import { optimizeRoute, type OptimizeRouteInput, type OptimizeRouteOutput } from '@/ai/flows/ai-route-optimization';

export async function getOptimalRoute(input: OptimizeRouteInput): Promise<{ success: boolean; data?: OptimizeRouteOutput; error?: string }> {
  try {
    const result = await optimizeRoute(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error optimizing route:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get optimal route. ${errorMessage}` };
  }
}
