import { Calendar, User, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { useState } from "react";
import type { AppointmentStatus } from "@/features/appointments/types/appointment.types";

export const TreatmentHeader = ({
    appointmentId,
    patientName,
    patientLastName,
    appointmentDate,
    status,
    onComplete,
    isCompleting = false,
}: {
    appointmentId: string;
    patientName: string;
    patientLastName: string;
    appointmentDate: string;
    status?: AppointmentStatus;
    onComplete?: () => void | Promise<void>;
    isCompleting?: boolean;
}) => {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const handleConfirmComplete = async () => {
        if (!onComplete) {
            return;
        }

        try {
            await onComplete();
            setIsConfirmOpen(false);
        } catch (error) {
            // Keep dialog open on error; parent can handle error display.
            // Optionally log the error for debugging purposes.
            // console.error("Failed to complete treatment:", error);
        }
    };

    return (
        <header className="border-b border-border bg-card">
            <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 className="font-heading font-bold text-xl tracking-tight">
                        Treatment Recording
                    </h1>
                    <p className="text-sm text-muted-foreground font-body mt-0.5">
                        Appointment #{appointmentId.slice(0, 8).toUpperCase()}
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                        <Calendar className="w-4 h-4" />
                        <span>
                            {new Date(appointmentDate).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10">
                        <User className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium font-body text-primary">
                            {patientName} {patientLastName}
                        </span>
                    </div>

                    {status && onComplete && (
                        <div className="flex items-center gap-2">
                            {status === "DONE" ? (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled
                                    className="bg-green-50 text-green-700 border-green-200"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-2" />
                                    Completed
                                </Button>
                            ) : (
                                <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="default" size="sm" disabled={isCompleting}>
                                            Complete Treatment
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Complete Treatment?</DialogTitle>
                                            <DialogDescription>
                                                This will mark the appointment as done and disable
                                                further edits. Are you sure?
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <DialogClose asChild>
                                                <Button variant="outline">Cancel</Button>
                                            </DialogClose>
                                            <Button
                                                variant="default"
                                                onClick={handleConfirmComplete}
                                                disabled={isCompleting}
                                            >
                                                {isCompleting
                                                    ? "Completing..."
                                                    : "Confirm Completion"}
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
