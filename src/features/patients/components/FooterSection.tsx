import { Smile } from "lucide-react";

const FooterSection = () => (
    <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto max-w-3xl px-5">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="text-center sm:text-left">
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                            <Smile className="h-4 w-4 text-primary-foreground" />
                        </div>
                        <span className="font-heading text-base font-bold text-foreground">Dental Management Platform</span>
                    </div>
                    <p className="mt-2 max-w-xs text-xs text-muted-foreground leading-relaxed">
                        The trusted platform for finding and booking dental care. Verified professionals, seamless experience.
                    </p>
                </div>

                <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground sm:items-end">
                    <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-foreground transition-colors">Support</a>
                    <span className="mt-1 text-muted-foreground/60">contact@DMS.com</span>
                </div>
            </div>

            <div className="mt-8 text-center text-[11px] text-muted-foreground/50">
                © {new Date().getFullYear()} Dental Management Platform. All rights reserved.
            </div>
        </div>
    </footer>
);

export default FooterSection;
