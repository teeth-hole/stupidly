import { useMutation } from "@tanstack/react-query";
import { signInAsLocalAdmin } from "../utility/api";

export function useAdminLogin() {
  return useMutation({ mutationFn: signInAsLocalAdmin });
}
