import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { apiUrl } from "@/lib/apiUrl";
import FieldErrorTooltip from "./ui/FieldErrorTooltip";

const formSchema = z.object({
    email: z.string().trim().min(1, "Prosím zadajte e-mail.").email("E-mail nie je platný."),
    subject: z.string().trim().min(2, "Prosím zadajte predmet.").max(100, "Predmet môže mať najviac 100 znakov."),
    message: z.string().trim().min(10, "Správa je príliš krátka.").max(5000, "Správa môže mať najviac 5000 znakov."),
});

function fieldWrapperClass(hasError, includeTopBorder = false) {
    const borderClass = includeTopBorder ? "border" : "border-x border-b";
    const stateClass = hasError
        ? "border-red-500/60 focus-within:border-l-red-500"
        : "border-white/10 focus-within:border-l-primary";

    return `relative p-2 ${borderClass} ${stateClass} flex flex-col gap-1 font-sans transition-colors`;
}

const inputClassName = `border-0 bg-transparent p-1 text-sm text-primary outline-none resize-none
placeholder:text-white/75 focus:outline-none focus:ring-0`;

function ContactForm({ className = "" }) {
    const { register, handleSubmit, reset, control, formState: { errors, isSubmitting, touchedFields, submitCount } } = useForm({
        resolver: zodResolver(formSchema),
        mode: "onBlur",
        reValidateMode: "onChange",
        defaultValues: {
            email: "",
            subject: "",
            message: "",
        }
    });
    const formValues = useWatch({ control });

    async function onSubmit(values) {
        const response = await fetch(apiUrl("/api/send-email"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
        });

        if (!response.ok) {
            throw new Error("Nepodarilo sa odoslať správu.");
        }

        reset();
    }

    const visibleErrors = {
        email: touchedFields.email || submitCount > 0 ? errors.email : undefined,
        subject: touchedFields.subject || submitCount > 0 ? errors.subject : undefined,
        message: touchedFields.message || submitCount > 0 ? errors.message : undefined,
    };
    const hasFormValue = Object.values(formValues).some((value) => value.trim().length > 0);
    const buttonRowClassName = hasFormValue
        ? "justify-between"
        : "justify-center sm:justify-end";

    return (
        <form onSubmit={handleSubmit(onSubmit)}
            className={`flex flex-col ${className}`.trim()}
        >
            <h2 className="mb-2 text-[clamp(1.25rem,2vw,2.5rem)] text-white font-semibold">
                Alebo nám napíšte e-mail
            </h2>
            <div className={fieldWrapperClass(Boolean(visibleErrors.email), true)}>
                <label htmlFor="email" className="text-sm text-text-muted uppercase">E-mail</label>
                <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="moj@email.sk"
                    aria-invalid={Boolean(visibleErrors.email)}
                    aria-describedby={visibleErrors.email ? "email-error" : undefined}
                    className={inputClassName}
                />
                <FieldErrorTooltip id="email-error" message={visibleErrors.email?.message} />
            </div>

            <div className={fieldWrapperClass(Boolean(visibleErrors.subject))}>
                <label htmlFor="subject" className="text-sm text-text-muted uppercase">Predmet správy</label>
                <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    placeholder="Predmet správy..."
                    aria-invalid={Boolean(visibleErrors.subject)}
                    aria-describedby={visibleErrors.subject ? "subject-error" : undefined}
                    className={inputClassName}
                />
                <FieldErrorTooltip id="subject-error" message={visibleErrors.subject?.message} />
            </div>

            <div className={fieldWrapperClass(Boolean(visibleErrors.message))}>
                <label htmlFor="message" className="text-sm text-text-muted uppercase">Vaša správa</label>
                <textarea id="message"
                    rows={3}
                    {...register("message")}
                    placeholder="Vaša správa..."
                    aria-invalid={Boolean(visibleErrors.message)}
                    aria-describedby={visibleErrors.message ? "message-error" : undefined}
                    className={inputClassName}
                />
                <FieldErrorTooltip id="message-error" message={visibleErrors.message?.message} />
            </div>

            <div className={`flex w-full flex-row gap-2 mt-4 ${buttonRowClassName}`}>
                {hasFormValue ? (
                    <button
                        type="button"
                        onClick={() => reset()}
                        className="group bg-surface-dark text-white/50 border border-white/10 text-md font-sans px-6 py-3 w-fit 
                        hover:bg-surface-dark/10 transition duration-300 cursor-pointer uppercase font-semibold
                        flex flex-row gap-2 items-center"
                    >
                        Vymazať
                        <svg xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180"
                            viewBox="0 0 16 16"
                        >
                            <path fillRule="evenodd" d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z" />
                            <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466" />
                        </svg>
                    </button>
                ) : null}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-primary text-secondary text-md font-sans px-6 py-3 w-fit 
                    hover:bg-primary-dark transition duration-300 cursor-pointer uppercase font-semibold
                    flex flex-row gap-2 items-center"
                >
                    Odoslať správu
                    <svg xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        className="w-4 h-4"
                        viewBox="0 0 16 16">
                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z" />
                    </svg>
                </button>
            </div>

        </form>
    );
}

export default ContactForm;
