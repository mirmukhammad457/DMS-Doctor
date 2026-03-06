import { useState, useCallback } from "react";
import { DateTime } from "luxon";
import { HOUR_START, ROW_HEIGHT_PX } from "../constants/calendar";

function getMondayOfWeek(dt: DateTime): DateTime {
    return dt.startOf("week");
}

export function useWeekNavigation() {
    const [monday, setMonday] = useState<DateTime>(() => getMondayOfWeek(DateTime.now()));

    const prevWeek = useCallback(() => {
        setMonday((m) => m.minus({ weeks: 1 }));
    }, []);

    const nextWeek = useCallback(() => {
        setMonday((m) => m.plus({ weeks: 1 }));
    }, []);

    const goToday = useCallback(() => setMonday(getMondayOfWeek(DateTime.now())), []);

    const today = DateTime.now().startOf("day");
    const sunday = monday.plus({ days: 6 }).endOf("day");
    const todayOffset =
        today >= monday && today <= sunday ? Math.round(today.diff(monday, "days").days) : -1;

    const now = DateTime.now();
    const nowMinutes = now.hour * 60 + now.minute;
    const nowTop = ((nowMinutes - HOUR_START * 60) / 60) * ROW_HEIGHT_PX;

    return { monday, prevWeek, nextWeek, goToday, todayOffset, nowTop };
}
