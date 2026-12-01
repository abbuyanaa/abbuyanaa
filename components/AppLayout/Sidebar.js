'use client';

import { useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';

import TreeView from 'devextreme-react/tree-view';
import { navigation } from './navigation';

const Sidebar = ({ onNavigate }) => {
  const router = useRouter();
  const pathname = usePathname();
  const treeRef = useRef(null);

  useEffect(() => {
    const instance = treeRef.current?.instance();

    if (!instance) return;

    instance.unselectAll();
    instance.selectItem(pathname);
    instance.expandItem(pathname);
  }, [pathname]);

  const onItemClick = ({ itemData }) => {
    if (!itemData?.path) return;

    router.push(itemData.path);
    onNavigate?.();
  };

  return (
    <aside className="admin-sidebar flex h-full w-64 flex-col border-r border-slate-200 bg-white">

      <div className="px-5 py-5">
        <p className="text-xs font-semibold tracking-wider text-slate-400">
          MAIN MENU
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3">
        <TreeView
          ref={treeRef}
          items={navigation}
          keyExpr="path"
          displayExpr="text"
          itemsExpr="items"
          selectionMode="single"
          selectByClick={true}
          focusStateEnabled={false}
          expandEvent="click"
          onItemClick={onItemClick}
          width="100%"
        />
      </div>

      <div className="border-t border-slate-200 p-4 text-xs text-slate-400">
        Admin System v1.0
      </div>

    </aside>
  );
};

export default Sidebar;
