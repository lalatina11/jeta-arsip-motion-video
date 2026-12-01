import { FileText } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "../shared/Background";
import { BrandLockup } from "../shared/Brand";
import { clamp, fadeUp, useEnter, useSceneOpacity } from "../shared/animations";

const PaperCard = ({
  className,
  rotate,
  opacity,
  drift,
}: {
  className: string;
  rotate: number;
  opacity: number;
  drift: number;
}) => {
  return (
    <div
      className={`app-light absolute w-72 rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-black/50 ${className}`}
      style={{
        opacity,
        transform: `rotate(${rotate}deg) translateY(${drift}px)`,
      }}
    >
      <FileText className="size-10 text-primary" />
      <div className="mt-5 h-2.5 w-3/4 rounded-full bg-muted" />
      <div className="mt-3 h-2.5 w-full rounded-full bg-muted" />
      <div className="mt-3 h-2.5 w-1/2 rounded-full bg-muted" />
    </div>
  );
};

export const HookScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = useSceneOpacity(18, 26);

  const papersIn = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 90 },
  });
  const papersOut = interpolate(frame, [34, 78], [1, 0], clamp);

  const brandIn = spring({
    frame: frame - 42,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 95 },
  });
  const eyebrowIn = useEnter(78);
  const taglineIn = useEnter(98);

  const drift = Math.sin(frame / 40) * 10;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <Background variant="grid" />

      <AbsoluteFill className="items-center justify-center">
        <PaperCard
          className="left-34 top-30"
          rotate={-9}
          opacity={papersIn * papersOut * 0.9}
          drift={drift}
        />
        <PaperCard
          className="right-32 top-38"
          rotate={7}
          opacity={papersIn * papersOut * 0.9}
          drift={-drift}
        />
        <PaperCard
          className="bottom-26 left-1/2 -translate-x-1/2"
          rotate={2}
          opacity={papersIn * papersOut * 0.7}
          drift={drift * 0.6}
        />

        <div
          className="flex flex-col items-center"
          style={{
            opacity: brandIn,
            transform: `translateY(${(1 - brandIn) * 40}px) scale(${0.92 + brandIn * 0.08})`,
          }}
        >
          <div
            className="mb-8 text-lg font-medium uppercase tracking-[0.5em] text-muted-foreground"
            style={fadeUp(eyebrowIn, 20)}
          >
            Dari tumpukan kertas
          </div>

          <BrandLockup
            centered
            framed
            markSize={150}
            titleClassName="text-[116px] leading-none"
            subtitleClassName="mt-5 text-2xl tracking-[0.42em]"
          />

          <p
            className="mt-10 max-w-5xl text-center text-3xl text-muted-foreground"
            style={fadeUp(taglineIn, 26)}
          >
            Buku tamu digital & survei layanan dalam satu platform.
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
