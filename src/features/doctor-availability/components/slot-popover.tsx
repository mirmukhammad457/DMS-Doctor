import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Day, TimeSlot } from "../types/doctor-availability.types";

interface SlotPopoverProps {
    open: boolean;
    day: Day;
    slot: TimeSlot;
    anchorRect: DOMRect | null;
    onEdit: (day: Day, slot: TimeSlot) => void;
    onDelete: (day: Day, slot: TimeSlot) => void;
    onClose: () => void;
}

export function SlotPopover({
    open,
    day,
    slot,
    anchorRect,
    onEdit,
    onDelete,
    onClose,
}: SlotPopoverProps) {
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
                onClose();
            }
        }
        if (open) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open, onClose]);

    const POPOVER_HEIGHT = 150;
    const spaceAbove = anchorRect ? anchorRect.top : 0;
    const showBelow = anchorRect ? spaceAbove < POPOVER_HEIGHT - 8 : false;

    const style = anchorRect
        ? showBelow
            ? {
                  top: anchorRect.bottom - 8,
                  left: anchorRect.left + anchorRect.width / 2 + 8,
                  transform: "translateX(-50%)",
              }
            : {
                  top: anchorRect.top + 8,
                  left: anchorRect.left + anchorRect.width / 2 + 8,
                  transform: "translate(-50%, -100%)",
              }
        : {};

    const dayLabel = day.charAt(0).toUpperCase() + day.slice(1);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    ref={popoverRef}
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    style={{ position: "fixed", zIndex: 100, ...style }}
                    className="min-w-[200px] rounded-xl border border-border bg-card p-3 shadow-xl"
                >
                    <div className="mb-2 border-b border-border pb-2">
                        <p className="text-xs font-semibold text-foreground">{dayLabel}</p>
                        <p className="text-xs text-muted-foreground">
                            {slot.start} — {slot.end}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="justify-start"
                            onClick={() => {
                                onEdit(day, slot);
                                onClose();
                            }}
                        >
                            <Pencil className="h-3.5 w-3.5 text-primary" />
                            Edit slot
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => {
                                onDelete(day, slot);
                                onClose();
                            }}
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete slot
                        </Button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
