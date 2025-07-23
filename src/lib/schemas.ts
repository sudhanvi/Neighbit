import * as z from 'zod';

export const profileSchema = z.object({
  userId: z.string().min(1, { message: "User ID is required." }),
  fullName: z.string().min(3, { message: "Full name must be at least 3 characters." }),
  societyId: z.string().min(1, { message: "Society ID is required." }),
  societyName: z.string().min(5, { message: "Society name must be at least 5 characters." }),
  flatNumber: z.string().min(1, { message: "Flat number is required." }),
  role: z.enum(['resident', 'vendor', 'security', 'admin']),
  residencyType: z.enum(['owner', 'tenant']),
});

// You can add other schemas here as you build out the app
export const complaintSchema = z.object({
    // ...
});
