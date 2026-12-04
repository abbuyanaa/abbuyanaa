'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import { logoutRequest, sessionRequest } from '@/reducers/auth';

export default function Home() {
  const dispatch = useDispatch();
  const { user, loading, initialized, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(sessionRequest());
  }, [dispatch]);

  return (
    <main>
      <h1>Hello World aaa</h1>
      {loading && <p>처리 중...</p>}
      {error && <p role="alert">{error}</p>}
      {initialized && !loading && (
        user ? (
          <>
            <p>{user.displayName || user.email || user.uid}님, 환영합니다.</p>
            {user.admin && <Link href="/admin">관리자 페이지</Link>}
            <button type="button" onClick={() => dispatch(logoutRequest())}>
              로그아웃
            </button>
          </>
        ) : error ? (
          <button type="button" onClick={() => dispatch(sessionRequest())}>
            다시 시도
          </button>
        ) : (
          <Link href="/login">로그인</Link>
        )
      )}
    </main>
  );
}
