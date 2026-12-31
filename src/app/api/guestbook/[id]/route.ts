import {checkGuestbookRateLimit} from '@/lib/guestbook-rate-limit';
import { NextRequest, NextResponse } from 'next/server';
import { deleteGuestbook, updateGuestbook } from '@/lib/guestbook';
import { guestbookError } from '@/lib/guestbook-response';
import { revalidatePath } from 'next/cache';
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }>  }) {
  try {
    await checkGuestbookRateLimit(request);
    const { password } = await request.json();
    const result = await deleteGuestbook((await params).id, password);
    revalidatePath('/'); revalidatePath('/guestbook');
    return NextResponse.json(result);
  } catch (error) { return guestbookError(error); }
}
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }>  }) {
  try {
    await checkGuestbookRateLimit(request);
    const result = await updateGuestbook((await params).id, await request.json());
    revalidatePath('/'); revalidatePath('/guestbook');
    return NextResponse.json({ ok: true, result });
  } catch (error) { return guestbookError(error); }
}
