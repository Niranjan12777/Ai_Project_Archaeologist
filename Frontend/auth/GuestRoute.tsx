"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface GuestRouteProps {
  children: React.ReactNode;
}

export function GuestRoute({ children }: GuestRouteProps) {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const accessToken = window.localStorage.getItem("accessToken");

    if (accessToken) {
      setAuthenticated(true);
      router.replace("/dashboard");
      return;
    }

    setCheckingAuth(false);
  }, [router]);

  if (checkingAuth || authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <div className="text-lg text-muted">
          Checking authentication...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}