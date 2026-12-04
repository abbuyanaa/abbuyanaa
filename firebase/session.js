import 'server-only';

import { cookies } from 'next/headers';
import { adminAuth } from './firebaseAdmin';

export async function getSessionUser() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value;

  if (!session) return null;

  try {
    const user = await adminAuth.verifySessionCookie(
      session,
      true
    );

    return {
      uid: user.uid,
      email: user.email ?? '',
      displayName: user.name ?? '',
      photoURL: user.picture ?? '',
      admin: user.admin === true,
    };
  } catch (error) {
    if ([
      'auth/argument-error',
      'auth/invalid-session-cookie',
      'auth/session-cookie-expired',
      'auth/session-cookie-revoked',
      'auth/user-disabled',
      'auth/user-not-found',
    ].includes(error.code)) {
      return null;
    }
    throw error;
  }
}