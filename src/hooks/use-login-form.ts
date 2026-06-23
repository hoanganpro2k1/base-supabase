'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { LoginSchema, type LoginType } from '@/schemas/auth.schema';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store';

export const useLoginForm = () => {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const form = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', password: '' },
  });

  const mutation = useMutation({
    mutationFn: (values: LoginType) => authService.login(values),
    onSuccess: (data) => {
      const user = data.user;
      if (!user) {
        toast.error('Đăng nhập thất bại.');
        return;
      }

      setAuth(data.session?.access_token ?? '', {
        id: user.id,
        username: user.email ?? '',
        email: user.email,
      });

      toast.success('Đăng nhập thành công!');
      router.push('/');
      router.refresh();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Sai thông tin đăng nhập.');
    },
  });

  return {
    form,
    isLoading: mutation.isPending,
    onSubmit: form.handleSubmit((values) => mutation.mutate(values)),
  };
};
