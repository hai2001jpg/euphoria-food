import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/utils";

const languageOptions = ["sk", "en"];

const linkBaseClass =
    "font-sans text-white transition-colors duration-200 hover:text-white/75";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isNavbarHidden, setIsNavbarHidden] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [language, setLanguage] = useState("sk");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        let hideTimeout;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setIsScrolled(currentScrollY > 20);
            setIsNavbarHidden(false);

            clearTimeout(hideTimeout);

            // hide nav after 2 seconds no scrolling
            hideTimeout = setTimeout(() => {
                if (currentScrollY > 100 && !isMobileMenuOpen) {
                    setIsNavbarHidden(true);
                }
            }, 2000);

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearTimeout(hideTimeout);
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        if (!location.hash) {
            return;
        }

        const sectionId = location.hash.replace("#", "");
        const scrollToSection = () => {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        };

        requestAnimationFrame(scrollToSection);
    }, [location.hash]);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            document.body.style.overflow = "";
            return;
        }

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const scrollToHash = (hash) => {
        const sectionId = hash.replace("#", "");
        const targetSection = document.getElementById(sectionId);

        if (!targetSection) {
            return false;
        }

        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
    };

    const handleNavigation = (hash) => {
        setIsMobileMenuOpen(false);

        if (location.pathname !== "/" || location.hash !== hash) {
            navigate(`/${hash}`);
            return;
        }

        scrollToHash(hash);
    };

    const renderNavLinks = (mobile = false) =>
        navItems.map((item) => {
            const isActive = location.pathname === "/" && location.hash === item.hash;

            return (
                <button
                    key={item.hash}
                    type="button"
                    onClick={() => handleNavigation(item.hash)}
                    className={`cursor-pointer ${
                        mobile
                            ? `text-left text-5xl poppins ${isActive ? "text-primary" : "text-white"}`
                            : `${linkBaseClass} ${isActive ? "text-primary" : "text-white"}`
                    }`}
                >
                    {item.label}
                </button>
            );
        });

    const renderLanguageSwitch = () => (
        <div className="flex gap-2 rounded-4xl border border-white/20 bg-white/10 px-3 py-1 w-fit">
            {languageOptions.map((option) => {
                const isActive = language === option;

                return (
                    <button
                        key={option}
                        type="button"
                        onClick={() => setLanguage(option)}
                        className={`cursor-pointer rounded-4xl px-3 py-1 transition-all duration-200 ${
                            isActive
                                ? "bg-primary text-white"
                                : "text-white/75 hover:text-white"
                        }`}
                    >
                        {option.toUpperCase()}
                    </button>
                );
            })}
        </div>
    );

    const navClasses = [
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 p-4",
        isNavbarHidden ? "-translate-y-full" : "translate-y-0",
        isMobileMenuOpen
            ? "bg-secondary/95 backdrop-blur-md"
            : isScrolled
                ? "bg-secondary/50 backdrop-blur-md animate-fade-in"
                : "bg-transparent",
    ].join(" ");

    return (
        <nav className={navClasses}>
            <div className="mx-auto flex w-4/5 items-center justify-between text-white">
                <Link
                    to="/"
                    onClick={(event) => {
                        event.preventDefault();
                        handleNavigation("#hero");
                    }}
                    className="flex items-center"
                >
                    <img src="assets/euphoria-logo.png" className="h-20 w-auto object-contain"></img>
                </Link>

                <div className="hidden items-center gap-12 md:flex">
                    <div className="flex items-center gap-6 text-md">
                        {renderNavLinks()}
                    </div>
                    {renderLanguageSwitch()}
                </div>

                <button type="button" className="relative flex h-10 w-10 items-center justify-center rounded-full 
                    border border-white/20 bg-white/10 transition-colors duration-200 hover:bg-white/15 
                    md:hidden cursor-pointer"
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-navigation"
                    aria-label={isMobileMenuOpen ? "Zavrieť navigáciu" : "Otvoriť navigáciu"}
                    onClick={() => setIsMobileMenuOpen((current) => !current)}
                >
                    <span className="sr-only">
                        {isMobileMenuOpen ? "Zavrieť navigáciu" : "Otvoriť navigáciu"}
                    </span>
                    <span
                        className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                            isMobileMenuOpen ? "rotate-45" : "-translate-y-1.5"
                        }`}
                    />
                    <span
                        className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                            isMobileMenuOpen ? "opacity-0" : "opacity-100"
                        }`}
                    />
                    <span
                        className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                            isMobileMenuOpen ? "-rotate-45" : "translate-y-1.5"
                        }`}
                    />
                </button>
            </div>

            {/* mobile nav layout */}
            <div id="mobile-navigation"
                className={`overflow-hidden transition-[max-height,opacity] duration-300 md:hidden ${
                    isMobileMenuOpen ? "max-h-[calc(100vh-92px)] opacity-100" : "max-h-0 opacity-0"
                }`}
                aria-hidden={!isMobileMenuOpen}
            >
                <div className="flex min-h-[calc(100vh-92px)] flex-col justify-between px-[10%] pb-10 pt-6">
                    <div className="flex flex-col gap-6">
                        {renderNavLinks(true)}
                    </div>

                    <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
                        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">
                            Jazyk
                        </p>
                        {renderLanguageSwitch()}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
