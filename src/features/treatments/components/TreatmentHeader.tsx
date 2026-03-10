import { Calendar, User } from "lucide-react";

export const TreatmentHeader = ({
    appointmentId,
    patientName,
    patientLastName,
    appointmentDate,
}: {
    appointmentId: string;
    patientName: string;
    patientLastName: string;
    appointmentDate: string;
}) => {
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
                </div>
            </div>
        </header>
    );
};
