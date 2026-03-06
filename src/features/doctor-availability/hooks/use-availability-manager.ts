import { useState, useCallback, useMemo } from "react";
import { useDoctorAvailability } from "./use-doctor-availability";
import { useCreateAvailability } from "./use-create-availability";
import { useUpdateAvailability } from "./use-update-availability";
import type {
    Day,
    TimeSlot,
    WeeklyAvailability,
    ServerWeeklyAvailability,
} from "../types/doctor-availability.types";

const randomId = () => crypto.randomUUID();

function stampIds(raw: ServerWeeklyAvailability): WeeklyAvailability {
    const out: WeeklyAvailability = {};
    for (const [day, slots] of Object.entries(raw) as [Day, { start: string; end: string }[]][]) {
        out[day] = slots.map((s) => ({ id: randomId(), start: s.start, end: s.end }));
    }
    return out;
}

function toPayload(merged: WeeklyAvailability): ServerWeeklyAvailability {
    const payload: ServerWeeklyAvailability = {};
    for (const [day, slots] of Object.entries(merged)) {
        payload[day as Day] = (slots as TimeSlot[]).map(({ start, end }) => ({ start, end }));
    }
    return payload;
}

interface UseAvailabilityManagerOptions {
    doctorId: string | undefined;
    clinicId: string | undefined;
}

export function useAvailabilityManager({ doctorId, clinicId }: UseAvailabilityManagerOptions) {
    const { data: availabilityData, isLoading: availLoading } = useDoctorAvailability(
        clinicId ?? "",
        doctorId ?? "",
    );
    const record = availabilityData?.data ?? null;

    const [localAvailability, setLocalAvailability] = useState<WeeklyAvailability | null>(null);
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [editSlot, setEditSlot] = useState<{ day: Day; slot: TimeSlot } | null>(null);

    const createMutation = useCreateAvailability();
    const updateMutation = useUpdateAvailability();
    const isMutating = createMutation.isPending || updateMutation.isPending;

    const serverStamped = useMemo(
        () => (record?.weeklyAvailability ? stampIds(record.weeklyAvailability) : null),
        [record],
    );

    const weeklyAvailability: WeeklyAvailability = useMemo(
        () => localAvailability ?? serverStamped ?? {},
        [localAvailability, serverStamped],
    );

    const resetLocal = useCallback(() => setLocalAvailability(null), []);

    const mergeAndSave = useCallback(
        (incoming: WeeklyAvailability, onSuccess?: () => void) => {
            if (!doctorId || !clinicId) return;

            const merged: WeeklyAvailability = { ...weeklyAvailability };
            for (const [day, slots] of Object.entries(incoming) as [Day, TimeSlot[]][]) {
                const existing = merged[day] ?? [];
                const updatedIds = new Set(slots.map((s) => s.id));
                const kept = existing.filter((s) => !updatedIds.has(s.id));
                merged[day] = [...kept, ...slots];
            }
            setLocalAvailability(merged);

            const mutationOpts = { onSuccess: () => onSuccess?.() };

            if (record) {
                updateMutation.mutate(
                    { id: record.id, payload: { weeklyAvailability: toPayload(merged) } },
                    mutationOpts,
                );
            } else {
                createMutation.mutate(
                    { clinicId, doctorId, weeklyAvailability: toPayload(merged) },
                    mutationOpts,
                );
            }
        },
        [weeklyAvailability, record, doctorId, clinicId, createMutation, updateMutation],
    );

    const handleAdd = useCallback(
        (incoming: WeeklyAvailability) => {
            const stamped: WeeklyAvailability = {};
            for (const [day, slots] of Object.entries(incoming) as [Day, TimeSlot[]][]) {
                stamped[day] = slots.map((s) => ({ ...s, id: s.id || randomId() }));
            }
            mergeAndSave(stamped, () => setAddDialogOpen(false));
        },
        [mergeAndSave],
    );

    const handleEditSubmit = useCallback(
        (incoming: WeeklyAvailability) => {
            mergeAndSave(incoming, () => setEditSlot(null));
        },
        [mergeAndSave],
    );

    const handleDelete = useCallback(
        (day: Day, slot: TimeSlot) => {
            if (!doctorId || !clinicId) return;
            const merged: WeeklyAvailability = { ...weeklyAvailability };
            merged[day] = (merged[day] ?? []).filter((s) => s.id !== slot.id);
            if (merged[day]!.length === 0) delete merged[day];
            setLocalAvailability(merged);

            if (record) {
                updateMutation.mutate({
                    id: record.id,
                    payload: { weeklyAvailability: toPayload(merged) },
                });
            }
        },
        [doctorId, clinicId, weeklyAvailability, record, updateMutation],
    );

    return {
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
    };
}
