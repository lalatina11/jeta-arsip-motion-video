import { ClipboardList, Send, Star } from "lucide-react";
import type { ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AppHeaderBar } from "../shared/AppHeaderBar";
import { Background } from "../shared/Background";
import { Cursor } from "../shared/Cursor";
import { SuccessToast } from "../shared/SuccessToast";
import {
  clamp,
  fadeUp,
  useCursorPath,
  useEnter,
  useSceneOpacity,
} from "../shared/animations";

const PAGE_WIDTH = 1440;
const PAGE_SCALE = 0.9;
const WINDOW_WIDTH = PAGE_WIDTH * PAGE_SCALE;
const WINDOW_HEIGHT = 920;

const QUESTIONS: { number: number; text: string; options: string[] }[] = [
  {
    number: 2,
    text: "Bagaimana pendapat Saudara tentang kesesuaian persyaratan pelayanan dengan jenis pelayanannya?",
    options: ["Tidak Sesuai", "Kurang Sesuai", "Sesuai", "Sangat Sesuai"],
  },
  {
    number: 3,
    text: "Bagaimana pemahaman Saudara tentang kemudahan prosedur pelayanan di unit ini?",
    options: ["Tidak Mudah", "Kurang Mudah", "Mudah", "Sangat Mudah"],
  },
  {
    number: 4,
    text: "Bagaimana pendapat Saudara tentang kecepatan waktu dalam memberikan pelayanan?",
    options: ["Tidak Cepat", "Kurang Cepat", "Cepat", "Sangat Cepat"],
  },
  {
    number: 5,
    text: "Bagaimana pendapat Saudara tentang kewajaran biaya/tarif dalam pelayanan?",
    options: ["Sangat Mahal", "Mahal", "Murah", "Gratis"],
  },
  {
    number: 6,
    text: "Bagaimana pendapat Saudara tentang kesesuaian produk pelayanan antara yang tercantum dalam standar pelayanan dengan hasil yang diberikan?",
    options: ["Tidak Sesuai", "Kurang Sesuai", "Sesuai", "Sangat Sesuai"],
  },
  {
    number: 7,
    text: "Bagaimana pendapat Saudara tentang kompetensi/kemampuan petugas dalam pelayanan?",
    options: [
      "Tidak Kompeten",
      "Kurang Kompeten",
      "Kompeten",
      "Sangat Kompeten",
    ],
  },
  {
    number: 8,
    text: "Bagaimana pendapat Saudara tentang perilaku petugas selama pelayanan terkait kesopanan dan keramahan?",
    options: [
      "Tidak Sopan dan Ramah",
      "Kurang Sopan dan Ramah",
      "Sopan dan Ramah",
      "Sangat Sopan dan Ramah",
    ],
  },
  {
    number: 9,
    text: "Bagaimana pendapat Saudara tentang penanganan pengaduan pengguna layanan?",
    options: [
      "Tidak Ada",
      "Ada Tetapi Tidak Berfungsi",
      "Kurang Maksimal/ Kurang Baik",
      "Dikelola Dengan Baik",
    ],
  },
  {
    number: 10,
    text: "Bagaimana pendapat Saudara tentang kualitas sarana dan prasarana?",
    options: ["Buruk", "Sedang", "Baik", "Sangat Baik"],
  },
];

const QUESTION_TOP = 642;
const QUESTION_HEIGHT = 132;
const OPTION_CLICK_X = 1173;

const CLICK_FRAMES = [105, 135, 165, 195, 225, 255, 285, 315, 345];
const SUBMIT_FRAME = 390;

const typeText = (text: string, frame: number, start: number, end: number) => {
  const progress = interpolate(frame, [start, end], [0, 1], clamp);
  return text.slice(0, Math.round(progress * text.length));
};

const OptionCard = ({
  selected,
  children,
}: {
  selected: boolean;
  children: ReactNode;
}) => {
  return (
    <div
      className={cn(
        "flex h-11 items-center gap-3 rounded-lg border px-3 text-sm text-foreground",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card",
      )}
    >
      <span
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded-full border",
          selected ? "border-primary-foreground" : "border-input",
        )}
      >
        {selected ? (
          <span className="size-2 rounded-full bg-primary-foreground" />
        ) : null}
      </span>
      {children}
    </div>
  );
};

