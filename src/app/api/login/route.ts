import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { phone, password } = await request.json();

  // Mock authentication (replace with real DB check + bcrypt)
  if (phone === '+254700000000' && password === 'password123') {
    const token = 'mock-jwt-bearer-token-12345'; // In real backend: use jsonwebtoken to sign

    const response = NextResponse.json({ message: 'Login successful' });
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });

    return response;
  }

  return NextResponse.json({ message: 'Invalid phone or password' }, { status: 401 });
}