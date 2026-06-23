'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Loader2, Mail } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { useRegisterForm } from '@/hooks/use-register-form';

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    form: {
      register,
      formState: { errors },
    },
    onSubmit,
    registerSuccess,
    isSubmitting,
  } = useRegisterForm();

  if (registerSuccess) {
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
          <h2 className="text-2xl font-black text-foreground">Đăng ký thành công!</h2>
          <p className="text-muted-foreground text-sm">Kiểm tra email để xác nhận tài khoản.</p>
        </div>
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
          <InputGroupInput id="email" type="email" placeholder="Email" {...register('email')} />
        </InputGroup>
        <div className="min-h-[18px]">
          <AnimatePresence>{errors.email && <FieldError message={errors.email.message!} />}</AnimatePresence>
        </div>
      </div>

      {/* Mật khẩu */}
      <div className="flex flex-col gap-1">
        <InputGroup className="h-12 rounded-xl bg-white/5">
          <InputGroupAddon>
            <Lock />
          </InputGroupAddon>
          <InputGroupInput
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Mật khẩu (ít nhất 6 ký tự)"
            {...register('password')}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-md" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <div className="min-h-[18px]">
          <AnimatePresence>{errors.password && <FieldError message={errors.password.message!} />}</AnimatePresence>
        </div>
      </div>

      {/* Xác nhận mật khẩu */}
      <div className="flex flex-col gap-1">
        <InputGroup className="h-12 rounded-xl bg-white/5">
          <InputGroupAddon>
            <Lock />
          </InputGroupAddon>
          <InputGroupInput
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Nhập lại mật khẩu"
            {...register('confirmPassword')}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-md" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <div className="min-h-[18px]">
          <AnimatePresence>
            {errors.confirmPassword && <FieldError message={errors.confirmPassword.message!} />}
          </AnimatePresence>
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 rounded-xl text-base font-bold bg-primary shadow-lg shadow-primary/20 transition-all disabled:opacity-70 mt-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Đang xử lý…
          </>
        ) : (
          <>
            Tạo tài khoản <ArrowRight className="h-5 w-5 ml-2" />
          </>
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground mt-2">
        Đã có tài khoản?{' '}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Đăng nhập ngay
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
