import { useState } from "react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import TeethDiagram from "./teeth-diagram";
import ProcedureSelector from "./procedure-selector";
import TreatmentActionCard from "./treatment-action-card";
import TreatmentHistoryTable from "./treatment-history-table";
import { Card, CardContent } from "@/components/ui/card";
import {
    useAppointment,
    useCreateTreatment,
    usePatientTreatmentHistory,
    useProcedures,
    useTreatedTeeth,
} from "../hooks/use-treatments";
import { useUpdateAppointmentStatus } from "@/features/appointments/hooks/use-update-appointment-status";
import { TreatmentHeader } from "./treatment-header";
import { useParams } from "react-router-dom";
import type { Procedure } from "@/types/dental.types";

export default function Treatment() {
    const { appointmentId } = useParams();
    const queryClient = useQueryClient();

    const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
    const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);

    const { data: procedures = [], isLoading: procLoading } = useProcedures();

    const { data: allTreatments = [], isLoading: patientTreatLoading } = usePatientTreatmentHistory(
        appointmentId!,
    );
    const { data: appointment } = useAppointment(appointmentId!);
    const updateStatus = useUpdateAppointmentStatus();

    const treatedTeeth = useTreatedTeeth(appointmentId!);
    const createTreatment = useCreateTreatment();

    const isDone = appointment?.status === "DONE";

    const handleCancel = () => {
        setSelectedTooth(null);
        setSelectedProcedure(null);
    };

    const handleConfirm = () => {
        if (!selectedTooth || !selectedProcedure || isDone) return;

        createTreatment.mutate(
            {
                appointmentId: appointmentId!,
                procedureId: selectedProcedure.id,
                toothNumber: selectedTooth,
            },
            {
                onSuccess: () => {
                    toast.success("Treatment recorded", {
                        description: `Tooth #${selectedTooth} — ${selectedProcedure.name}`,
                    });
                    handleCancel();
                },
                onError: () => {
                    toast.error("Failed to record treatment");
                },
            },
        );
    };

    const handleComplete = () => {
        updateStatus.mutate(
            {
                appointmentId: appointmentId!,
                payload: { status: "DONE" },
            },
            {
                onSuccess: () => {
                    queryClient.invalidateQueries({ queryKey: ["appointment", appointmentId] });
                    handleCancel();
                },
            },
        );
    };

    return (
        <div className="min-h-screen bg-emerald-100/10">
            <TreatmentHeader
                appointmentId={appointmentId ?? ""}
                patientName={appointment?.patientFirstName ?? ""}
                patientLastName={appointment?.patientLastName ?? ""}
                appointmentDate={appointment?.appointmentDate ?? ""}
                status={appointment?.status}
                onComplete={handleComplete}
                isCompleting={updateStatus.isPending}
            />

            <main className="max-w-[1100px] mx-auto pr-2 pl-10 py-2 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_620px] gap-2 space-x-10 items-start">
                    <TeethDiagram
                        selectedTooth={selectedTooth}
                        treatedTeeth={treatedTeeth}
                        onSelectTooth={setSelectedTooth}
                        readOnly={isDone}
                    />

                    <div className="space-y-4 animate-fade-in-up-delay-1">
                        {!isDone && (
                            <>
                                <Card className="shadow-card border-border rounded-2xl overflow-visible">
                                    <CardContent className="pt-5 pb-5 space-y-3">
                                        <p className="font-heading font-semibold text-sm">
                                            Select Procedure
                                        </p>
                                        <ProcedureSelector
                                            procedures={procedures}
                                            selected={selectedProcedure}
                                            onSelect={setSelectedProcedure}
                                            isLoading={procLoading}
                                            disabled={isDone}
                                        />
                                    </CardContent>
                                </Card>

                                <TreatmentActionCard
                                    selectedTooth={selectedTooth}
                                    selectedProcedure={selectedProcedure}
                                    onCancel={handleCancel}
                                    onConfirm={handleConfirm}
                                    isSubmitting={createTreatment.isPending}
                                />
                            </>
                        )}
                    </div>
                </div>

                <TreatmentHistoryTable treatments={allTreatments} isLoading={patientTreatLoading} />
            </main>
        </div>
    );
}
