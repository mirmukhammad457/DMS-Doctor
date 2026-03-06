import { type DateTime } from "luxon";
import { DAYS_OF_WEEK } from "../constants/calendar";

interface CalendarDayHeaderProps {
    monday: DateTime;
    todayOffset: number;
}

export function CalendarDayHeader({ monday, todayOffset }: CalendarDayHeaderProps) {
    return (
        <div className="flex border-b border-border">
            <div className="w-16 shrink-0 border-r border-border bg-muted/30" />
            {DAYS_OF_WEEK.map(({ key, short }, idx) => {
                const date = monday.plus({ days: idx });
                const isToday = idx === todayOffset;
                return (
                    <div
                        key={key}
                        className={`flex flex-1 flex-col items-center justify-center py-2 ${
                            isToday ? "bg-primary/5" : ""
                        }`}
                    >
                        <span
                            className={`text-xs font-medium ${
                                isToday ? "text-primary" : "text-muted-foreground"
                            }`}
                        >
                            {short}
                        </span>
                        <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${
                                isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                            }`}
                        >
                            {date.day}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}
