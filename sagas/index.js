import { all, fork } from 'redux-saga/effects';
import authSaga from '@auth/auth';

export default function* rootSaga() {
  yield all([
    fork(authSaga),
  ]);
}