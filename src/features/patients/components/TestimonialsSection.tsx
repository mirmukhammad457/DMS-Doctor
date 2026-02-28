import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Anna Rodriguez",
        quote: "DMS made it so easy to find a great orthodontist near me. Booked in minutes!",
        rating: 5,
    },
    {
        name: "Marcus Thompson",
        quote: "I was nervous about visiting a new dentist, but the reviews here gave me confidence. Excellent experience.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        quote: "Finally a platform that feels trustworthy for healthcare. The booking process is seamless.",
        rating: 5,
    },
];

const TestimonialsSection = () => (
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
                    What Our Patients Say
                </h2>
                <p className="mt-2 text-muted-foreground">
                    Real experiences from real patients
                </p>
            </motion.div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={t.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="rounded-2xl border border-border bg-card p-5 shadow-card"
                    >
                        <Quote className="h-5 w-5 text-primary/30 mb-2" />
                        <p className="text-sm leading-relaxed text-card-foreground">
                            "{t.quote}"
                        </p>
                        <div className="mt-4 flex items-center gap-1">
                            {Array.from({ length: t.rating }).map((_, j) => (
                                <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                            ))}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-avatar-bg">
                                <span className="text-[10px] font-semibold text-primary">
                                    {t.name.split(" ").map(n => n[0]).join("")}
                                </span>
                            </div>
                            <span className="text-xs font-medium text-muted-foreground">{t.name}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default TestimonialsSection;
