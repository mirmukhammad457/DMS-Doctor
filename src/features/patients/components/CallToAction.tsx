import { motion } from "framer-motion";

const CallToActionSection = () => (
    <section className="bg-hero-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                    Ready to Book Your Appointment?
                </h2>
                <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                    Join thousands of patients who found their perfect dentist. Quick, easy, and free.
                </p>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="mt-8 inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-all duration-200 hover:opacity-90 hover:shadow-card-hover"
                >
                    Find Your Dentist
                </button>
            </motion.div>
        </div>
    </section>
);

export default CallToActionSection;
