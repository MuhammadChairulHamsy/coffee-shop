"use client";

import { useSession } from "@/lib/auth-client"; 

export const useAuth = () => {
  const { data, isPending } = useSession();

  return { 
    isLoggedIn: !!data?.session, 
    user: data?.user || null,
    isLoading: isPending 
  };
}