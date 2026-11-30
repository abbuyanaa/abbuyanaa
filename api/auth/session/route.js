import { NextResponse } from 'next/server';
import { adminAuth } from '@/firebase/firebaseAdmin';
import { getSessionUser } from '@/firebase/session';

export const runtime = 'nodejs';

const expiresIn = 5 * 24 * 60 * 60 * 1000;

function isSameOrigin(request) {
  const origin = request.headers.get('origin');

  return origin === process.env.APP_ORIGIN;
}

// 로그인 세션 생성
export async function POST(request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { message: 'Forbidden' },
      { status: 403 }
    );
  }

  try {
    const { idToken } = await request.json();

    const decoded = await adminAuth.verifyIdToken(
      idToken,
      true
    );

    const now = Math.floor(Date.now() / 1000);

    if (now - decoded.auth_time > 300) {
      throw new Error('Recent login required');
    }

    // 관리자 권한 확인
    if (decoded.admin !== true) {
      return NextResponse.json(
        { message: '관리자 권한이 없습니다.' },
        { status: 403 }
      );
    }

    const session = await adminAuth.createSessionCookie(
      idToken,
      { expiresIn }
    );

    const response = NextResponse.json({
      success: true,
      user: {
        uid: decoded.uid,
        email: decoded.email ?? '',
        displayName: decoded.name ?? '',
        admin: true,
      },
    });

    response.cookies.set('session', session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: expiresIn / 1000,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: '로그인 인증 실패' },
      { status: 401 }
    );
  }
}

// 세션 확인
export async function GET() {
  const user = await getSessionUser();

  return NextResponse.json(
    { user: user?.admin ? user : null },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}

// 로그아웃
export async function DELETE(request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { message: 'Forbidden' },
      { status: 403 }
    );
  }

  const response = NextResponse.json({
    success: true,
  });

  response.cookies.set('session', '', {
    path: '/',
    httpOnly: true,
    maxAge: 0,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  return response;
}