
import { useLocation, useNavigate } from "react-router-dom";
import { navItems } from "@/lib/utils";

const orderLinks = [
    {
        label: "Wolt",
        href: "https://wolt.com/sk/svk/kosice/restaurant/euphoria-ke",
    },
    {
        label: "Bolt Food",
        href: "https://food.bolt.eu/sk-sk/401-kosice/p/22841-euphoria/",
    },
    {
        label: "Bistro.sk",
        href: "https://www.bistro.sk/restauracia/euphoria",
    },
    {
        label: "Telefón",
        href: "tel:+421944377322",
    },
];

const socialLinks = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/euphoria.sk/",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/euphoriafoodsk/",
    },
];

const socialIcons = [
    {
        label: "Instagram",
        shortLabel: "IG",
        href: "https://www.instagram.com/euphoria.sk/",
    },
    {
        label: "Facebook",
        shortLabel: "FB",
        href: "https://www.facebook.com/euphoriafoodsk/",
    },
    {
        label: "E-mail",
        shortLabel: "@",
        href: "mailto:euphoria.svk@gmail.com",
    },
];

const externalLinkProps = {
    rel: "noreferrer",
    target: "_blank",
};

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const currentYear = new Date().getFullYear();

    const handleNavigation = (hash) => {
        if (location.pathname !== "/") {
            navigate(`/${hash}`);
            return;
        }

        const targetSection = document.getElementById(hash.replace("#", ""));
        if (!targetSection) {
            navigate(`/${hash}`);
            return;
        }

        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <footer className="bg-surface-dark px-5 py-14 text-surface border-t border-primary/15 sm:px-8 lg:px-14 lg:py-20">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
                <div className="grid gap-10 justify-center border-b border-white/6 pb-10 md:grid-cols-2 
                xl:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] xl:gap-16 xl:pb-16">
                    <div className="max-w-sm">
                        <button
                            type="button"
                            onClick={() => handleNavigation("#hero")}
                            className="poppins mb-4 block cursor-pointer text-left text-xl font-extrabold tracking-[0.28em] 
                            text-surface uppercase"
                        >
                            <img
                                src="/assets/euphoria-logo.png"
                                alt="Euphoria"
                                width="337"
                                height="159"
                                className="h-auto w-48"
                                loading="lazy"
                            />
                        </button>
                    </div>

                    <div>
                        <h3 className="mb-6 font-mono text-[0.7rem] font-medium tracking-[0.2em] text-primary uppercase">
                            Navigácia
                        </h3>
                        <ul className="space-y-3">
                            {navItems.map((item) => (
                                <li key={item.hash}>
                                    <button
                                        type="button"
                                        onClick={() => handleNavigation(item.hash)}
                                        className="cursor-pointer text-sm text-white/45 transition-colors duration-200 
                                        hover:text-surface"
                                    >
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 font-mono text-[0.7rem] font-medium tracking-[0.2em] text-primary uppercase">
                            Objednávka
                        </h3>
                        <ul className="space-y-3">
                            {orderLinks.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        {...(item.href.startsWith("http") ? externalLinkProps : {})}
                                        className="text-sm text-white/45 transition-colors duration-200 hover:text-surface"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 font-mono text-[0.7rem] font-medium tracking-[0.2em] text-primary uppercase">
                            Sledujte nás
                        </h3>
                        <ul className="space-y-3">
                            {socialLinks.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        {...(item.href.startsWith("http") ? externalLinkProps : {})}
                                        className="text-sm text-white/45 transition-colors duration-200 hover:text-surface"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/25">
                        © {currentYear} Euphoria, Košice.
                    </p>

                    <div className="flex gap-3">
                        {socialIcons.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                aria-label={item.label}
                                {...(item.href.startsWith("http") ? externalLinkProps : {})}
                                className="flex h-9 w-9 items-center justify-center border border-white/10 text-xs font-bold tracking-[0.05em] text-white/40 transition-colors duration-200 hover:border-primary hover:text-primary"
                            >
                                {item.shortLabel}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
