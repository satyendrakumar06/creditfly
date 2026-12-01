import { Outlet } from 'react-router-dom';
import PayslipModal from './PayslipModal';

export default function PayrollLayout() {
  return (
    <div>
      <div aria-hidden="true" className="h-[calc(env(safe-area-inset-top)+4.25rem)] xl:h-[5.25rem]" />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <PayslipModal />
    </div>
  );
}
