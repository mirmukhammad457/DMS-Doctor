import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface AvailabilityPageHeaderProps {
    isDoctor: boolean;
    isReady: boolean;
    isMutating: boolean;
    onAdd: () => void;
}

export function AvailabilityPageHeader({
    isDoctor,
    isReady,
    isMutating,
    onAdd,
}: AvailabilityPageHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex shrink-0 items-center justify-between"
        >
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Doctor Availability</h1>
                <p className="text-sm text-muted-foreground">
                    {isDoctor
                        ? "Manage your weekly availability windows"
                        : "Manage weekly availability windows for doctors"}
                </p>
            </div>
            <Button onClick={onAdd} disabled={!isReady || isMutating} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Availability
            </Button>
        </motion.div>
    );
}
