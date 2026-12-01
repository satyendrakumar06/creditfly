import { Navigate, Route, Routes } from 'react-router-dom';
import PaymentLayout from './pages/PaymentLayout';
import PaymentGateway from './pages/PaymentGateway';
import PaymentLinksPage from './pages/PaymentLinksPage';
import UpiPaymentsPage from './pages/UpiPaymentsPage';
import StandardCheckoutPage from './pages/StandardCheckoutPage';
import InstantSettlementsPage from './pages/InstantSettlementsPage';
import ScanToPayQrStandPage from './pages/ScanToPayQrStandPage';
import SmartSpeakerPage from './pages/SmartSpeakerPage';
import SmartPosPage from './pages/SmartPosPage';
import DynamicQrWithCallbackPage from './pages/DynamicQrWithCallbackPage';
import InstantPayoutsPage from './pages/InstantPayoutsPage';
import BulkPayoutPage from './pages/BulkPayoutPage';
import PayoutConnectedBankingPage from './pages/PayoutConnectedBankingPage';
import PayoutVirtualAccountsPage from './pages/PayoutVirtualAccountsPage';
// Payment Gateway division: self-contained module mounted at /payment-gateway/*
export default function PaymentRoot() {
    return <Routes><Route element={<PaymentLayout />}>
        <Route index element={<Navigate to="/online-payments/payment-gateway" replace />} />
        <Route path="payment-gateway" element={<PaymentGateway />} />
        <Route path="upi-payments" element={<UpiPaymentsPage />} />
        <Route path="standard-checkout" element={<StandardCheckoutPage />} />
        <Route path="instant-settlements" element={<InstantSettlementsPage />} />
        <Route path="scan-to-pay-qr-stand" element={<ScanToPayQrStandPage />} />
        <Route path="smart-speaker" element={<SmartSpeakerPage />} />
        <Route path="smart-pos" element={<SmartPosPage />} />
        <Route path="dynamic-qr-with-callback" element={<DynamicQrWithCallbackPage />} />
        <Route path="instant-payouts" element={<InstantPayoutsPage />} />
        <Route path="bulk-payout" element={<BulkPayoutPage />} />
        <Route path="connected-banking" element={<PayoutConnectedBankingPage />} />
        <Route path="virtual-accounts" element={<PayoutVirtualAccountsPage />} />
        <Route path="payment-links" element={<PaymentLinksPage />} />
        <Route path="*" element={<Navigate to="/online-payments/payment-gateway" replace />} /></Route></Routes>
}