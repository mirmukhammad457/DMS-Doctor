import { useState } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useUsersQuery } from "@/features/users/hooks/use-users";
import { useAvailabilityManager } from "@/features/doctor-availability/hooks/use-availability-manager";
import { AvailabilityPageHeader } from "@/features/doctor-availability/components/availability-page-header";
import { DoctorSelector } from "@/features/doctor-availability/components/doctor-selector";
import { WeeklyCalendar } from "@/features/doctor-availability/components/weekly-calendar";
import { AddAvailabilityDialog } from "@/features/doctor-availability/components/add-availability-dialog";

export function DoctorAvailabilityPage() {
    const { data: meData, isLoading: meLoading } = useCurrentUser();
    const me = meData?.data;
    const isDoctor = me?.role === "DOCTOR";
    const isSuperAdmin = me?.role === "SUPERADMIN";

    const { data: usersData, isLoading: usersLoading } = useUsersQuery({
        enabled: isSuperAdmin,
    });
    const doctors = usersData?.data ?? [];

    const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");

    const effectiveDoctorId = isDoctor ? me?.id : selectedDoctorId;
    const effectiveClinicId = isDoctor
        ? me?.clinic?.id
        : doctors.find((d) => d.id === selectedDoctorId)?.clinic?.id;

    const {
        weeklyAvailability,
        availLoading,
        isMutating,
        addDialogOpen,
        setAddDialogOpen,
        editSlot,
        setEditSlot,
        resetLocal,
        handleAdd,
        handleEditSubmit,
        handleDelete,
    } = useAvailabilityManager({ doctorId: effectiveDoctorId, clinicId: effectiveClinicId });

    const isReady = !!effectiveDoctorId && !!effectiveClinicId;

    if (meLoading) {
        return (
            <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (isDoctor && !me?.clinic) {
        return (
            <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-center">
                    <AlertCircle className="h-8 w-8 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        No clinic assigned to your account yet
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 overflow-hidden pb-16">
            <AvailabilityPageHeader
                isDoctor={!!isDoctor}
                isReady={isReady}
                isMutating={isMutating}
                onAdd={() => {
                    setEditSlot(null);
                    setAddDialogOpen(true);
                }}
            />

            {isSuperAdmin && (
                <DoctorSelector
                    doctors={doctors}
                    selectedDoctorId={selectedDoctorId}
                    onDoctorChange={(id) => {
                        setSelectedDoctorId(id);
                        resetLocal();
                    }}
                    isLoading={usersLoading}
                    isMutating={isMutating}
                />
            )}

            {isDoctor && me && me.clinic && (
                <DoctorClinicBadge clinicName={me.clinic.name} isMutating={isMutating} />
            )}

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="min-h-0 flex-1"
            >
                {!isReady ? (
                    <div className="flex h-[calc(100vh-15rem)] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/20 text-center">
                        <AlertCircle className="h-8 w-8 text-muted-foreground/50" />
                        <p className="text-sm font-medium text-muted-foreground">
                            {isSuperAdmin
                                ? "Select a doctor to view availability"
                                : "No clinic assigned to your account yet"}
                        </p>
                    </div>
                ) : availLoading ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-sm text-muted-foreground">Loading availability…</p>
                    </div>
                ) : (
                    <WeeklyCalendar
                        availability={weeklyAvailability}
                        onEditSlot={(day, slot) => setEditSlot({ day, slot })}
                        onDeleteSlot={handleDelete}
                    />
                )}
            </motion.div>

            <AddAvailabilityDialog
                open={addDialogOpen || !!editSlot}
                onClose={() => {
                    setAddDialogOpen(false);
                    setEditSlot(null);
                }}
                onSubmit={editSlot ? handleEditSubmit : handleAdd}
                isLoading={isMutating}
                existingAvailability={weeklyAvailability}
                editSlot={editSlot}
            />
        </div>
    );
}

function DoctorClinicBadge({
    clinicName,
    isMutating,
}: {
    clinicName: string;
    isMutating: boolean;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex shrink-0 flex-wrap gap-2"
        >
            <div className="rounded-lg border border-primary bg-primary/5 px-3 py-1.5 text-sm font-medium text-primary">
                {clinicName}
            </div>
            {isMutating && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Saving…
                </div>
            )}
        </motion.div>
    );
}
