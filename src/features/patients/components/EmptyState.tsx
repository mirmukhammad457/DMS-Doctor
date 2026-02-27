import { motion } from "framer-motion";
import searchIllustration from "@/assets/dentist-search-illustration.png";

interface EmptyStateProps {
    hasSearched: boolean;
}

const EmptyState = ({ hasSearched }: EmptyStateProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center py-12 text-center"
        >
            <img
                src={searchIllustration}
                alt="Search illustration"
                className="mb-6 h-36 w-36 opacity-80"
            />
            <h3 className="font-heading text-lg font-semibold text-foreground">
                {hasSearched ? "No dentists found" : "Start typing to find your dentist"}
            </h3>
            <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">
                {hasSearched
                    ? "Try adjusting your search or check for typos"
                    : "Search by first or last name to browse available dentists"}
            </p>
        </motion.div>
    );
};

export default EmptyState;
