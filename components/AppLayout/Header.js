'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';

import Toolbar, { Item } from 'devextreme-react/toolbar';
import DropDownButton from 'devextreme-react/drop-down-button';

import { logoutRequest } from '@/store/auth/authSlice';

const Header = ({
  user,
  onMenuClick,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const menuOptions = useMemo(() => ({
    icon: 'menu',
    stylingMode: 'text',
    hint: '메뉴 열기 / 닫기',
    onClick: onMenuClick,
  }), [onMenuClick]);

  const profileItems = [
    {
      id: 'profile',
      text: '내 정보',
      icon: 'user',
    },
    {
      id: 'settings',
      text: '설정',
      icon: 'preferences',
    },
    {
      id: 'logout',
      text: '로그아웃',
      icon: 'runner',
    },
  ];

  const onProfileClick = ({ itemData }) => {
    switch (itemData.id) {
      case 'profile':
        router.push('/profile');
        break;

      case 'settings':
        router.push('/settings');
        break;

      case 'logout':
        dispatch(logoutRequest());
        break;

      default:
        break;
    }
  };

  return (
    <header className="admin-header flex h-16 shrink-0 items-center border-b border-slate-200 bg-white px-4">

      <Toolbar width="100%">

        <Item
          location="before"
          widget="dxButton"
          options={menuOptions}
        />

        <Item
          location="before"
          render={() => (
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <i className="dx-icon-home" />
              </div>

              <span className="hidden text-lg font-bold text-slate-800 sm:block">
                Admin Panel
              </span>
            </div>
          )}
        />

        <Item
          location="after"
          widget="dxButton"
          options={{
            icon: 'bell',
            stylingMode: 'text',
            hint: '알림',
            onClick: () => router.push('/notifications'),
          }}
        />

        <Item
          location="after"
          render={() => (
            <DropDownButton
              icon="user"
              text={
                user?.displayName ||
                user?.email ||
                'Admin'
              }
              items={profileItems}
              keyExpr="id"
              displayExpr="text"
              stylingMode="text"
              dropDownOptions={{
                width: 200,
              }}
              onItemClick={onProfileClick}
            />
          )}
        />

      </Toolbar>
    </header>
  );
};

export default Header;
