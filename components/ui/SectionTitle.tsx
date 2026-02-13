import { cn } from "@/lib/utils";

interface SectionTitleProps {
    title: string;
    subtitle?: string;
    className?: string;
    align?: "left" | "center";
}

export function SectionTitle({ title, subtitle, className, align = "center" }: SectionTitleProps) {
    return (
        <div className={cn("flex flex-col gap-2 mb-8", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
            {subtitle && (
                <span className="text-sm font-bold tracking-widest text-accent uppercase">
                    {subtitle}
                </span>
            )}
            <h2 className={cn("text-3xl font-bold tracking-tight text-foreground sm:text-4xl relative inline-block")}>
                {title}
                {/* Underline decoration */}
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary/10 rounded-full"></span>
            </h2>
        </div>
    );
}
