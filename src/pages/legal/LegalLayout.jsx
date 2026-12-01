import {Outlet} from 'react-router-dom';

export default function LegalLayout() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden pt-28 md:pt-36 pb-20">
      <div aria-hidden="true" className="grid-bg absolute inset-0 pointer-events-none"/>
      <div aria-hidden="true" className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl pointer-events-none"/>
      <div aria-hidden="true" className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-mint/20 blur-3xl pointer-events-none"/>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Outlet/>
      </div>
    </div>
  );
}
