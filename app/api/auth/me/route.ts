import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import { getUserByEmail } from '@/lib/db';

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        return NextResponse.json({ user: null });
    }

    const payload = await verifyJWT(token) as any;

    if (!payload || !payload.email) {
        return NextResponse.json({ user: null });
    }

    const user = await getUserByEmail(payload.email);

    if (!user) {
        return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } });
}
