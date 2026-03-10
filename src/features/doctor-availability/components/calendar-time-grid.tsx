import { Clock } from "lucide-react";
import { motion } from "framer-motion";
import { HOUR_START, TOTAL_HOURS, ROW_HEIGHT_PX, DAYS_OF_WEEK } from "../constants/calendar";
import { slotColor, slotTop, slotHeight } from "../utils/calendar.utils";
import type { Day, TimeSlot, WeeklyAvailability } from "../types/doctor-availability.types";

interface CalendarTimeGridProps {
    availability: WeeklyAvailability;
    todayOffset: number;
    nowTop: number;
    onSlotClick: (e: React.MouseEvent, day: Day, slot: TimeSlot) => void;
}

export function CalendarTimeGrid({
    availability,
    todayOffset,
    nowTop,
    onSlotClick,
}: CalendarTimeGridProps) {
    return (
        <div className="flex" style={{ height: TOTAL_HOURS * ROW_HEIGHT_PX }}>
            <TimeGutter />

            {DAYS_OF_WEEK.map(({ key }, colIdx) => {
                const slots = availability[key] ?? [];
                const isToday = colIdx === todayOffset;
                return (
                    <div
                        key={key}
                        className={`relative flex-1 border-r border-border last:border-r-0 ${
                            isToday ? "bg-primary/2" : ""
                        }`}
                    >
                        <HourLines />
                        <HalfHourLines />

                        {isToday && <NowIndicator top={nowTop} />}

                        {slots.map((slot) => (
                            <SlotBlock
                                key={slot.id}
                                day={key}
                                slot={slot}
                                colorClass={slotColor(colIdx)}
                                onClick={onSlotClick}
                            />
                        ))}
                    </div>
                );
            })}
        </div>
    );
}

function TimeGutter() {
    return (
        <div className="relative w-16 shrink-0 border-r border-border bg-muted/20">
            {Array.from({ length: TOTAL_HOURS }, (_, i) => i + HOUR_START).map((h) => (
                <div
                    key={h}
                    className="absolute flex w-full items-start justify-end pr-2"
                    style={{ top: (h - HOUR_START) * ROW_HEIGHT_PX - 9 }}
                >
                    <span className="text-[10px] font-medium text-muted-foreground">
                        {h === 0 ? "" : `${String(h).padStart(2, "0")}:00`}
                    </span>
                </div>
            ))}
        </div>
    );
}

function HourLines() {
    return (
        <>
            {Array.from({ length: TOTAL_HOURS }, (_, i) => i).map((h) => (
                <div
                    key={h}
                    className="absolute left-0 right-0 border-t border-border/50"
                    style={{ top: h * ROW_HEIGHT_PX }}
                />
            ))}
        </>
    );
}

function HalfHourLines() {
    return (
        <>
            {Array.from({ length: TOTAL_HOURS }, (_, i) => i).map((h) => (
                <div
                    key={`half-${h}`}
                    className="absolute left-0 right-0 border-t border-dashed border-border/30"
                    style={{ top: h * ROW_HEIGHT_PX + ROW_HEIGHT_PX / 2 }}
                />
            ))}
        </>
    );
}

function NowIndicator({ top }: { top: number }) {
    return (
        <div className="pointer-events-none absolute left-0 right-0 z-10" style={{ top }}>
            <div className="relative flex items-center">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-md" />
                <div className="h-px flex-1 bg-red-500" />
            </div>
        </div>
    );
}

interface SlotBlockProps {
    day: Day;
    slot: TimeSlot;
    colorClass: string;
    onClick: (e: React.MouseEvent, day: Day, slot: TimeSlot) => void;
}

function SlotBlock({ day, slot, colorClass, onClick }: SlotBlockProps) {
    const top = slotTop(slot.start);
    const height = slotHeight(slot.start, slot.end);

    return (
        <motion.button
            initial={{ opacity: 0, scaleY: 0.9 }}
            animate={{ opacity: 1, scaleY: 1 }}
            style={{ top, height }}
            onClick={(e) => onClick(e, day, slot)}
            className={`absolute left-1 right-1 cursor-pointer rounded-md border px-2 py-1 text-left shadow-sm transition-all hover:brightness-95 active:scale-[0.98] ${colorClass}`}
        >
            <div className="flex items-center gap-1">
                <Clock className="h-2.5 w-2.5 shrink-0 opacity-70" />
                <p className="truncate text-[11px] font-semibold leading-tight">
                    {slot.start}–{slot.end}
                </p>
            </div>
            <p className="mt-0.5 truncate text-[10px] opacity-70">Available</p>
        </motion.button>
    );
}
