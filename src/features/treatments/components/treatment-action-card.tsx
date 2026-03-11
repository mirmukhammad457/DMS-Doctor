import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Stethoscope } from "lucide-react";
import type { Procedure } from "@/types/dental.types";

interface TreatmentActionCardProps {
    selectedTooth: number | null;
    selectedProcedure: Procedure | null;
    onCancel: () => void;
    onConfirm: () => void;
    isSubmitting: boolean;
}

export default function TreatmentActionCard({
    selectedTooth,
    selectedProcedure,
    onCancel,
    onConfirm,
    isSubmitting,
}: TreatmentActionCardProps) {
    const isReady = selectedTooth !== null && selectedProcedure !== null;

    return (
        <Card className="shadow-card border-border rounded-2xl transition-shadow duration-300 hover:shadow-card-hover">
            <CardContent className="pt-5 pb-5 space-y-4">
                <div className="flex items-center gap-2 mb-1">
                    <Stethoscope className="w-4 h-4 text-primary" />
                    <span className="font-heading font-semibold text-sm">Record Treatment</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-muted px-3 py-2.5">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-0.5">
                            Tooth
                        </p>
                        <p className="font-heading font-bold text-lg leading-tight">
                            {selectedTooth ?? "—"}
                        </p>
                    </div>
                    <div className="rounded-lg bg-muted px-3 py-2.5">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-0.5">
                            Procedure
                        </p>
                        <p className="font-body text-sm font-medium leading-tight truncate">
                            {selectedProcedure?.name ?? "—"}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        className="flex-1 h-9 rounded-lg text-sm font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform hover:cursor-pointer"
                        onClick={onCancel}
                        disabled={!selectedTooth && !selectedProcedure}
                    >
                        <XCircle className="w-3.5 h-3.5 mr-1.5" />
                        Cancel
                    </Button>
                    <Button
                        className="flex-1 h-9 rounded-lg text-sm font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform hover:cursor-pointer"
                        onClick={onConfirm}
                        disabled={!isReady || isSubmitting}
                    >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                        {isSubmitting ? "Saving…" : "Confirm"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
