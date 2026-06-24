import { createActor } from "@/backend";
import { Role, type User } from "@/backend";
import { useUser } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect } from "react";

export function useAuth() {
  const { user, isAuthenticated, isAdmin, setUser, logout } = useAuthStore();
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);

  // Sync Internet Identity with our auth store
  useEffect(() => {
    const syncUser = async () => {
      if (identity && !user) {
        const principal = identity.getPrincipal();
        if (!actor || isFetching) return;

        try {
          // Try to fetch existing user
          const existingUser = await actor.getUser(principal);
          if (existingUser) {
            setUser(existingUser);
          } else {
            // Create new user with guest role
            const newUser: User = {
              id: principal,
              name: "Pengguna Baru",
              email: "",
              role: Role.guest,
              googleId: undefined,
              avatarUrl: undefined,
              createdAt: BigInt(Date.now()) * BigInt(1000000),
              updatedAt: BigInt(Date.now()) * BigInt(1000000),
            };
            const created = await actor.createUser(
              principal,
              newUser.name,
              newUser.email,
              newUser.role,
              null,
              null,
            );
            setUser(created);
          }
        } catch (err) {
          console.error("Failed to sync user:", err);
        }
      }
    };

    syncUser();
  }, [identity, user, setUser, actor, isFetching]);

  const handleLogin = async () => {
    await login();
  };

  const handleLogout = () => {
    clear();
    logout();
  };

  return {
    user,
    isAuthenticated,
    isAdmin,
    isLoading: loginStatus === "logging-in",
    login: handleLogin,
    logout: handleLogout,
    identity,
  };
}
