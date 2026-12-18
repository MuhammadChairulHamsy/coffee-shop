import { Order } from "@/types";

export const recentOrdersData: Order[] = [
  {
    id: "ORD-7001",
    customer: "Budi Santoso",
    email: "budi@gmail.com",
    products: "Ethiopia Yirgacheffe", 
    quantity: 2,                      
    amount: "$36.00",
    status: "Completed",
    paymentMethod: "QRIS",            
    date: "2026-09-22",
  },
  {
    id: "ORD-7002",
    customer: "Siti Rahma",
    email: "siti.rahma@yahoo.com",
    products: "Colombia Supremo",
    quantity: 3,
    amount: "$48.00",
    status: "Processing",
    paymentMethod: "Credit Card",
    date: "2026-09-22",
  },
];