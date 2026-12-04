export const navigation = [
  {
    id: 'dashboard',
    text: 'Dashboard',
    icon: 'home',
    path: '/admin',
  },
  {
    id: 'users',
    text: '사용자 관리',
    icon: 'group',
    items: [
      {
        id: 'user-list',
        text: '사용자 목록',
        path: '/users',
      },
      {
        id: 'user-role',
        text: '권한 관리',
        path: '/users/roles',
      },
    ],
  },
  {
    id: 'contents',
    text: '콘텐츠 관리',
    icon: 'folder',
    items: [
      {
        id: 'content-list',
        text: '콘텐츠 목록',
        path: '/contents',
      },
      {
        id: 'category',
        text: '카테고리',
        path: '/contents/categories',
      },
    ],
  },
  {
    id: 'settings',
    text: '시스템 설정',
    icon: 'preferences',
    items: [
      {
        id: 'general',
        text: '기본 설정',
        path: '/settings',
      },
      {
        id: 'logs',
        text: '로그 관리',
        path: '/settings/logs',
      },
    ],
  },
];