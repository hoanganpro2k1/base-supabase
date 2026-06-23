'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Loader2, Mail } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { useForgotPasswordForm } from '@/hooks/use-forgot-password-form';

export const ForgotPasswordForm = () => {
  const {
    form: {
      register,
      formState: { errors },
    },
    onSubmit,
    emailSent,
    isSubmitting,
  } = useForgotPasswordForm();

  if (emailSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-6 text-center py-8"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-foreground">Email đã được gửi!</h2>
          <p className="text-muted-foreground text-sm">
            Kiểm tra hộp thư (kể cả spam) và làm theo hướng dẫn để đặt lại mật khẩu.
          </p>
        </div>
        <Link href="/login" className="text-sm text-primary font-semibold hover:underline flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại đăng nhập
        </Link>
      </motion.div>
    );
  }

  return (
    <form className="flex flex-col gap-1" onSubmit={onSubmit}>
      {/* Email */}
      <div className="flex flex-col gap-1">
        <InputGroup className="h-12 rounded-xl bg-white/5">
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
          <InputGroupInput id="email" type="email" placeholder="Email đã đăng ký" {...register('email')} />
        </InputGroup>
        <div className="min-h-[18px]">
          <AnimatePresence>{errors.email && <FieldError message={errors.email.message!} />}</AnimatePresence>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 rounded-xl text-base font-bold bg-primary shadow-lg shadow-primary/20 transition-all disabled:opacity-70 mt-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Đang gửi…
          </>
        ) : (
          'Gửi email đặt lại mật khẩu'
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground mt-3 flex items-center justify-center gap-1">
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại{' '}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
};

const FieldError = ({ message }: { message: string }) => (
  <motion.p
    initial={{ opacity: 0, y: -4 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -4 }}
    transition={{ duration: 0.2 }}
    className="text-xs text-red-500 flex items-center gap-1 px-1"
  >
    {message}
  </motion.p>
);
