import { Archive, Check, ClipboardList, Star } from "lucide-react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../shared/Background";
import { BrandLockup } from "../shared/Brand";
import { clamp, fadeUp, useEnter, useSceneOpacity } from "../shared/animations";

const MiniField = ({ width = "100%" }: { width?: string }) => (
  <div
    className="mt-3 h-9 rounded-lg border border-border bg-background/50"
    style={{ width }}
  />
);

const GuestBookMockup = () => {
  return (
    <div className="w-115 rounded-3xl border border-border bg-card p-7 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <ClipboardList className="size-5" />
        </div>
        <div>
          <div className="text-base font-semibold text-card-foreground">
            Buku Tamu
          </div>
          <div className="text-xs text-muted-foreground">Formulir kunjungan</div>
        </div>
      </div>
      <div className="mt-6 h-2.5 w-20 rounded-full bg-muted" />
      <MiniField />
      <div className="mt-5 h-2.5 w-24 rounded-full bg-muted" />
      <div className="mt-3 flex gap-2">
        <div className="h-8 w-24 rounded-lg border border-primary bg-primary/20" />
        <div className="h-8 w-24 rounded-lg border border-border" />
      </div>
      <div className="mt-5 h-2.5 w-16 rounded-full bg-muted" />
      <div className="mt-3 grid grid-cols-4 gap-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className={
              index === 5
                ? "h-8 rounded-lg border border-primary bg-primary"
                : "h-8 rounded-lg border border-border bg-background/40"
            }
          />
        ))}
      </div>
      <div className="mt-5 h-2.5 w-24 rounded-full bg-muted" />
      <div className="mt-3 h-16 rounded-lg border border-border bg-background/50" />
    </div>
  );
};

const SurveyMockup = () => {
  return (
    <div className="w-115 rounded-3xl border border-border bg-card p-7 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Star className="size-5" />
        </div>
        <div>
          <div className="text-base font-semibold text-card-foreground">
            Survei Layanan
          </div>
          <div className="text-xs text-muted-foreground">Tahun 2026</div>
        </div>
      </div>
      <div className="mt-6 h-2.5 w-28 rounded-full bg-muted" />
      <MiniField />
      {Array.from({ length: 4 }).map((_, row) => (
        <div key={row} className="mt-4 flex items-center gap-2">
          <div className="h-2.5 flex-1 rounded-full bg-muted" />
          <div className="flex gap-1.5">
            {Array.from({ length: 4 }).map((__, column) => (
              <div
                key={column}
                className={
                  column === 3
                    ? "flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground"
                    : "size-6 rounded-md border border-border bg-background/40"
                }
              >
                {column === 3 ? <Check className="size-3" /> : null}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-6 flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground">
        <Archive className="size-4" />
        Kirim Survei
      </div>
    </div>
  );
};

export const ClosingScene = () => {
  const frame = useCurrentFrame();

  const sceneOpacity = useSceneOpacity(18, 40);
  const contentIn = useEnter(24);
  const taglineIn = useEnter(56);
  const creditIn = useEnter(78);
  const leftIn = useEnter(8);
  const rightIn = useEnter(16);

  const zoom = interpolate(frame, [0, 90], [1.12, 1], clamp);
  const float = Math.sin(frame / 38) * 8;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <Background variant="grid" />

      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <div
          className="app-light absolute left-24 top-44"
          style={{
            opacity: leftIn * 0.95,
            transform: `translateX(${(1 - leftIn) * -90}px) translateY(${float}px) rotate(-5deg)`,
          }}
        >
          <GuestBookMockup />
        </div>

        <div
          className="app-light absolute right-24 top-52"
          style={{
            opacity: rightIn * 0.95,
            transform: `translateX(${(1 - rightIn) * 90}px) translateY(${-float}px) rotate(5deg)`,
          }}
        >
          <SurveyMockup />
        </div>

        <AbsoluteFill className="items-center justify-center">
          <div
            className="flex w-220 flex-col items-center text-center"
            style={{
              opacity: contentIn,
              transform: `translateY(${(1 - contentIn) * 30}px)`,
            }}
          >
            <BrandLockup
              centered
              framed
              markSize={132}
              titleClassName="text-8xl leading-none"
              subtitleClassName="mt-5 text-xl tracking-[0.38em]"
            />

            <p
              className="mt-9 text-2xl leading-relaxed text-muted-foreground"
              style={fadeUp(taglineIn, 22)}
            >
              Praktis bagi pengunjung, efisien bagi pelayanan.
            </p>

            <p
              className="mt-3 text-2xl font-medium text-foreground"
              style={fadeUp(taglineIn, 22)}
            >
              Jeta Arsip — layanan kearsipan yang modern, responsif, dan
              terpercaya.
            </p>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      <div
        className="absolute bottom-12 w-full text-center text-sm uppercase tracking-[0.22em] text-muted-foreground"
        style={{ opacity: creditIn * 0.85 }}
      >
        © 2026 Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas
      </div>
    </AbsoluteFill>
  );
};
