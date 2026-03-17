import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CalendarDays, Clock, CalendarClock, Phone as PhoneIcon, Stethoscope } from "lucide-react";
import type { Appointment } from "../types/appointment.types";
import { STATUS_BADGE } from "../constants/appointment-status.constants";
import { formatAppointmentDateShort, formatTime } from "../utils/appointment-format.utils";

interface AppointmentsTableProps {
    appointments: Appointment[];
    onSelect: (appointment: Appointment) => void;
}

export function AppointmentsTable({ appointments, onSelect }: AppointmentsTableProps) {
    const navigate = useNavigate();
    if (appointments.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-border bg-card p-16 text-center"
            >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                    <CalendarDays className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">No appointments found</p>
                <p className="mt-1 text-xs text-muted-foreground">
                    Incoming bookings will appear here.
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        >
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Patient
                        </TableHead>
                        <TableHead className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Phone
                        </TableHead>
                        <TableHead className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Appointment
                        </TableHead>
                        <TableHead className="hidden sm:table-cell px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Status
                        </TableHead>
                        <TableHead className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    <AnimatePresence>
                        {appointments.map((appt) => {
                            const badge = STATUS_BADGE[appt.status];
                            const isPending = appt.status === "PENDING";
                            const isConfirmed = appt.status === "CONFIRMED";
                            const isDone = appt.status === "DONE";

                            return (
                                <motion.tr
                                    key={appt.id}
                                    layout
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -12 }}
                                    transition={{ duration: 0.2 }}
                                    className="group border-b border-border last:border-0 transition-colors hover:bg-accent/40"
                                >
                                    <TableCell className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold">
                                                {appt.patientFirstName.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground text-sm">
                                                    {appt.patientFirstName} {appt.patientLastName}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <PhoneIcon className="h-3.5 w-3.5 shrink-0" />
                                            {appt.patientPhoneNumber}
                                        </div>
                                    </TableCell>

                                    <TableCell className="px-5 py-4">
                                        <button
                                            type="button"
                                            onClick={() => onSelect(appt)}
                                            className="flex items-center gap-2 text-left transition-opacity hover:opacity-80"
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                                <CalendarClock className="h-3.5 w-3.5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">
                                                    {formatAppointmentDateShort(
                                                        appt.appointmentDate,
                                                    )}
                                                </p>
                                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    {formatTime(appt.startTime)}
                                                </p>
                                            </div>
                                        </button>
                                    </TableCell>

                                    <TableCell className="hidden sm:table-cell px-5 py-4">
                                        {badge && (
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${badge.className}`}
                                            >
                                                {badge.label}
                                            </span>
                                        )}
                                    </TableCell>

                                    <TableCell className="px-5 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            {isPending ? (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => onSelect(appt)}
                                                    >
                                                        Cancel
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="default"
                                                        onClick={() => onSelect(appt)}
                                                    >
                                                        Confirm
                                                    </Button>
                                                </>
                                            ) : isConfirmed ? (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => onSelect(appt)}
                                                    >
                                                        View
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="default"
                                                        onClick={() =>
                                                            navigate(`/treatments/${appt.id}`)
                                                        }
                                                    >
                                                        <Stethoscope className="h-3.5 w-3.5" />
                                                        Start Treatment
                                                    </Button>
                                                </>
                                            ) : isDone ? (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => onSelect(appt)}
                                                    >
                                                        View
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="secondary"
                                                        onClick={() =>
                                                            navigate(`/treatments/${appt.id}`)
                                                        }
                                                    >
                                                        <Stethoscope className="h-3.5 w-3.5" />
                                                        Treatment history
                                                    </Button>
                                                </>
                                            ) : (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => onSelect(appt)}
                                                >
                                                    View
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </motion.tr>
                            );
                        })}
                    </AnimatePresence>
                </TableBody>
            </Table>
        </motion.div>
    );
}
