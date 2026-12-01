import { redirect } from 'next/navigation';

import Layout from '@/components/layout/Layout';
import { getSessionUser } from '@/firebase/session';

const AdminLayout = async ({
  children,
}) => {
  const user = await getSessionUser();

  if (!user || !user.admin) {
    redirect('/login');
  }

  return (
    <Layout sessionUser={user}>
      {children}
    </Layout>
  );
};

export default AdminLayout;
