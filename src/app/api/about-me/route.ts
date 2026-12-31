import { NextResponse } from 'next/server';
import { readAboutMe } from '@/lib/about-me';
export async function GET(){try {return NextResponse.json(await readAboutMe());}catch {return NextResponse.json({error:'Unavailable'},{status:502});}}
