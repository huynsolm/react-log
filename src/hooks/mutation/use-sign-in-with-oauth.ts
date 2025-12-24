import { useMutation } from "@tanstack/react-query";
import { signInWithOAuth } from "@/api/auth";
import type { UseMutationCallback } from "@/types";

export function useSignInWithOAuth(options?: UseMutationCallback) {
  return useMutation({
    mutationFn: signInWithOAuth,
    onError: (error) => {
      if (options?.onError) options.onError(error);
    },
  });
}