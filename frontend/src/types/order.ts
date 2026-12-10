import { z } from "zod";

export const orderSchema = z.object({
  id: z.string(),
  date: z.string(),
  time: z.string(),
  customer: z.string(),
  email: z.string().email(),
  status: z.string(),
  statusType: z.string(), 
  amount: z.string(),
  method: z.string(),
  location: z.string(),
  items: z.array(
    z.object({
      name: z.string(),
      notes: z.string(),
    })
  ),
})

export type Order = z.infer<typeof orderSchema>;