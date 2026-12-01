import { Navigate, Route, Routes } from 'react-router-dom';
import PayrollSoftwarePage from './pages/PayrollSoftwarePage';
import BillingSoftwarePage from './pages/BillingSoftwarePage';
import AccountingSoftwarePage from './pages/AccountingSoftwarePage';
import GstSoftwarePage from './pages/GstSoftwarePage';
import InvoicesPage from './pages/InvoicesPage';

export default function SoftwareRoot() {
    return (
        <>
            <div aria-hidden="true" className="h-[calc(env(safe-area-inset-top)+4.25rem)] lg:h-[5.25rem]" />
            <Routes>
                <Route index element={<Navigate to="payroll-software" replace />} />
                <Route path="payroll-software" element={<PayrollSoftwarePage />} />
                <Route path="billing-software" element={<BillingSoftwarePage />} />
                <Route path="accounting-software" element={<AccountingSoftwarePage />} />
                <Route path="gst-software" element={<GstSoftwarePage />} />
                <Route path="invoices" element={<InvoicesPage />} />
                <Route path="*" element={<Navigate to="/software" replace />} />
            </Routes>
        </>
    );
}
