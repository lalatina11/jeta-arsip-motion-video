import { Img, staticFile } from "remotion";
import { cn } from "@/lib/utils";

type LogoProps = {
  size?: number;
  className?: string;
};

export const Logo = ({ size = 56, className }: LogoProps) => {
  return (
    <Img
      src={staticFile("images/logo-banyumas.png")}
      className={className}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
};

type BrandLockupProps = {
  markSize?: number;
  titleClassName?: string;
  subtitleClassName?: string;
  className?: string;
  centered?: boolean;
};

export const BrandLockup = ({
  markSize = 88,
  titleClassName = "text-6xl",
  subtitleClassName = "text-lg",
  className,
  centered = false,
}: BrandLockupProps) => {
  return (
    <div
      className={cn(
        "flex items-center gap-6",
        centered && "flex-col gap-5 text-center",
        className,
      )}
    >
      <Logo size={markSize} />
      <div className={cn(centered && "flex flex-col items-center")}>
        <div
          className={cn(
            "font-bold tracking-tight text-foreground",
            titleClassName,
          )}
        >
          Jeta Arsip
        </div>
        <div
          className={cn(
            "mt-2 font-medium uppercase tracking-[0.32em] text-muted-foreground",
            subtitleClassName,
          )}
        >
          Kabupaten Banyumas
        </div>
      </div>
    </div>
  );
};
