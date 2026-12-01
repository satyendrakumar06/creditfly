import { Outlet } from 'react-router-dom';

export default function LoansLayout() {
  return (
    <div>
      <div aria-hidden="true" className="h-[calc(env(safe-area-inset-top)+4.25rem)] xl:h-[5.25rem]" />
      <Outlet />
    </div>
  );
}
