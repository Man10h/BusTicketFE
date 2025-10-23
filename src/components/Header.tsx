import React from 'react';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[var(--brand-500)] flex items-center justify-center text-white font-bold">BT</div>
            <div>
              <div className="text-lg font-semibold">BusTicket</div>
              <div className="text-xs text-slate-500">Đặt vé nhanh — An toàn</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <input
              className="form-input w-64"
              placeholder="Tìm tuyến, thành phố..."
              aria-label="search"
            />
          </div>
          <button className="btn-primary">Đặt vé</button>
          <button className="btn-ghost">Đăng nhập</button>
        </div>
      </div>
    </header>
  );
}