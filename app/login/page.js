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

    const formData = formRef.current?.instance()?.option('formData') || {};
    if (formData.email === '' || formData.password === '') {
      return;
    }

    dispatch(loginRequest(formData));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <i className="dx-icon-home text-2xl" />
          </div>

          <h1 className="text-2xl font-bold">
            Admin Panel
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            관리자 계정으로 로그인하세요.
          </p>
        </div>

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
          <SimpleItem
            dataField="email"
            editorType="dxTextBox"
            editorOptions={{
              mode: 'email',
              stylingMode: 'outlined',
              height: 46,
            }}
          >
            <Label text="이메일" />
            <RequiredRule />
            <EmailRule />
          </SimpleItem>

          <SimpleItem
            dataField="password"
            editorType="dxTextBox"
            editorOptions={{
              mode: 'password',
              stylingMode: 'outlined',
              height: 46,
            }}
          >
            <Label text="비밀번호" />
            <RequiredRule />
          </SimpleItem>

          <ButtonItem
            horizontalAlignment="stretch"
            buttonOptions={{
              text: '로그인',
              type: 'default',
              stylingMode: 'contained',
              useSubmitBehavior: true,
              height: 44,
              disabled: loading,
              onClick: onSubmit,
            }}
          />
        </Form>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          Firebase Authentication
        </p>
      </div>

      <LoadPanel
        visible={loading}
        shading={true}
        message="처리 중..."
      />
    </div>
  );
};

export default LoginPage;
