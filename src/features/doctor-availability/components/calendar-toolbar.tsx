import { ChevronLeft, ChevronRight } from "lucide-react";
import { type DateTime } from "luxon";
import { Button } from "@/components/ui/button";
import { fmtRange } from "../utils/calendar.utils";

interface CalendarToolbarProps {
    monday: DateTime;
    onPrevWeek: () => void;
    onNextWeek: () => void;
    onToday: () => void;
}

export function CalendarToolbar({ monday, onPrevWeek, onNextWeek, onToday }: CalendarToolbarProps) {
    return (
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Button variant="outline" size="sm" onClick={onToday}>
                Today
            </Button>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon-sm" onClick={onPrevWeek}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={onNextWeek}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
            <span className="text-sm font-semibold text-foreground">{fmtRange(monday)}</span>
        </div>
    );
}
