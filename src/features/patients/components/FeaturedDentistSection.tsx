import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import DentistAvatar from "./DentistAvatar";

const featured = [
    { name: "Sarah Mitchell", clinic: "Bright Smile Dental", specialty: "Orthodontics", rating: 4.9 },
    { name: "James Carter", clinic: "Downtown Dentistry", specialty: "General Dentistry", rating: 4.7 },
    { name: "Emily Chen", clinic: "Pearl White Dental", specialty: "Cosmetic Dentistry", rating: 4.8 },
    { name: "Michael Johnson", clinic: "Sunrise Dental Studio", specialty: "Pediatric Dentistry", rating: 4.6 },
];

const FeaturedDentistsSection = () => (
    <section className="bg-hero-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                    Featured Dentists
                </h2>
                <p className="mt-2 text-muted-foreground">
                    Top-rated professionals trusted by thousands
                </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {featured.map((d, i) => (
                    <motion.div
                        key={d.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.08 }}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-all duration-200 hover:border-card-hover-border hover:shadow-card-hover"
                    >
                        <DentistAvatar name={d.name} />
                        <div className="min-w-0 flex-1">
                            <h3 className="font-heading text-sm font-semibold text-card-foreground truncate">
                                Dr. {d.name}
                            </h3>
                            <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3 shrink-0" />
                                <span className="truncate">{d.clinic}</span>
                            </div>
                            <span className="mt-1 inline-block rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                                {d.specialty}
                            </span>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            {d.rating}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default FeaturedDentistsSection;
