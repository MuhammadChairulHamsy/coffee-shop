"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { sessionService } from "@/services/session.service";

export const sessionKeys = {
  all: ["sessions"] as const,
};

export function useSessions() {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: sessionKeys.all,
    queryFn: sessionService.list,
  });

  const revokeMutation = useMutation({
    mutationFn: sessionService.revoke,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sessionKeys.all });
      toast.success("Sesi dicabut");
    },
  });

  const revokeOthersMutation = useMutation({
    mutationFn: sessionService.revokeOthers,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sessionKeys.all });
      toast.success("Semua sesi lain dicabut");
    },
  });

  return {
    sessions: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    revoke: revokeMutation.mutate,
    isRevoking: revokeMutation.isPending,
    revokeOthers: revokeOthersMutation.mutate,
    isRevokingOthers: revokeOthersMutation.isPending,
  };
}