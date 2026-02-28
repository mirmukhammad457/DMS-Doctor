import { motion } from "framer-motion";
import { Search, CalendarCheck, SmilePlus } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Search a Dentist",
        description: "Browse by name, specialty, or location to find the right match.",
    },
    {
        icon: CalendarCheck,
        title: "Book Instantly",
        description: "Pick a convenient time slot and confirm your appointment online.",
    },
    {
        icon: SmilePlus,
        title: "Get Your Smile",
        description: "Visit your dentist and enjoy a confident, healthy smile.",
    },
];

const HowItWorksSection = () => (
    <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                    How It Works
                </h2>
                <p className="mt-2 text-muted-foreground">
                    Three simple steps to your next dental visit
                </p>
            </motion.div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {steps.map((step, i) => (
                    <motion.div
                        key={step.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="group rounded-2xl border border-border bg-card p-6 text-center shadow-card transition-all duration-200 hover:shadow-card-hover"
                    >
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <step.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="mb-1 text-xs font-semibold text-primary">Step {i + 1}</div>
                        <h3 className="font-heading text-base font-semibold text-card-foreground">
                            {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default HowItWorksSection;
