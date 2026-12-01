import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; const PaymentRoot = lazy(() => import('./features/payment')); const SoftwareRoot = lazy(() => import('./features/software'));
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import LoansLayout from './pages/loans/LoansLayout';
import LoansHome from './pages/loans/LoansHome';
import PersonalLoanPage from './pages/loans/PersonalLoanPage';
import LoanAgainstPropertyPage from './pages/loans/LoanAgainstPropertyPage';
import BusinessLoanPage from './pages/loans/BusinessLoanPage';
import TwoWheelerLoanPage from './pages/loans/TwoWheelerLoanPage';
import LoanAgainstMutualFundsPage from './pages/loans/LoanAgainstMutualFundsPage';
import SubscriptionsPage from './features/payment/pages/SubscriptionsPage';
import LegalLayout from './pages/legal/LegalLayout';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsOfService from './pages/legal/TermsOfService';
import DisclaimerPage from './pages/legal/DisclaimerPage';
import RefundPolicyPage from './pages/legal/RefundPolicyPage';
import GrievancePage from './pages/legal/GrievancePage';
export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="services" element={<Services />} />
    <Route path="loans" element={<LoansLayout />}><Route index element={<LoansHome />} /><Route path="loan-against-property" element={<LoanAgainstPropertyPage />} /><Route path="personal-loan" element={<PersonalLoanPage />} /><Route path="business-loan" element={<BusinessLoanPage />} /><Route path="two-wheeler-loan" element={<TwoWheelerLoanPage />} /><Route path="loan-against-mutual-funds" element={<LoanAgainstMutualFundsPage />} /></Route>
    <Route path="loans/*" element={<Navigate to="/loans" replace />} />
    <Route path="subscriptions" element={<Navigate to="/online-payments/subscriptions" replace />} />
    <Route path="online-payments/subscriptions" element={<SubscriptionsPage />} />
    <Route path="online-payments" element={<Navigate to="/online-payments/payment-gateway" replace />} />
    <Route path="online-payments/*" element={<Suspense fallback={<div className="min-h-[60vh]" />}><PaymentRoot /></Suspense>} />
    <Route path="in-store-payments" element={<Navigate to="/in-store-payments/scan-to-pay-qr-stand" replace />} />
    <Route path="in-store-payments/*" element={<Suspense fallback={<div className="min-h-[60vh]" />}><PaymentRoot /></Suspense>} />
    <Route path="payouts" element={<Navigate to="/payouts/instant-payouts" replace />} />
    <Route path="payouts/*" element={<Suspense fallback={<div className="min-h-[60vh]" />}><PaymentRoot /></Suspense>} />
    <Route path="software/*" element={<Suspense fallback={<div className="min-h-[60vh]" />}><SoftwareRoot /></Suspense>} />
    <Route path="payment-gateway" element={<Navigate to="/online-payments/payment-gateway" replace />} />
    <Route path="payment-gateway/*" element={<Navigate to="/online-payments/payment-gateway" replace />} />
    <Route path="payroll/*" element={<Navigate to="/software/payroll-software" replace />} />
    <Route path="legal" element={<LegalLayout />}>
      <Route index element={<Navigate to="/legal/privacy" replace />} />
      <Route path="privacy" element={<PrivacyPolicy />} />
      <Route path="terms" element={<TermsOfService />} />
      <Route path="disclaimer" element={<DisclaimerPage />} />
      <Route path="refunds" element={<RefundPolicyPage />} />
      <Route path="grievance" element={<GrievancePage />} />
    </Route>
    <Route path="privacy" element={<Navigate to="/legal/privacy" replace />} />
    <Route path="terms" element={<Navigate to="/legal/terms" replace />} />
    <Route path="disclaimer" element={<Navigate to="/legal/disclaimer" replace />} />
    <Route path="refund-policy" element={<Navigate to="/legal/refunds" replace />} />
    <Route path="grievance-redressal" element={<Navigate to="/legal/grievance" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} /></Route>
  </Routes>
}