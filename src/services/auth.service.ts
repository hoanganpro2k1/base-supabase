import { createClient } from '@/lib/supabase/client';
import type { ForgotPasswordType, LoginType, RegisterType } from '@/schemas/auth.schema';

const getClient = () => createClient();

export const authService = {
  async login({ email, password }: LoginType) {
    const supabase = getClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data;
  },

  async register({ email, password }: RegisterType) {
    const supabase = getClient();
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    return data;
  },

  async forgotPassword({ email }: ForgotPasswordType) {
    const supabase = getClient();
    const redirectTo = `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw new Error(error.message);
  },

  async resetPassword(newPassword: string) {
    const supabase = getClient();
    const { data, error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw new Error(error.message);
    return data;
  },

  async logout() {
    const supabase = getClient();
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  async getSession() {
    const supabase = getClient();
    const { data, error } = await supabase.auth.getSession();
    if (error) throw new Error(error.message);
    return data.session;
  },
};
