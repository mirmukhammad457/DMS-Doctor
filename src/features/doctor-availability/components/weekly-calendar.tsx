import { useRef, useState } from "react";
import { useWeekNavigation } from "../hooks/use-week-navigation";
import { CalendarToolbar } from "./calendar-toolbar";
import { CalendarDayHeader } from "./calendar-day-header";
import { CalendarTimeGrid } from "./calendar-time-grid";
import { SlotPopover } from "./slot-popover";
import type { Day, TimeSlot, WeeklyAvailability } from "../types/doctor-availability.types";

interface PopoverState {
    open: boolean;
    day: Day;
    slot: TimeSlot;
    rect: DOMRect | null;
}

interface WeeklyCalendarProps {
    availability: WeeklyAvailability;
    onEditSlot: (day: Day, slot: TimeSlot) => void;
    onDeleteSlot: (day: Day, slot: TimeSlot) => void;
}

export function WeeklyCalendar({ availability, onEditSlot, onDeleteSlot }: WeeklyCalendarProps) {
    const { monday, prevWeek, nextWeek, goToday, todayOffset, nowTop } = useWeekNavigation();
    const [popover, setPopover] = useState<PopoverState>({
        open: false,
        day: "monday",
        slot: { id: "", start: "", end: "" },
        rect: null,
    });
    const scrollRef = useRef<HTMLDivElement>(null);

    function handleSlotClick(e: React.MouseEvent, day: Day, slot: TimeSlot) {
        e.stopPropagation();
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setPopover({ open: true, day, slot, rect });
    }

    return (
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <CalendarToolbar
                monday={monday}
                onPrevWeek={prevWeek}
                onNextWeek={nextWeek}
                onToday={goToday}
            />

            <CalendarDayHeader monday={monday} todayOffset={todayOffset} />

            <div ref={scrollRef} className="flex-1 overflow-auto">
                <CalendarTimeGrid
                    availability={availability}
                    todayOffset={todayOffset}
                    nowTop={nowTop}
                    onSlotClick={handleSlotClick}
                />
            </div>

            <SlotPopover
                open={popover.open}
                day={popover.day}
                slot={popover.slot}
                anchorRect={popover.rect}
                onEdit={onEditSlot}
                onDelete={onDeleteSlot}
                onClose={() => setPopover((p) => ({ ...p, open: false }))}
            />
        </div>
    );
}
