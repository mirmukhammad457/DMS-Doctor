import { Smile } from "lucide-react";

const Navbar = () => {
    return (
        <nav className="border-b border-border bg-card/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                        <Smile className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="font-heading text-lg font-bold text-foreground">
                        Dental Management System
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="hidden text-sm text-muted-foreground sm:inline">
                        Patients Private Space
                    </span>
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-medium text-secondary-foreground">D</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
