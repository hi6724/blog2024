import 'server-only';
import { createHmac } from 'node:crypto';
import { createSupabaseAdmin } from '@/lib/supabase/admin';
import { GuestbookError } from '@/lib/guestbook';
export async function checkGuestbookRateLimit(request: Request) {
  // Vercel overwrites its forwarded-for header; never use arbitrary caller-supplied IDs.
  const address = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new GuestbookError('방명록 서비스가 일시적으로 중단되었습니다.',503);
  const clientKey = createHmac('sha256',secret).update(address).digest('hex');
  const {data,error} = await createSupabaseAdmin().rpc('take_guestbook_slot',{client_key:clientKey});
  if(error) throw new GuestbookError('방명록 서비스가 일시적으로 중단되었습니다.',503);
  if(!data) throw new GuestbookError('요청이 너무 많습니다. 잠시 후 다시 시도해주세요.',429);
}
