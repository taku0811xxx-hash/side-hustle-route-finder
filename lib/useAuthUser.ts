"use client";

import { useEffect, useState } from "react";
import { ensureAnonymousAuth } from "./firebase";

/**
 * 匿名認証でサインインし、uidを返すフック。
 * loadingがtrueの間は認証処理中。
 */
export function useAuthUser() {
  const [uid, setUid] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    ensureAnonymousAuth()
      .then((user) => {
        if (mounted) {
          setUid(user.uid);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { uid, loading, error };
}
