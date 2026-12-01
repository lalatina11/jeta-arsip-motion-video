import { Img, staticFile } from "remotion";
import { cn } from "@/lib/utils";

type LogoProps = {
  size?: number;
  className?: string;
  framed?: boolean;
};

export const Logo = ({ size = 56, className, framed = false }: LogoProps) => {
  const image = (
    <Img
      src={staticFile("images/logo-banyumas.png")}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );

  if (!framed) {
    return image;
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-2xl bg-white p-2.5 shadow-lg shadow-black/40",
        className,
      )}
      style={{ width: size + 20, height: size + 20 }}
    >
      {image}
    </div>
  );
};

type BrandLockupProps = {
  markSize?: number;
  titleClassName?: string;
  subtitleClassName?: string;
  className?: string;
  centered?: boolean;
  framed?: boolean;
};

export const BrandLockup = ({
  markSize = 88,
  titleClassName = "text-6xl",
  subtitleClassName = "text-lg",
  className,
  centered = false,
  framed = false,
}: BrandLockupProps) => {
  return (
    <div
      className={cn(
        "flex items-center gap-6",
        centered && "flex-col gap-5 text-center",
        className,
      )}
    >
      <Logo size={markSize} framed={framed} />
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
