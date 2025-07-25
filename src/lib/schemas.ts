import * as z from 'zod';

export const createProfileSchema = z.object({
  userId: z.string().min(1),
  fullName: z.string().min(3, "Full name is required."),
  societyName: z.string().min(5, "Society name is required."),
  address: z.string().min(5, "Address is required."),
  city: z.string().min(2, "City is required."),
  state: z.string().min(2, "State is required."),
  pincode: z.string().length(6, "A valid 6-digit pincode is required."),
  flatNumber: z.string().min(1, "Flat number is required."),
  residencyType: z.enum(['owner', 'tenant']),
});
