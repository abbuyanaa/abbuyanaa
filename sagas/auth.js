import { call, put, takeLatest, takeLeading, all } from 'redux-saga/effects';

import {
  signInWithEmailAndPassword, signOut, setPersistence, inMemoryPersistence,
} from 'firebase/auth';

import { auth } from '@/firebase/firebaseClient';

import {
  loginRequest, loginSuccess,
  loginFailure,
  sessionRequest, sessionSuccess, sessionFailure,
  logoutRequest, logoutSuccess,
} from '@/reducers/auth';

const SESSION_URL = '/api/auth/session';

function* loginSaga({ payload }) {
  try {
    const { email, password } = payload;

    yield call(
      setPersistence,
      auth,
      inMemoryPersistence
    );

    const credential = yield call(
      signInWithEmailAndPassword,
      auth,
      email,
      password
    );

    const idToken = yield call(
      [credential.user, credential.user.getIdToken]
    );

    yield call(signOut, auth);

    const response = yield call(fetch, SESSION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'same-origin',
      body: JSON.stringify({ idToken }),
    });

    const result = yield call([response, response.json]);

    if (!response.ok) {
      throw new Error(result.message);
    }

    yield put(loginSuccess(result.user));

  } catch (error) {
    try {
      yield call(signOut, auth);
    } catch (signOutError) {
      console.error('Firebase sign-out failed:', signOutError);
    }
    yield put(loginFailure(error.message));
  }
}

function* sessionSaga() {
  try {
    const response = yield call(fetch, SESSION_URL, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Session check failed');
    }

    const result = yield call([response, response.json]);

    yield put(sessionSuccess(result.user));
  } catch (error) {
    yield put(sessionFailure(error.message));
  }
}

function* logoutSaga() {
  try {
    yield call(signOut, auth);

    const response = yield call(fetch, SESSION_URL, {
      method: 'DELETE',
      credentials: 'same-origin',
    });

    if (!response.ok) {
      throw new Error('로그아웃 실패');
    }

    yield put(logoutSuccess());
  } catch (error) {
    yield put(loginFailure(error.message));
  }
}

export default function* authSaga() {
  yield all([
    takeLeading(loginRequest.type, loginSaga),
    takeLatest(sessionRequest.type, sessionSaga),
    takeLeading(logoutRequest.type, logoutSaga),
  ]);
}