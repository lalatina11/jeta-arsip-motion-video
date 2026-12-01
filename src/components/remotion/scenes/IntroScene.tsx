import { ClipboardList, Star } from "lucide-react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AppHeaderBar } from "../shared/AppHeaderBar";
import { Background } from "../shared/Background";
import { BrandLockup } from "../shared/Brand";
import { clamp, fadeUp, useEnter, useSceneOpacity } from "../shared/animations";

export const IntroScene = () => {
  const frame = useCurrentFrame();

  const sceneOpacity = useSceneOpacity(16, 22);

  const contentIn = useEnter(0);
  const descriptionIn = useEnter(34);
  const guestBadgeIn = useEnter(58);
  const surveyBadgeIn = useEnter(72);

  const zoom = interpolate(frame, [0, 210], [0.94, 1.03], clamp);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <Background />
      <AppHeaderBar />

      <AbsoluteFill className="items-center justify-center pt-20">
        <div
          className="flex flex-col items-center"
          style={{
            opacity: contentIn,
            transform: `translateY(${(1 - contentIn) * 36}px) scale(${zoom})`,
          }}
        >
          <BrandLockup
            centered
            markSize={150}
            titleClassName="text-[112px] leading-none"
            subtitleClassName="mt-6 text-2xl tracking-[0.4em]"
          />

          <Separator className="my-10 w-80" />

          <p
            className="max-w-4xl text-center text-2xl leading-relaxed text-muted-foreground"
            style={fadeUp(descriptionIn, 24)}
          >
            Sistem informasi buku tamu digital dan survei layanan untuk Dinas
            Arsip dan Perpustakaan Daerah Kabupaten Banyumas.
          </p>

          <div className="mt-12 flex items-center gap-5">
            <div style={fadeUp(guestBadgeIn, 24)}>
              <Badge
                variant="secondary"
                className="h-14 gap-2 rounded-full px-7 text-lg font-medium text-secondary-foreground"
              >
                <ClipboardList className="size-5 text-primary" />
                Buku Tamu Digital
              </Badge>
            </div>
            <div style={fadeUp(surveyBadgeIn, 24)}>
              <Badge
                variant="outline"
                className="h-14 gap-2 rounded-full border-border bg-card px-7 text-lg font-medium text-foreground"
              >
                <Star className="size-5 text-primary" />
                Survei Layanan
              </Badge>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
