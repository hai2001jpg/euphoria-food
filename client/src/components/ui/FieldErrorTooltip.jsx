function FieldErrorTooltip({ id, message }) {
    if (!message) {
        return null;
    }

    return (
        <p
            id={id}
            role="alert"
            className="relative mt-2 flex w-full max-w-full items-start gap-2 border border-red-500/35 
            bg-red-950/95 px-3 py-2 font-sans text-xs leading-5 text-red-100 shadow-[0_14px_40px_rgba(0,0,0,0.35)] 
            sm:absolute sm:right-2 sm:top-2 sm:z-20 sm:mt-0 sm:w-fit sm:max-w-[min(16rem,calc(100%-1rem))]"
        >
            <span className="hidden sm:absolute sm:right-4 sm:-top-1.25 sm:block sm:h-2.5 sm:w-2.5 
            sm:rotate-45 sm:border-l sm:border-t sm:border-red-500/35 sm:bg-red-950" />
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-500 
            font-sans text-[0.65rem] font-bold leading-none text-white">
                !
            </span>
            <span>{message}</span>
        </p>
    );
}

export default FieldErrorTooltip;
