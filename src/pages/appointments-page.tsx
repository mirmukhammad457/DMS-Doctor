import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CalendarClock } from "lucide-react";
import { useAppointments } from "@/features/appointments/hooks/use-appointments";
import { AppointmentsTable } from "@/features/appointments/components/appointments-table";
import { AppointmentDetailModal } from "@/features/appointments/components/appointment-detail-modal";
import type {
    Appointment,
    AppointmentStatus,
} from "@/features/appointments/types/appointment.types";

const STATUS_FILTERS: { label: string; value: AppointmentStatus | undefined }[] = [
    { label: "All", value: undefined },
    { label: "Pending", value: "PENDING" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "Rejected", value: "REJECTED" },
    { label: "Done", value: "DONE" },
];

export function AppointmentsPage() {
    const [selectedStatus, setSelectedStatus] = useState<AppointmentStatus | undefined>(undefined);
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

    const { data, isLoading, isError } = useAppointments(
        selectedStatus ? { status: selectedStatus } : undefined,
    );

    const appointments = data?.data ?? [];

    return (
        <>
            <div className="space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-1"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <CalendarClock className="h-5 w-5" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-foreground">
                                Appointments
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Manage incoming patient bookings
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-wrap gap-2"
                >
                    {STATUS_FILTERS.map((f) => {
                        const isActive = selectedStatus === f.value;
                        return (
                            <button
                                key={f.label}
                                type="button"
                                onClick={() => setSelectedStatus(f.value)}
                                className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-all border ${
                                    isActive
                                        ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                                        : "bg-card text-muted-foreground border-border hover:bg-accent hover:text-foreground"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </motion.div>

                {isLoading ? (
                    <div className="flex h-48 items-center justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : isError ? (
                    <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
                        <p className="text-sm text-muted-foreground">
                            Failed to load appointments. Please try again.
                        </p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                    >
                        <AppointmentsTable
                            appointments={appointments}
                            onSelect={(appt) => setSelectedAppointment(appt)}
                        />
                    </motion.div>
                )}
            </div>

            <AppointmentDetailModal
                appointment={selectedAppointment}
                onClose={() => setSelectedAppointment(null)}
            />
        </>
    );
}
