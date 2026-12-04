'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import Form, {
  SimpleItem,
  Label,
  RequiredRule,
  EmailRule,
  ButtonItem,
} from 'devextreme-react/form';

import LoadPanel from 'devextreme-react/load-panel';

import {
  loginRequest,
  sessionRequest,
} from '@/reducers/auth';

const LoginPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { user, loading, error } = useSelector(
    (state) => state.auth
  );

  const formRef = useRef();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    dispatch(sessionRequest());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      router.replace('/');
      router.refresh();
    }
  }, [user, router]);

  const onSubmit = (e) => {
    e.preventDefault();

    const form = formRef.current?.instance();
    if (!form || !form.validate().isValid) {
      return;
    }

    dispatch(loginRequest(form.option('formData')));
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          {/* Logo Section */}
          <div className="login-header">
            <div className="login-logo">
              <i className="dx-icon-home" />
            </div>

            <h1 className="login-title">로그인</h1>
            <p className="login-subtitle">계정에 접속하여 계속하세요</p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="login-form">
            <Form
              ref={formRef}
              formData={formData}
              labelMode="floating"
              showColonAfterLabel={false}
              onFieldDataChanged={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  [e.dataField]: e.value,
                }));
              }}
              disabled={loading}
            >
              <div className="form-group">
                <div className="form-input-wrapper">
                  <SimpleItem
                    dataField="email"
                    editorType="dxTextBox"
                    editorOptions={{
                      mode: 'email',
                      stylingMode: 'outlined',
                      height: 48,
                      placeholder: '이메일 주소를 입력하세요',
                    }}
                  >
                    <Label text="이메일" />
                    <RequiredRule />
                    <EmailRule />
                  </SimpleItem>
                  <div className="form-icon">
                    <i className="dx-icon-email" />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <div className="form-input-wrapper">
                  <SimpleItem
                    dataField="password"
                    editorType="dxTextBox"
                    editorOptions={{
                      mode: showPassword ? 'text' : 'password',
                      stylingMode: 'outlined',
                      height: 48,
                      placeholder: '비밀번호를 입력하세요',
                    }}
                  >
                    <Label text="비밀번호" />
                    <RequiredRule />
                  </SimpleItem>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="toggle-password-btn"
                  >
                    <i className={`dx-icon-${showPassword ? 'closed' : 'clear'}`} />
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input
                    type="checkbox"
                    disabled={loading}
                  />
                  <label>로그인 유지</label>
                </label>
                <a href="#" className="forgot-password-link">
                  비밀번호 찾기
                </a>
              </div>

              <ButtonItem
                horizontalAlignment="stretch"
                buttonOptions={{
                  text: loading ? '로그인 중...' : '로그인',
                  type: 'default',
                  stylingMode: 'contained',
                  useSubmitBehavior: true,
                  height: 48,
                  disabled: loading,
                  elementAttr: {
                    class: 'login-button'
                  }
                }}
              />
            </Form>
          </form>

          {/* Error Message */}
          {error && (
            <div role="alert" className="error-message">
              <i className="dx-icon-error error-icon" />
              <div className="error-text">{error}</div>
            </div>
          )}

          {/* Divider */}
          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">또는</span>
            <div className="divider-line" />
          </div>

          {/* Sign Up Link */}
          <div className="signup-section">
            <p className="signup-text">
              계정이 없으신가요?{' '}
              <a href="/signup" className="signup-link">
                가입하기
              </a>
            </p>
          </div>

          {/* Footer */}
          <p className="login-footer">Firebase Authentication</p>
        </div>

        {/* Features info */}
        <div className="info-cards">
          <div className="info-card">
            <i className="dx-icon-lock info-icon" />
            <p className="info-title">보안</p>
          </div>
          <div className="info-card">
            <i className="dx-icon-privacy info-icon" />
            <p className="info-title">개인정보</p>
          </div>
          <div className="info-card">
            <i className="dx-icon-info info-icon" />
            <p className="info-title">지원</p>
          </div>
        </div>
      </div>

      <LoadPanel
        visible={loading}
        shading={true}
        message="로그인 중..."
      />
    </div>
  );
};

export default LoginPage;
