import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SuccessToastProps = {
  progress: number;
  title: string;
  description: string;
  className?: string;
};

export const SuccessToast = ({
  progress,
  title,
  description,
  className,
}: SuccessToastProps) => {
  return (
    <div
      className={cn(
        "absolute right-12 top-12 z-50 flex items-start gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-2xl",
        className,
      )}
      style={{
        opacity: progress,
        transform: `translateY(${(1 - progress) * -28}px) scale(${0.96 + progress * 0.04})`,
      }}
    >
      <CheckCircle2 className="mt-0.5 size-8 text-primary" />
      <div>
        <p className="text-lg font-semibold text-card-foreground">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};
