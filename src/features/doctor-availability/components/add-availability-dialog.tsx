import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import type { Day, WeeklyAvailability, TimeSlot } from "../types/doctor-availability.types";

const randomId = () => crypto.randomUUID();

const DAYS: { key: Day; label: string; short: string }[] = [
    { key: "monday", label: "Monday", short: "Mon" },
    { key: "tuesday", label: "Tuesday", short: "Tue" },
    { key: "wednesday", label: "Wednesday", short: "Wed" },
    { key: "thursday", label: "Thursday", short: "Thu" },
    { key: "friday", label: "Friday", short: "Fri" },
    { key: "saturday", label: "Saturday", short: "Sat" },
    { key: "sunday", label: "Sunday", short: "Sun" },
];

interface AddAvailabilityDialogProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (weeklyAvailability: WeeklyAvailability) => void;
    isLoading?: boolean;
    existingAvailability?: WeeklyAvailability;
    editSlot?: { day: Day; slot: TimeSlot } | null;
}

export function AddAvailabilityDialog({
    open,
    onClose,
    onSubmit,
    isLoading,
    existingAvailability,
    editSlot,
}: AddAvailabilityDialogProps) {
    const [selectedDays, setSelectedDays] = useState<Day[]>([]);
    const [startTime, setStartTime] = useState("08:00");
    const [endTime, setEndTime] = useState("09:00");

    useEffect(() => {
        if (open) {
            setSelectedDays(editSlot ? [editSlot.day] : []);
            setStartTime(editSlot?.slot.start ?? "08:00");
            setEndTime(editSlot?.slot.end ?? "09:00");
        }
    }, [open, editSlot]);

    function toggleDay(day: Day) {
        if (editSlot) return;
        setSelectedDays((prev) =>
            prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
        );
    }

    function handleSubmit() {
        if (selectedDays.length === 0) {
            toast.error("Please select at least one day");
            return;
        }
        if (startTime >= endTime) {
            toast.error("End time must be after start time");
            return;
        }

        const slot: TimeSlot = {
            id: editSlot?.slot.id ?? randomId(),
            start: startTime,
            end: endTime,
        };

        if (existingAvailability) {
            for (const day of selectedDays) {
                const daySlots = existingAvailability[day] ?? [];
                for (const existing of daySlots) {
                    if (editSlot && existing.id === editSlot.slot.id) continue;
                    if (slot.start < existing.end && slot.end > existing.start) {
                        toast.error(`Overlapping slot detected on ${day}`);
                        return;
                    }
                }
            }
        }

        const availability: WeeklyAvailability = {};
        for (const day of selectedDays) {
            availability[day] = [slot];
        }

        onSubmit(availability);
    }

    function handleClose() {
        setSelectedDays(editSlot ? [editSlot.day] : []);
        setStartTime("08:00");
        setEndTime("09:00");
        onClose();
    }

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-foreground/25 backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 16 }}
                        transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
                    >
                        <div className="mb-6 flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <CalendarDays className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-foreground">
                                        {editSlot ? "Edit Availability" : "Add Availability"}
                                    </h2>
                                    <p className="text-xs text-muted-foreground">
                                        {editSlot
                                            ? "Update the time slot below"
                                            : "Select weekdays and set a time window"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-5">
                            <Label className="mb-2 block text-sm font-medium">
                                {editSlot ? "Day" : "Weekdays"}
                            </Label>
                            <div className="flex flex-wrap gap-2">
                                {DAYS.map(({ key, short }) => {
                                    const isSelected = selectedDays.includes(key);
                                    const isLocked = !!editSlot;
                                    return (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => toggleDay(key)}
                                            disabled={isLocked}
                                            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                                                isSelected
                                                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                                                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                                            } ${isLocked ? "cursor-default" : "cursor-pointer"}`}
                                        >
                                            {short}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-2 gap-4">
                            <div>
                                <Label
                                    htmlFor="start-time"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    Start Time
                                </Label>
                                <Input
                                    id="start-time"
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setStartTime(val === "00:00" ? "12:00" : val);
                                    }}
                                    className="w-full"
                                />
                            </div>
                            <div>
                                <Label
                                    htmlFor="end-time"
                                    className="mb-1.5 block text-sm font-medium"
                                >
                                    End Time
                                </Label>
                                <Input
                                    id="end-time"
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setEndTime(val === "00:00" ? "12:00" : val);
                                    }}
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={handleClose} disabled={isLoading}>
                                Cancel
                            </Button>
                            <Button onClick={handleSubmit} disabled={isLoading}>
                                {isLoading ? (
                                    "Saving…"
                                ) : (
                                    <>
                                        <Plus className="mr-1.5 h-4 w-4" />
                                        {editSlot ? "Update" : "Add"}
                                    </>
                                )}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
