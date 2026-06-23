'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { RegisterSchema, type RegisterType } from '@/schemas/auth.schema';
import { authService } from '@/services/auth.service';

export const useRegisterForm = () => {
  const router = useRouter();
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const form = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const mutation = useMutation({
    mutationFn: (values: RegisterType) => authService.register(values),
    onSuccess: (data) => {
      setRegisterSuccess(true);
      // Supabase gửi email xác nhận — user chưa đăng nhập ngay
      const needsConfirmation = !data.session;
      if (needsConfirmation) {
        toast.success('Đăng ký thành công! Kiểm tra email để xác nhận tài khoản.');
      } else {
        toast.success('Đăng ký thành công!');
        setTimeout(() => router.push('/'), 1500);
      }
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Đăng ký thất bại. Vui lòng thử lại.');
    },
  });

  return {
    form,
    onSubmit: form.handleSubmit((values) => mutation.mutate(values)),
    registerSuccess,
    isSubmitting: mutation.isPending,
  };
};
