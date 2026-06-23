'use client';

import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/store';
import { useEffect } from 'react';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setAuth, clearAuth, setInitialized } = useAuthStore();

  useEffect(() => {
    const supabase = createClient();

    // Lấy session hiện tại khi khởi động
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setAuth(session.access_token, {
          id: session.user.id,
          username: session.user.email ?? '',
          email: session.user.email,
        });
      } else {
        setInitialized(true);
      }
    });

    // Lắng nghe thay đổi auth state (login, logout, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setAuth(session.access_token, {
          id: session.user.id,
          username: session.user.email ?? '',
          email: session.user.email,
        });
      } else {
        clearAuth();
      }
    });

    return () => subscription.unsubscribe();
  }, [setAuth, clearAuth, setInitialized]);

  return <>{children}</>;
}
