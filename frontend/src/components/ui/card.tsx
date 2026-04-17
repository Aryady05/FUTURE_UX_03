import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass-panel soft-shadow rounded-[28px] border border-[color:var(--border)] bg-[color:var(--surface)]",
        className,
      )}
      {...props}
    />
  );
}
