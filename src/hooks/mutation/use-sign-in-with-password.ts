import { useMutation } from "@tanstack/react-query";
import { signInWidthPassword } from "@/api/auth";
import type { UseMutationCallback } from "@/types";

export function useSignInWithPassword(callbacks?: UseMutationCallback){
  return useMutation({
    mutationFn: signInWidthPassword,
    onError:(error) => {
      console.error(error); 
      if(callbacks?.onError) callbacks.onError(error);
    },
  })
}