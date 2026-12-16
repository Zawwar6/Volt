export default function AgeGate({ status, onConfirm, onDeny }) {
  const denied = status === 'denied';

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 py-10 text-snow">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        aria-describedby="age-gate-description"
        className="w-full max-w-md border border-white/10 bg-card p-7 text-center shadow-2xl sm:p-10"
      >
        <p className="mb-6 font-display text-sm font-bold tracking-[0.3em] text-volt">VOLT</p>
        <h1 id="age-gate-title" className="text-3xl font-bold sm:text-4xl">
          {denied ? 'Access restricted' : 'Are you 21 or older?'}
        </h1>
        <p id="age-gate-description" className="mt-4 text-sm leading-relaxed text-mute">
          {denied
            ? 'You must be at least 21 years old to enter this website.'
            : 'Please confirm that you are at least 21 years old to continue.'}
        </p>
        {!denied && (
          <div className="mt-8 grid gap-3">
            <button
              type="button"
              onClick={onConfirm}
              className="w-full bg-volt px-5 py-3 font-semibold text-ink transition-colors hover:bg-volt/90"
            >
              Yes, I am 21 or older
            </button>
            <button
              type="button"
              onClick={onDeny}
              className="w-full border border-white/20 px-5 py-3 font-medium text-snow transition-colors hover:border-white/40"
            >
              No, I am under 21
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
