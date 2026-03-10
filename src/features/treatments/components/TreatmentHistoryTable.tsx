import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { Treatment } from "@/types/dental.types";

import { ClipboardList } from "lucide-react";

function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    const monthName = date.toLocaleDateString("en-US", { month: "long" });
    return `${day}.${month}.${year} - ${monthName} ${day}`;
}

interface TreatmentHistoryTableProps {
    treatments: Treatment[];
    isLoading: boolean;
}

export default function TreatmentHistoryTable({
    treatments,
    isLoading,
}: TreatmentHistoryTableProps) {
    return (
        <Card className="shadow-card border-border rounded-2xl animate-fade-in-up-delay-3">
            <CardHeader className="pb-3">
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-primary" />
                    Treatment History
                    {treatments.length > 0 && (
                        <span className="ml-auto text-xs font-body font-normal bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                            {treatments.length} record{treatments.length !== 1 ? "s" : ""}
                        </span>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-10 bg-muted rounded-lg animate-pulse" />
                        ))}
                    </div>
                ) : treatments.length === 0 ? (
                    <div className="text-center py-10 text-muted-foreground text-sm font-body">
                        No treatments recorded yet for this appointment.
                    </div>
                ) : (
                    <div className="rounded-lg border border-border overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-muted/50 hover:bg-muted/50">
                                    <TableHead className="font-heading text-xs uppercase tracking-wider font-semibold w-[120px]">
                                        Date
                                    </TableHead>
                                    <TableHead className="font-heading text-xs uppercase tracking-wider font-semibold w-[80px]">
                                        Tooth
                                    </TableHead>
                                    <TableHead className="font-heading text-xs uppercase tracking-wider font-semibold">
                                        Procedure
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {treatments.map((t, i) => (
                                    <TableRow
                                        key={t.id}
                                        className="font-body text-sm transition-colors"
                                        style={{ animationDelay: `${i * 50}ms` }}
                                    >
                                        <TableCell className="text-muted-foreground">
                                            {formatDate(t.createdDate)}
                                        </TableCell>
                                        <TableCell>
                                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold font-heading">
                                                {t.toothNumber}
                                            </span>
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {t.procedure.name}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
