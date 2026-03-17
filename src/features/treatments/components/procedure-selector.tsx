import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import type { Procedure } from "@/types/dental.types";

interface ProcedureSelectorProps {
    procedures: Procedure[];
    selected: Procedure | null;
    onSelect: (procedure: Procedure) => void;
    isLoading?: boolean;
    disabled?: boolean;
}

export default function ProcedureSelector({
    procedures,
    selected,
    onSelect,
    isLoading,
    disabled = false,
}: ProcedureSelectorProps) {
    const [open, setOpen] = useState(false);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    disabled={disabled}
                    className="w-full justify-between h-11 rounded-lg border-border font-body text-sm hover:border-card-hover-border transition-colors"
                >
                    {isLoading
                        ? "Loading procedures…"
                        : selected
                          ? selected.name
                          : "Select a procedure…"}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[380px] p-0 rounded-lg shadow-card-hover" align="start">
                <Command>
                    <CommandInput placeholder="Search procedures…" className="font-body" />
                    <CommandList>
                        <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                            No procedure found.
                        </CommandEmpty>
                        <CommandGroup>
                            {procedures.map((proc) => (
                                <CommandItem
                                    key={proc.id}
                                    value={proc.name}
                                    onSelect={() => {
                                        onSelect(proc);
                                        setOpen(false);
                                    }}
                                    className="font-body text-sm"
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            selected?.id === proc.id ? "opacity-100" : "opacity-0",
                                        )}
                                    />
                                    {proc.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
