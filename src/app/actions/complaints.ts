'use server';

import { categorizeComplaint } from '@/ai/flows/categorize-complaint';

export async function getComplaintCategories(description: string) {
  if (!description || description.trim().length < 10) {
    return { categories: [] };
  }
  try {
    const result = await categorizeComplaint({ description });
    return result;
  } catch (error) {
    console.error('Error categorizing complaint with AI:', error);
    // Return a generic error or empty array to prevent crashing the client
    return { categories: [] };
  }
}
