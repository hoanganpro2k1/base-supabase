'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { ForgotPasswordSchema, type ForgotPasswordType } from '@/schemas/auth.schema';
import { authService } from '@/services/auth.service';

export const useForgotPasswordForm = () => {
  const [emailSent, setEmailSent] = useState(false);

  const form = useForm<ForgotPasswordType>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const mutation = useMutation({
    mutationFn: (values: ForgotPasswordType) => authService.forgotPassword(values),
    onSuccess: () => {
      setEmailSent(true);
      toast.success('Email đặt lại mật khẩu đã được gửi! Kiểm tra hộp thư.');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Không thể gửi email. Vui lòng thử lại.');
    },
  });

  return {
    form,
    onSubmit: form.handleSubmit((values) => mutation.mutate(values)),
    emailSent,
    isSubmitting: mutation.isPending,
  };
};
