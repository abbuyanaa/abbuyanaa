// reducers/index.js

import { combineReducers } from 'redux';

import auth from './auth';

// 개별 리듀서들을 결합
const combinedReducer = combineReducers({
  auth,
});

// HYDRATE 제거 후 상태 초기화 지원
// preloadedState가 있으면 자동으로 반영됨
const rootReducer = (state = undefined, action) => (
  combinedReducer(state, action)
);

export default rootReducer;
