import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endSession, getSession, startSocialLogin, type SocialProvider } from "../utility/api";

const sessionKey = ["auth", "session"] as const;

export function useAuth(redirectTo: "/login" | "/admin" = "/login") {
  const queryClient = useQueryClient();
  const session = useQuery({
    queryKey: sessionKey,
    queryFn: ({ signal }) => getSession(signal),
  });
  const login = useMutation({
    mutationFn: (provider: SocialProvider) => startSocialLogin(provider, redirectTo),
  });
  const logout = useMutation({
    mutationFn: endSession,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: sessionKey }),
  });

  return { session, login, logout };
}
