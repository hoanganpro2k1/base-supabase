import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
      return NextResponse.json({ message: 'Phiên đăng nhập không hợp lệ.' }, { status: 401 });
    }

    return NextResponse.json({ user: data.session.user });
  } catch {
    return NextResponse.json({ message: 'Lỗi máy chủ.' }, { status: 500 });
  }
}
