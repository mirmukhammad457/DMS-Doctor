import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Odontogram } from "react-odontogram";
import "react-odontogram/style.css";
import { useCallback, useMemo } from "react";

interface TeethDiagramProps {
    selectedTooth: number | null;
    treatedTeeth: Set<number>;
    onSelectTooth: (tooth: number) => void;
    readOnly?: boolean;
}

const universalToFdi: Record<number, number> = {
    1: 18,
    2: 17,
    3: 16,
    4: 15,
    5: 14,
    6: 13,
    7: 12,
    8: 11,
    9: 21,
    10: 22,
    11: 23,
    12: 24,
    13: 25,
    14: 26,
    15: 27,
    16: 28,
    17: 38,
    18: 37,
    19: 36,
    20: 35,
    21: 34,
    22: 33,
    23: 32,
    24: 31,
    25: 41,
    26: 42,
    27: 43,
    28: 44,
    29: 45,
    30: 46,
    31: 47,
    32: 48,
};

const fdiToUniversal: Record<number, number> = {};
for (const [uni, fdi] of Object.entries(universalToFdi)) {
    fdiToUniversal[fdi] = Number(uni);
}

export default function TeethDiagram({
    selectedTooth,
    treatedTeeth,
    onSelectTooth,
    readOnly = false,
}: TeethDiagramProps) {
    const defaultSelected = useMemo(() => {
        const ids: string[] = [];
        if (selectedTooth) {
            const fdi = universalToFdi[selectedTooth];
            if (fdi) ids.push(`teeth-${fdi}`);
        }
        return ids;
    }, [selectedTooth]);

    const teethConditions = useMemo(() => {
        const treatedIds: string[] = [];
        treatedTeeth.forEach((uni) => {
            const fdi = universalToFdi[uni];
            if (fdi) treatedIds.push(`teeth-${fdi}`);
        });
        if (treatedIds.length === 0) return [];
        return [
            {
                label: "Treated",
                teeth: treatedIds,
                outlineColor: "#10b981",
                fillColor: "rgba(16, 185, 129, 0.2)",
            },
        ];
    }, [treatedTeeth]);

    const handleChange = useCallback(
        (selectedTeeth: Array<{ id: string; notations: { universal: string } }>) => {
            if (selectedTeeth.length > 0) {
                const last = selectedTeeth[selectedTeeth.length - 1];
                const universal = Number(last.notations.universal);
                if (universal && !isNaN(universal)) {
                    onSelectTooth(universal);
                }
            }
        },
        [onSelectTooth],
    );

    return (
        <Card className="shadow-card border-border rounded-2xl">
            <CardHeader className="pb-1">
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                    Odontogram
                </CardTitle>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-muted border-2 border-border inline-block" />
                        Available
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-primary inline-block" />
                        Selected
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[#10b981] inline-block" />
                        Treated
                    </span>
                </div>
            </CardHeader>
            <CardContent className="pt-0 pb-3">
                <div
                    className={`w-full max-w-[280px] mx-auto ${
                        readOnly ? "pointer-events-none opacity-60" : ""
                    }`}
                >
                    <Odontogram
                        onChange={handleChange}
                        defaultSelected={defaultSelected}
                        singleSelect
                        theme="light"
                        notation="Universal"
                        showLabels
                        showTooltip
                        selectedColor="hsl(215, 80%, 55%)"
                        hoverColor="hsl(215, 80%, 90%)"
                        teethConditions={teethConditions}
                        maxTeeth={8}
                        layout="circle"
                    />
                </div>
            </CardContent>
        </Card>
    );
}
