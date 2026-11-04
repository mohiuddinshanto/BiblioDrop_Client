export default function BookDetailsLoading() {
    return (
        <main
            className="flex min-h-screen w-full items-center justify-center bg-white px-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
            aria-busy="true"
            aria-live="polite"
        >
            <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-10 py-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
                <div className="relative mb-5 h-14 w-14" role="status" aria-label="Loading book details">
                    <div className="absolute inset-0 rounded-full border-[5px] border-slate-200 dark:border-slate-700" />
                    <div className="absolute inset-0 animate-spin rounded-full border-[5px] border-amber-600 border-t-transparent dark:border-amber-400 dark:border-t-transparent" />
                    <div className="absolute inset-[14px] rounded-full bg-amber-100 dark:bg-amber-950" />
                </div>
                <p className="text-base font-semibold">Loading book details</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Please wait a moment…</p>
            </div>
        </main>
    );
}
