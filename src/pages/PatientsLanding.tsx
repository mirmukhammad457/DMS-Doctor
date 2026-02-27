import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import type { Dentist } from "@/features/patients/components/DentistCard";
import Navbar from "@/features/patients/components/Navbar";
import SearchInput from "@/features/patients/components/SearchInput";
import DentistCardSkeleton from "@/features/patients/components/DentistCardSkeleton";
import DentistCard from "@/features/patients/components/DentistCard";
import EmptyState from "@/features/patients/components/EmptyState";

const MOCK_DENTISTS: Dentist[] = [
    { id: "1", name: "Sarah Mitchell", clinic: "Bright Smile Dental Clinic", specialty: "Orthodontics", rating: 4.9 },
    { id: "2", name: "James Carter", clinic: "Downtown Family Dentistry", specialty: "General Dentistry", rating: 4.7 },
    { id: "3", name: "Emily Chen", clinic: "Pearl White Dental Care", specialty: "Cosmetic Dentistry", rating: 4.8 },
    { id: "4", name: "Michael Johnson", clinic: "Sunrise Dental Studio", specialty: "Pediatric Dentistry", rating: 4.6 },
    { id: "5", name: "Olivia Brown", clinic: "Cityview Dental Health", specialty: "Periodontics", rating: 4.9 },
    { id: "6", name: "David Lee", clinic: "Harmony Dental Practice", specialty: "Endodontics", rating: 4.5 },
];

const PatientsLanding = () => {
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = (value: string) => {
        setQuery(value);
        if (value && !query) {
            setIsLoading(true);
            setTimeout(() => setIsLoading(false), 800);
        }
    };

    const filtered = useMemo(() => {
        if (!query.trim()) return [];
        const q = query.toLowerCase();
        return MOCK_DENTISTS.filter((d) => d.name.toLowerCase().includes(q));
    }, [query]);

    const showResults = query.trim().length > 0;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <div className="bg-hero-gradient pb-8 pt-12 sm:pb-12 sm:pt-20">
                <div className="mx-auto max-w-3xl px-5 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-card">
                            <Shield className="h-3.5 w-3.5 text-badge-success" />
                            Verified & Licensed Professionals
                        </div>
                        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                            Find Your{" "}
                            <span className="text-primary">Dentist</span>
                        </h1>
                        <p className="mx-auto mt-3 max-w-lg text-base text-muted-foreground sm:text-lg">
                            Search dentists by first or last name and book your appointment instantly
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="mt-8"
                    >
                        <SearchInput value={query} onChange={handleSearch} />
                    </motion.div>
                </div>
            </div>

            {/* Results */}
            <div className="mx-auto max-w-3xl px-5 py-8">
                {showResults && (
                    <p className="mb-4 text-sm text-muted-foreground">
                        {isLoading ? "Searching…" : `${filtered.length} result${filtered.length !== 1 ? "s" : ""} found`}
                    </p>
                )}

                {isLoading ? (
                    <div className="space-y-3">
                        {[0, 1, 2].map((i) => (
                            <DentistCardSkeleton key={i} />
                        ))}
                    </div>
                ) : showResults && filtered.length > 0 ? (
                    <div className="space-y-3">
                        {filtered.map((dentist, i) => (
                            <DentistCard key={dentist.id} dentist={dentist} index={i} />
                        ))}
                    </div>
                ) : (
                    <EmptyState hasSearched={showResults} />
                )}

                {/* Trust bar */}
                <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
                    <span>🔒 HIPAA Compliant</span>
                    <span>⭐ 10,000+ Reviews</span>
                    <span>✓ Licensed Dentists Only</span>
                </div>
            </div>
        </div>
    );
};

export default PatientsLanding;
