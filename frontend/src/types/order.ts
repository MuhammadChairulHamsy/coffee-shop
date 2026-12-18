import { z } from "zod";

export const orderItemSchema = z.object({
  name: z.string(),
  notes: z.string().optional(),
  quantity: z.number().default(1),
});

export const orderSchema = z.object({
  id: z.string(),
  date: z.string(),
  customer: z.string(),
  email: z.string().email(),
  products: z.string(),          
  quantity: z.number(),       
  amount: z.string(),
  status: z.enum(["Completed", "Processing", "Pending", "Cancelled"]), 
  paymentMethod: z.string(),    
  items: z.array(orderItemSchema).optional(),
});

export type Order = z.infer<typeof orderSchema>;