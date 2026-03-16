import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, User, Phone, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateAppointmentStatus } from "../hooks/use-update-appointment-status";
import type { Appointment } from "../types/appointment.types";
import { STATUS_BADGE } from "../constants/appointment-status.constants";
import { formatAppointmentDate, getDayOfWeek, formatTime } from "../utils/appointment-format.utils";

interface AppointmentDetailModalProps {
    appointment: Appointment | null;
    onClose: () => void;
}

export function AppointmentDetailModal({ appointment, onClose }: AppointmentDetailModalProps) {
    return (
        <AnimatePresence>
            {appointment && (
                <AppointmentDetailModalInner
                    key={appointment.id}
                    appointment={appointment}
                    onClose={onClose}
                />
            )}
        </AnimatePresence>
    );
}

function AppointmentDetailModalInner({
    appointment,
    onClose,
}: {
    appointment: Appointment;
    onClose: () => void;
}) {
    const [note, setNote] = useState(appointment.note ?? "");
    const { mutate: updateStatus, isPending } = useUpdateAppointmentStatus();

    const canConfirm = appointment.status === "PENDING";
    const canReject = appointment.status === "PENDING";
    const isTerminal = appointment.status === "DONE" || appointment.status === "REJECTED";

    const handleConfirm = () => {
        updateStatus(
            {
                appointmentId: appointment.id,
                payload: { status: "CONFIRMED", note: note || undefined },
            },
            { onSuccess: onClose },
        );
    };

    const handleReject = () => {
        updateStatus(
            {
                appointmentId: appointment.id,
                payload: { status: "REJECTED", note: note || undefined },
            },
            { onSuccess: onClose },
        );
    };

    const badge = STATUS_BADGE[appointment.status];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
                onClick={onClose}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl"
            >
                <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <CalendarDays className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-foreground leading-tight">
                                Appointment Details
                            </h2>
                            {badge && (
                                <span
                                    className={`mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${badge.className}`}
                                >
                                    {badge.label}
                                </span>
                            )}
                        </div>
                    </div>
                    <Button type="button" variant="ghost" size="icon-sm" onClick={onClose}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                <CalendarDays className="h-3.5 w-3.5" />
                                Date
                            </div>
                            <p className="text-sm font-semibold text-foreground">
                                {formatAppointmentDate(appointment.appointmentDate)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {getDayOfWeek(appointment.appointmentDate)}
                            </p>
                        </div>

                        <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                <Clock className="h-3.5 w-3.5" />
                                Time
                            </div>
                            <p className="text-sm font-semibold text-foreground">
                                {formatTime(appointment.startTime)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                — {formatTime(appointment.endTime)}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-muted/40 px-4 py-3 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-1">
                            <User className="h-3.5 w-3.5" />
                            Patient
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-foreground">
                                    {appointment.patientFirstName} {appointment.patientLastName}
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Phone className="h-3.5 w-3.5" />
                                {appointment.patientPhoneNumber}
                            </div>
                        </div>
                    </div>

                    <div>
                        <Label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
                            <FileText className="h-3.5 w-3.5" />
                            Note{" "}
                            <span className="text-xs font-normal text-muted-foreground">
                                (optional)
                            </span>
                        </Label>
                        <Textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            disabled={isTerminal || isPending}
                            placeholder="Add a note for this appointment…"
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isPending}
                        >
                            Close
                        </Button>

                        {canReject && (
                            <Button
                                type="button"
                                variant="destructive"
                                onClick={handleReject}
                                disabled={isPending}
                            >
                                {isPending ? "Saving…" : "Cancel"}
                            </Button>
                        )}

                        {canConfirm && (
                            <Button
                                type="button"
                                variant="default"
                                onClick={handleConfirm}
                                disabled={isPending}
                            >
                                {isPending ? "Saving…" : "Confirm"}
                            </Button>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
