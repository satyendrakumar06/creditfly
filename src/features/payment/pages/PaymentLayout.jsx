import { Outlet } from 'react-router-dom';

export default function PaymentLayout() {
  return (
    <div>
      <div aria-hidden="true" className="h-[calc(env(safe-area-inset-top)+4.25rem)] lg:h-[5.25rem]" />
      <Outlet />
    </div>
  );
}
