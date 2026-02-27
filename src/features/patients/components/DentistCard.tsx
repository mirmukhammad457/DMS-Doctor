import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import DentistAvatar from "./DentistAvatar";

export interface Dentist {
    id: string;
    name: string;
    clinic: string;
    specialty?: string;
    rating?: number;
    imageUrl?: string;
}

interface DentistCardProps {
    dentist: Dentist;
    index: number;
}

const DentistCard = ({ dentist, index }: DentistCardProps) => {
    return (
        <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.06 }}
            className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left shadow-card transition-all duration-200 hover:border-card-hover-border hover:shadow-card-hover sm:p-5"
        >
            <DentistAvatar name={dentist.name} imageUrl={dentist.imageUrl} />

            <div className="flex-1 min-w-0">
                <h3 className="font-heading text-base font-semibold text-card-foreground truncate">
                    Dr. {dentist.name}
                </h3>
                <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{dentist.clinic}</span>
                </div>
                {dentist.specialty && (
                    <span className="mt-1.5 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                        {dentist.specialty}
                    </span>
                )}
            </div>

            {dentist.rating && (
                <div className="flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1.5 text-sm font-medium text-secondary-foreground">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    {dentist.rating.toFixed(1)}
                </div>
            )}
        </motion.button>
    );
};

export default DentistCard;
