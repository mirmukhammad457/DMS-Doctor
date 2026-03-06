import { Link } from "react-router-dom";
import { MoveLeft, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
            <div className="relative mb-8">
                <div className="absolute -left-12 -top-12 h-24 w-24 rounded-full bg-primary/10 animate-pulse" />
                <div className="absolute -bottom-8 -right-8 h-16 w-16 rounded-full bg-secondary/20 animate-bounce" />
                <HelpCircle className="relative h-32 w-32 text-primary" />
            </div>

            <h1 className="mb-2 text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl">
                404
            </h1>
            <p className="mb-8 text-xl font-medium text-muted-foreground sm:text-2xl">
                Oops! The page you're looking for doesn't exist.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                    asChild
                    size="lg"
                    className="rounded-full px-8 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                >
                    <Link to="/">
                        <MoveLeft className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </Button>
                <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full px-8 transition-all hover:bg-accent hover:text-accent-foreground"
                    onClick={() => window.history.back()}
                >
                    Go Back
                </Button>
            </div>

            <div className="mt-16 text-sm text-muted-foreground">
                <p>If you believe this is an error, please contact support.</p>
            </div>
        </div>
    );
}
