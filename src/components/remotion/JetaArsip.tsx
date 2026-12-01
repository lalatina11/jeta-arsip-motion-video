import { Archive, ClipboardList, FileText, Star } from "lucide-react";
import type { ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const FONT_FAMILY =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

const useEnter = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, mass: 0.7, stiffness: 110 },
  });
};

const fadeUp = (progress: number, distance = 48) => ({
  opacity: progress,
  transform: `translateY(${(1 - progress) * distance}px)`,
});

type BadgeProps = {
  icon: ReactNode;
  label: string;
  progress: number;
};

const Badge = ({ icon, label, progress }: BadgeProps) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "18px 30px",
        borderRadius: 999,
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
        color: "var(--card-foreground)",
        fontSize: 28,
        fontWeight: 500,
        ...fadeUp(progress, 32),
      }}
    >
      <span style={{ display: "flex", color: "var(--primary-foreground)" }}>
        {icon}
      </span>
      {label}
    </div>
  );
};

const FloatingDocument = ({
  side,
  frame,
  opacity,
}: {
  side: "left" | "right";
  frame: number;
  opacity: number;
}) => {
  const direction = side === "left" ? -1 : 1;
  const drift = Math.sin(frame / 42 + (side === "left" ? 0 : 1.4)) * 12;

  return (
    <div
      style={{
        position: "absolute",
        top: side === "left" ? 300 : 560,
        left: side === "left" ? 140 : undefined,
        right: side === "right" ? 140 : undefined,
        width: 300,
        padding: 28,
        borderRadius: 28,
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
        boxShadow: "0 40px 80px -40px rgba(0, 0, 0, 0.6)",
        opacity,
        transform: `rotate(${direction * 6}deg) translateY(${drift}px)`,
      }}
    >
      <FileText size={44} color="var(--primary)" />
      <div
        style={{
          marginTop: 22,
          height: 12,
          width: "72%",
          borderRadius: 999,
          backgroundColor: "var(--muted)",
        }}
      />
      <div
        style={{
          marginTop: 14,
          height: 12,
          width: "100%",
          borderRadius: 999,
          backgroundColor: "var(--muted)",
        }}
      />
      <div
        style={{
          marginTop: 14,
          height: 12,
          width: "54%",
          borderRadius: 999,
          backgroundColor: "var(--muted)",
        }}
      />
    </div>
  );
};

export const JetaArsip = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconIn = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 90 },
  });
  const titleIn = useEnter(18);
  const subtitleIn = useEnter(36);
  const dividerIn = useEnter(48);
  const badgeOneIn = useEnter(60);
  const badgeTwoIn = useEnter(72);
  const footerIn = useEnter(90);

  const outro = interpolate(frame, [210, 240], [1, 0], clamp);
  const float = Math.sin(frame / 45) * 5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 72%)",
          opacity: 0.7,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, color-mix(in oklab, var(--primary) 30%, transparent) 0%, transparent 62%)",
        }}
      />

      <FloatingDocument
        side="left"
        frame={frame}
        opacity={0.55 * iconIn * outro}
      />
      <FloatingDocument
        side="right"
        frame={frame}
        opacity={0.55 * iconIn * outro}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          transform: `translateY(${float}px)`,
          opacity: outro,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 184,
            height: 184,
            borderRadius: 44,
            background:
              "linear-gradient(145deg, color-mix(in oklab, var(--primary) 85%, white) 0%, var(--primary) 55%, color-mix(in oklab, var(--primary) 70%, black) 100%)",
            border: "1px solid var(--border)",
            boxShadow:
              "0 40px 90px -30px color-mix(in oklab, var(--primary) 70%, transparent)",
            transform: `scale(${iconIn}) rotate(${(1 - iconIn) * -12}deg)`,
            opacity: iconIn,
          }}
        >
          <Archive size={92} color="var(--primary-foreground)" />
        </div>

        <div
          style={{
            marginTop: 54,
            fontSize: 148,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 1,
            ...fadeUp(titleIn, 56),
            filter: `blur(${(1 - titleIn) * 10}px)`,
          }}
        >
          Jeta Arsip
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            fontWeight: 500,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "var(--muted-foreground)",
            ...fadeUp(subtitleIn, 32),
          }}
        >
          Kabupaten Banyumas
        </div>

        <div
          style={{
            marginTop: 44,
            width: 220 * dividerIn,
            height: 2,
            backgroundColor: "var(--border)",
          }}
        />

        <div style={{ display: "flex", gap: 20, marginTop: 44 }}>
          <Badge
            icon={<ClipboardList size={26} />}
            label="Buku Tamu Digital"
            progress={badgeOneIn}
          />
          <Badge
            icon={<Star size={26} />}
            label="Survei Layanan"
            progress={badgeTwoIn}
          />
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 56,
          width: "100%",
          textAlign: "center",
          fontSize: 22,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--muted-foreground)",
          opacity: footerIn * 0.8 * outro,
        }}
      >
        Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas
      </div>
    </AbsoluteFill>
  );
};
