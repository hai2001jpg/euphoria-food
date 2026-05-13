function ContactDetails() {
    return (
        <div className="flex flex-col w-full font-sans">
            <div className="flex flex-row gap-4 p-4 border border-white/10 items-center">
                <svg xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="w-8 h-8 text-primary p-2 border border-primary-dark bg-surface-dark"
                    viewBox="0 0 16 16">
                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                </svg>
                <div className="flex flex-col gap-1">
                    <p className="text-text-muted uppercase text-xs mb-1">
                        Adresa
                    </p>
                    <p className="text-white text-sm">
                        Námestie osloboditeľov 22
                    </p>
                    <p className="text-white text-sm">
                        040 01 Košice
                    </p>
                </div>
            </div>
            <div className="flex flex-row gap-4 p-4 border border-white/10 items-center">
                <svg xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="w-8 h-8 text-primary p-2 border border-primary-dark bg-surface-dark"
                    viewBox="0 0 16 16">
                    <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                </svg>
                <div className="flex flex-col gap-1 w-full">
                    <p className="text-text-muted uppercase text-xs mb-1">
                        Otváracie hodiny
                    </p>
                    <div className="flex flex-row justify-between w-full pr-4">
                        <p className="text-white text-sm">
                            Pondelok - Piatok
                        </p>
                        <p className="text-white text-sm">
                            9:00 - 21:00
                        </p>
                    </div>
                    <div className="flex flex-row justify-between w-full pr-4">
                        <p className="text-white text-sm">
                            Sobota - Nedeľa
                        </p>
                        <p className="text-white text-sm">
                            10:00 - 21:00
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex flex-row gap-4 p-4 border border-white/10 items-center">
                <svg xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="w-8 h-8 text-primary p-2 border border-primary-dark bg-surface-dark"
                    viewBox="0 0 16 16">
                    <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
                </svg>
                <div className="flex flex-col gap-1">
                    <p className="text-text-muted uppercase text-xs mb-1">
                        Telefón
                    </p>
                    <a href="tel:+421944377322" className="text-white text-sm hover:text-primary transition-colors duration-300">
                        +421 944 377 322
                    </a>
                </div>
            </div>
        </div>
    );
}

export default ContactDetails;