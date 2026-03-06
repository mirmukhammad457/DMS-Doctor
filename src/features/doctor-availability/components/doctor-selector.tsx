import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Doctor {
    id: string;
    firstName: string;
    lastName: string;
    clinic?: { id: string; name: string } | null;
}

interface DoctorSelectorProps {
    doctors: Doctor[];
    selectedDoctorId: string;
    onDoctorChange: (doctorId: string) => void;
    isLoading: boolean;
    isMutating: boolean;
}

export function DoctorSelector({
    doctors,
    selectedDoctorId,
    onDoctorChange,
    isLoading,
    isMutating,
}: DoctorSelectorProps) {
    const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

    return (
        <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex shrink-0 flex-wrap gap-3"
        >
            <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-muted-foreground">Doctor</label>
                <Select
                    value={selectedDoctorId || undefined}
                    onValueChange={onDoctorChange}
                    disabled={isLoading}
                >
                    <SelectTrigger className="min-w-50">
                        <SelectValue
                            placeholder={isLoading ? "Loading doctors…" : "Select a doctor"}
                        />
                    </SelectTrigger>
                    <SelectContent>
                        {doctors.map((d) => (
                            <SelectItem key={d.id} value={d.id}>
                                {d.firstName} {d.lastName}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-muted-foreground">Clinic</label>
                <ClinicDisplay
                    selectedDoctorId={selectedDoctorId}
                    clinic={selectedDoctor?.clinic ?? null}
                />
            </div>

            {isMutating && (
                <div className="flex items-end gap-1.5 pb-1 text-xs text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving…
                </div>
            )}
        </motion.div>
    );
}

function ClinicDisplay({
    selectedDoctorId,
    clinic,
}: {
    selectedDoctorId: string;
    clinic: { id: string; name: string } | null;
}) {
    if (!selectedDoctorId) {
        return (
            <Select disabled>
                <SelectTrigger className="min-w-50">
                    <SelectValue placeholder="Select a doctor first" />
                </SelectTrigger>
                <SelectContent />
            </Select>
        );
    }

    if (!clinic) {
        return (
            <div className="flex h-9 min-w-50 items-center rounded-lg border border-destructive/20 bg-destructive/5 px-3 text-sm text-destructive">
                No clinic assigned
            </div>
        );
    }

    return (
        <div className="flex h-9 min-w-50 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium text-foreground shadow-sm">
            {clinic.name}
        </div>
    );
}
