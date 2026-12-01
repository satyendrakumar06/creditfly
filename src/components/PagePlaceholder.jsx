export default function PagePlaceholder({ title }) {
    const [first, ...rest] = title.split(' ');
    return (
        <main className="min-h-[60vh] px-4 py-16 sm:px-6">
            <section className="mx-auto max-w-5xl rounded-[28px] border border-brand/20 bg-card p-6 md:p-10">
                <h1 className="page-title">
                    {rest.length ? <>{first}<br /><span className="grad-text">{rest.join(' ')}</span></> : <span className="grad-text">{title}</span>}
                </h1>
                <p className="mt-3 max-w-2xl text-mute">Add the {title} page content here.</p>
            </section>
        </main>
    );
}
