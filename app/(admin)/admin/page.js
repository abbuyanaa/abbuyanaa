'use client';

import Chart, {
  Series, ArgumentAxis, ValueAxis, Legend, Tooltip,
} from 'devextreme-react/chart';

import DataGrid, {
  Column, Paging, SearchPanel, HeaderFilter,
} from 'devextreme-react/data-grid';

const cards = [
  {
    title: '전체 사용자',
    value: '1,248',
    icon: 'group',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: '활성 사용자',
    value: '856',
    icon: 'check',
    color: 'bg-green-100 text-green-600',
  },
  {
    title: '신규 가입',
    value: '32',
    icon: 'add',
    color: 'bg-violet-100 text-violet-600',
  },
  {
    title: '전체 콘텐츠',
    value: '428',
    icon: 'folder',
    color: 'bg-orange-100 text-orange-600',
  },
];

const chartData = [
  { month: '1월', users: 120 },
  { month: '2월', users: 180 },
  { month: '3월', users: 150 },
  { month: '4월', users: 240 },
  { month: '5월', users: 210 },
  { month: '6월', users: 320 },
];

const users = [
  {
    id: 1,
    name: 'Admin',
    email: 'admin@example.com',
    role: '관리자',
    active: true,
  },
  {
    id: 2,
    name: 'User 01',
    email: 'user01@example.com',
    role: '일반 사용자',
    active: true,
  },
];

const DashboardPage = () => {
  return (
    <div className="space-y-5">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          관리자 시스템 현황
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {cards.map((card) => (
          <div
            key={card.title}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5"
          >
            <div>
              <p className="text-sm text-slate-500">
                {card.title}
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {card.value}
              </h2>
            </div>

            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
              <i className={`dx-icon-${card.icon} text-xl`} />
            </div>
          </div>
        ))}

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">

        <h3 className="mb-4 font-semibold">
          월별 사용자 가입 현황
        </h3>

        <Chart
          dataSource={chartData}
          height={280}
        >
          <Series
            type="bar"
            argumentField="month"
            valueField="users"
            name="가입 사용자"
            color="#3b82f6"
          />

          <ArgumentAxis />
          <ValueAxis />
          <Legend visible={false} />
          <Tooltip enabled={true} />
        </Chart>

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">

        <h3 className="mb-4 font-semibold">
          최근 가입 사용자
        </h3>

        <DataGrid
          dataSource={users}
          keyExpr="id"
          showBorders={true}
          showRowLines={true}
          showColumnLines={false}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
        >
          <SearchPanel visible={true} />
          <HeaderFilter visible={true} />
          <Paging defaultPageSize={10} />

          <Column dataField="name" caption="사용자명" />
          <Column dataField="email" caption="이메일" />
          <Column dataField="role" caption="권한" />

          <Column
            dataField="active"
            caption="활성 여부"
            dataType="boolean"
          />
        </DataGrid>

      </div>
    </div>
  );
};

export default DashboardPage;
