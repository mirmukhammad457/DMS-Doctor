const DentistCardSkeleton = () => {
    return (
        <div className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5">
            <div className="h-12 w-12 shrink-0 rounded-full bg-muted animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-muted via-secondary to-muted" />
            <div className="flex-1 space-y-2.5">
                <div className="h-4 w-36 rounded-lg bg-muted animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-muted via-secondary to-muted" />
                <div className="h-3 w-48 rounded-lg bg-muted animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-muted via-secondary to-muted" />
            </div>
            <div className="h-8 w-14 rounded-lg bg-muted animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-muted via-secondary to-muted" />
        </div>
    );
};

export default DentistCardSkeleton;