export const SurveyScene = () => {
  const frame = useCurrentFrame();

  const sceneOpacity = useSceneOpacity(14, 18);
  const contentIn = useEnter(0);
  const toastIn = useEnter(SUBMIT_FRAME + 8);

  const name = typeText("Rizky Pratama", frame, 45, 85);

  const cursor = useCursorPath([
    { at: 0, x: 1500, y: 2400 },
    { at: 25, x: 1500, y: 2400 },
    { at: 45, x: 980, y: 587 },
    { at: 85, x: 980, y: 587 },
    { at: 100, x: OPTION_CLICK_X, y: QUESTION_TOP + 94 },
    { at: 130, x: OPTION_CLICK_X, y: QUESTION_TOP + QUESTION_HEIGHT + 94 },
    {
      at: 160,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 2 + 94,
    },
    {
      at: 190,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 3 + 94,
    },
    {
      at: 220,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 4 + 94,
    },
    {
      at: 250,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 5 + 94,
    },
    {
      at: 280,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 6 + 94,
    },
    {
      at: 310,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 7 + 94,
    },
    {
      at: 340,
      x: OPTION_CLICK_X,
      y: QUESTION_TOP + QUESTION_HEIGHT * 8 + 94,
    },
    { at: 385, x: 980, y: 1886 },
    { at: 450, x: 980, y: 1886 },
  ]);

  const cameraY = interpolate(
    frame,
    [0, 60, 100, 130, 160, 190, 220, 250, 280, 310, 340, 390, 450],
    [0, 0, 120, 240, 360, 480, 600, 720, 840, 960, 1020, 1065, 1065],
    clamp,
  );

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <Background variant="grid" />

      <AbsoluteFill className="items-center justify-center">
        <div
          className="app-light relative overflow-hidden rounded-2xl border border-white/10 bg-background shadow-[0_50px_120px_-20px_rgba(0,0,0,0.9)]"
          style={{ width: WINDOW_WIDTH, height: WINDOW_HEIGHT }}
        >
          <div
            className="relative"
            style={{
              width: PAGE_WIDTH,
              transform: `scale(${PAGE_SCALE})`,
              transformOrigin: "top left",
            }}
          >
            <AppHeaderBar />

            <div
              className="relative"
              style={{ transform: `translateY(${-cameraY}px)` }}
            >
              <div className="px-10 pt-40">
            <div className="flex justify-center" style={fadeUp(contentIn, 16)}>
              <Badge
                variant="secondary"
                className="h-10 gap-2 rounded-full bg-secondary px-5 text-base font-medium text-secondary-foreground"
              >
                <Star className="size-4 text-primary" />
                Survei Layanan
              </Badge>
            </div>

            <h1 className="mx-auto mt-6 max-w-6xl text-center text-4xl font-bold uppercase leading-tight tracking-tight text-foreground">
              Survei Kepuasan Masyarakat tentang Pelayanan Kearsipan - Tahun
              2026
            </h1>

            <p className="mt-3 text-center text-xl text-muted-foreground">
              Survei kepuasan masyarakat terhadap pelayanan kearsipan tahun
              2026.
            </p>

            <div style={{ marginTop: 40 }}>
              <Card
                className="gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm"
                style={{ opacity: contentIn }}
              >
                <div className="flex items-start gap-3 border-b border-border px-10 py-7">
                  <ClipboardList className="mt-1 size-6 text-primary" />
                  <div>
                    <h2 className="text-2xl font-bold text-card-foreground">
                      Formulir Survei
                    </h2>
                    <p className="mt-1 text-base text-muted-foreground">
                      Mohon lengkapi semua pertanyaan bertanda bintang{" "}
                      <span className="text-destructive">(*)</span> sesuai
                      pengalaman Anda.
                    </p>
                  </div>
                </div>

                <div className="px-10 py-8">
                  <div className="flex items-start gap-10" style={{ height: 110 }}>
                    <div className="flex w-120 shrink-0 items-start gap-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        1
                      </span>
                      <div>
                        <div className="text-lg font-semibold leading-tight text-foreground">
                          Nama <span className="text-destructive">*</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex h-full flex-1 items-center">
                      <Input
                        readOnly
                        value={name}
                        placeholder="Masukkan nama..."
                        className="h-12 text-base"
                      />
                    </div>
                  </div>

                  {QUESTIONS.map((question, index) => {
                    const selected = frame >= CLICK_FRAMES[index];

                    return (
                      <div
                        key={question.number}
                        className="flex items-start gap-10"
                        style={{ height: QUESTION_HEIGHT }}
                      >
                        <div className="flex w-120 shrink-0 items-start gap-4 pt-2">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                            {question.number}
                          </span>
                          <div className="text-base font-semibold leading-snug text-foreground">
                            {question.text}{" "}
                            <span className="text-destructive">*</span>
                          </div>
                        </div>

                        <div className="grid flex-1 grid-cols-2 gap-3 pt-4">
                          {question.options.map((option, optionIndex) => (
                            <OptionCard
                              key={option}
                              selected={selected && optionIndex === 3}
                            >
                              {option}
                            </OptionCard>
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  <Button
                    className={cn(
                      "mt-7 h-14 w-full gap-2 text-lg font-medium",
                      frame >= SUBMIT_FRAME && "translate-y-px",
                    )}
                  >
                    <Send className="size-5" />
                    Kirim Survei
                  </Button>
                </div>
              </Card>
            </div>

            <div className="mt-8 pb-10 text-center text-sm text-muted-foreground">
              <p>
                © 2026 Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas.
              </p>
              <p className="mt-1">Sistem Informasi Layanan Jeta Arsip.</p>
            </div>
          </div>

              <Cursor
                x={cursor.x}
                y={cursor.y}
                clickFrames={[...CLICK_FRAMES, SUBMIT_FRAME]}
                scale={1.2}
              />
            </div>
          </div>

          <SuccessToast
            className="right-6 top-6"
            progress={toastIn}
            title="Survei terkirim"
            description="Masukan Anda membantu kami meningkatkan layanan."
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
