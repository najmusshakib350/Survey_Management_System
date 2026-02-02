import { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  exp: number;
}

const useAuth = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) return;

    try {
      const decoded: DecodedToken = jwtDecode(session.user.token as string);
      const currentTime = Math.floor(Date.now() / 1000);

      if (decoded.exp < currentTime) {
        signOut({ callbackUrl: "/auth/sign-in" });
        return;
      }
    } catch {
      signOut({ callbackUrl: "/auth/sign-in" });
      return;
    }

    if (session.user.role === "ADMIN") {
      router.replace("/dashboard/admin");
    } else if (session.user.role === "OFFICER") {
      router.replace("/dashboard/officer");
    }
  }, [status, session, router]);

  return { session, status };
};

export default useAuth;
