'use client';

import {
  useState, useEffect, useCallback,
} from 'react';

import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import Drawer from 'devextreme-react/drawer';

import Header from './Header';
import Sidebar from './Sidebar';

import { sessionSuccess } from '@/store/auth/authSlice';

const Layout = ({
  children,
  sessionUser,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { user, initialized } = useSelector(
    (state) => state.auth
  );

  const [opened, setOpened] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    dispatch(sessionSuccess(sessionUser));
  }, [sessionUser, dispatch]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');

    const update = () => {
      setIsMobile(media.matches);
      setOpened(!media.matches);
    };

    update();

    media.addEventListener('change', update);

    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (initialized && !user) {
      router.replace('/login');
      router.refresh();
    }
  }, [initialized, user, router]);

  const onMenuClick = useCallback(() => {
    setOpened((prev) => !prev);
  }, []);

  const onNavigate = useCallback(() => {
    if (isMobile) {
      setOpened(false);
    }
  }, [isMobile]);

  const renderSidebar = useCallback(() => (
    <Sidebar onNavigate={onNavigate} />
  ), [onNavigate]);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-100">

      <Header
        user={user || sessionUser}
        onMenuClick={onMenuClick}
      />

      <div className="min-h-0 flex-1">

        <Drawer
          opened={opened}
          position="left"
          openedStateMode={isMobile ? 'overlap' : 'shrink'}
          revealMode="slide"
          minSize={0}
          maxSize={256}
          shading={isMobile}
          closeOnOutsideClick={() => {
            if (isMobile) {
              setOpened(false);
              return true;
            }

            return false;
          }}
          render={renderSidebar}
          height="100%"
        >
          <main className="h-full overflow-auto p-4 md:p-6">
            {children}
          </main>
        </Drawer>

      </div>
    </div>
  );
};

export default Layout;
