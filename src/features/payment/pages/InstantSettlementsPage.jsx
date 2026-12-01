import { Link } from 'react-router-dom';
import { P } from '../data/content';

export default function InstantSettlementsPage() {
    return (
        <main className="min-h-[60vh] px-4 py-16 sm:px-6">
            <div className="mx-auto max-w-5xl rounded-[28px] border border-brand/20 bg-card p-6 md:p-10">
                <h1 className="page-title mt-5">Instant <span className="grad-text">Settlements</span></h1>
                <p className="mt-3 max-w-2xl text-mute">
                    Add the complete Instant Settlements page content here.
                </p>
                <Link to={`${P}/payment-gateway`} className="btn-p site-button mt-8 inline-flex">
                    Back to Payment Gateway
                </Link>
            </div>
        </main>
    );
}
