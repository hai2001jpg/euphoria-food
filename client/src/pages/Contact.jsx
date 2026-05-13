import GoogleMaps from "../components/ui/GoogleMaps";
import ContactForm from "../components/ContactForm";
import ContactDetails from "../components/ContactDetails";

function Contact() {
    return (
        <section id="contact" className="w-full bg-secondary px-4 py-8 sm:px-6 sm:py-10 lg:px-25 lg:py-12.5">
            <div className="mx-auto flex flex-col gap-8">
                {/* title */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <span className="h-0.5 w-8 bg-primary" />
                        <p className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-primary">
                            Máte nejaké otázky?
                        </p>
                    </div>
                    <h2 className="poppins text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] text-white">
                        Kontaktujte <em className="italic text-primary">nás</em>
                    </h2>
                </div>
                <div className="flex flex-col items-stretch gap-4 md:gap-8 md:flex-row">

                    <div className="w-full md:w-1/2 md:self-stretch">
                        <div className="h-80 overflow-hidden border border-white/10 bg-white/5 shadow-[0_20px_80px_rgba(0,0,0,0.35)] md:h-full">
                            <div className="h-full">
                                <GoogleMaps className="h-full" />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full md:w-1/2 gap-4">
                        <ContactDetails />
                        <ContactForm />
                    </div>

                </div>
            </div>
        </section>
    );
}
export default Contact;
