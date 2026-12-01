import { BookOpen, Send, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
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

const EDUCATION = ["TK", "SD", "SMP", "SMA/SLTA/SMK", "D3", "S1", "S2", "S3"];
const JOBS = [
  "PNS",
  "TNI/POLRI",
  "Guru",
  "Karyawan Swasta",
  "BUMN/BUMD",
  "Pensiunan",
  "Pelajar",
  "Mahasiswa",
  "Ibu Rumah Tangga",
  "Lainnya",
];
const PURPOSES = [
  "Bimbingan/Konsultasi",
  "Peminjaman Arsip",
  "Penelusuran Arsip",
  "Kunjungan/Wisata Arsip",
  "Penyerahan Arsip",
  "Lainnya",
];

const CLICK = {
  gender: 130,
  education: 170,
  job: 210,
  purpose: 340,
  submit: 385,
} as const;

const typeText = (text: string, frame: number, start: number, end: number) => {
  const progress = interpolate(frame, [start, end], [0, 1], clamp);
  return text.slice(0, Math.round(progress * text.length));
};

const RadioCard = ({
  selected,
  children,
}: {
  selected: boolean;
  children: ReactNode;
}) => {
  return (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-lg border px-4 text-base text-foreground",
        selected ? "border-primary bg-primary/5" : "border-border bg-card",
      )}
    >
      <span
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded-full border",
          selected ? "border-primary" : "border-input",
        )}
      >
        {selected ? <span className="size-2 rounded-full bg-primary" /> : null}
      </span>
      {children}
    </div>
  );
};

const OptionCard = ({
  selected,
  children,
}: {
  selected: boolean;
  children: ReactNode;
}) => {
  return (
    <RadioCard selected={selected}>{children}</RadioCard>
  );
};

const FieldRow = ({
  number,
  label,
  hint,
  height,
  children,
}: {
  number: number;
  label: string;
  hint: string;
  height: number;
  children: ReactNode;
}) => {
  return (
    <div className="flex items-start gap-10" style={{ height }}>
      <div className="flex w-90 shrink-0 items-start gap-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {number}
        </span>
        <div>
          <div className="text-lg font-semibold leading-tight text-foreground">
            {label} <span className="text-destructive">*</span>
          </div>
          <div className="mt-1 text-sm text-muted-foreground">{hint}</div>
        </div>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
};

export const GuestBookScene = () => {
  const frame = useCurrentFrame();

  const sceneOpacity = useSceneOpacity(14, 18);
  const cardIn = useEnter(0);
  const toastIn = useEnter(CLICK.submit + 7);

  const gender: string = frame >= CLICK.gender ? "L" : "";
  const education = frame >= CLICK.education ? "S1" : "";
  const job = frame >= CLICK.job ? "Mahasiswa" : "";
  const purpose = frame >= CLICK.purpose ? "Penelusuran Arsip" : "";

  const name = typeText("Rizky Pratama", frame, 55, 95);
  const address = typeText(
    "Jl. Raya Banyumas No. 12, Purwokerto",
    frame,
    240,
    300,
  );

  const cursor = useCursorPath([
    { at: 0, x: 1400, y: 2000 },
    { at: 25, x: 1400, y: 2000 },
    { at: 50, x: 920, y: 587 },
    { at: 100, x: 920, y: 587 },
    { at: 125, x: 696, y: 697 },
    { at: 165, x: 1219, y: 840 },
    { at: 205, x: 920, y: 1094 },
    { at: 235, x: 920, y: 1260 },
    { at: 300, x: 920, y: 1260 },
    { at: 335, x: 1219, y: 1370 },
    { at: 378, x: 920, y: 1528 },
    { at: 450, x: 920, y: 1528 },
  ]);

  const cameraY = interpolate(
    frame,
    [0, 60, 100, 130, 170, 210, 250, 340, 390, 450],
    [0, 0, 100, 120, 240, 360, 480, 560, 678, 678],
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
            <div className="flex justify-center" style={fadeUp(cardIn, 16)}>
              <Badge
                variant="secondary"
                className="h-10 gap-2 rounded-full bg-secondary px-5 text-base font-medium text-secondary-foreground"
              >
                <Sparkles className="size-4 text-primary" />
                Buku Tamu Digital
              </Badge>
            </div>

            <h1 className="mt-6 text-center text-5xl font-bold tracking-tight text-foreground">
              Buku Tamu Kunjungan
            </h1>

            <p className="mx-auto mt-4 max-w-5xl text-center text-xl leading-relaxed text-muted-foreground">
              Selamat datang di Dinas Arsip dan Perpustakaan Daerah Kabupaten
              Banyumas. Silakan lengkapi formulir di bawah ini untuk mencatat
              kunjungan Anda.
            </p>

            <div style={{ marginTop: 40 }}>
              <Card
                className="gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-sm"
                style={{ opacity: cardIn }}
              >
                <div className="flex items-start gap-3 border-b border-border px-10 py-7">
                  <BookOpen className="mt-1 size-6 text-primary" />
                  <div>
                    <h2 className="text-2xl font-bold text-card-foreground">
                      Formulir Kunjungan
                    </h2>
                    <p className="mt-1 text-base text-muted-foreground">
                      Mohon lengkapi semua pertanyaan bertanda bintang{" "}
                      <span className="text-destructive">(*)</span> dengan
                      benar.
                    </p>
                  </div>
                </div>

                <div className="px-10 py-8">
                  <FieldRow number={1} label="Nama" hint="Isi Nama" height={110}>
                    <div className="flex h-full items-center">
                      <Input
                        readOnly
                        value={name}
                        placeholder="Masukkan nama..."
                        className="h-12 text-base"
                      />
                    </div>
                  </FieldRow>

                  <FieldRow
                    number={2}
                    label="Jenis Kelamin"
                    hint="Isi Jenis Kelamin"
                    height={110}
                  >
                    <div className="flex h-full items-center">
                      <RadioGroup
                        value={gender}
                        onValueChange={() => undefined}
                        className="grid w-full grid-cols-2 gap-4"
                      >
                        <label className="cursor-default">
                          <div
                            className={cn(
                              "flex h-12 items-center gap-3 rounded-lg border px-4 text-base text-foreground",
                              gender === "L"
                                ? "border-primary bg-primary/5"
                                : "border-border bg-card",
                            )}
                          >
                            <RadioGroupItem
                              value="L"
                              className={cn(
                                "size-4",
                                gender === "L" && "border-primary bg-primary",
                              )}
                            />
                            Laki-Laki
                          </div>
                        </label>
                        <label className="cursor-default">
                          <div
                            className={cn(
                              "flex h-12 items-center gap-3 rounded-lg border px-4 text-base text-foreground",
                              gender === "P"
                                ? "border-primary bg-primary/5"
                                : "border-border bg-card",
                            )}
                          >
                            <RadioGroupItem
                              value="P"
                              className={cn(
                                "size-4",
                                gender === "P" && "border-primary bg-primary",
                              )}
                            />
                            Perempuan
                          </div>
                        </label>
                      </RadioGroup>
                    </div>
                  </FieldRow>

                  <FieldRow
                    number={3}
                    label="Pendidikan Terakhir"
                    hint="Isi Pendidikan Terakhir"
                    height={190}
                  >
                    <div className="grid grid-cols-3 gap-4">
                      {EDUCATION.map((item) => (
                        <OptionCard
                          key={item}
                          selected={education === item}
                        >
                          {item}
                        </OptionCard>
                      ))}
                    </div>
                  </FieldRow>

                  <FieldRow
                    number={4}
                    label="Pekerjaan"
                    hint="Isi Pekerjaan"
                    height={254}
                  >
                    <div className="grid grid-cols-3 gap-4">
                      {JOBS.map((item) => (
                        <OptionCard key={item} selected={job === item}>
                          {item}
                        </OptionCard>
                      ))}
                    </div>
                  </FieldRow>

                  <FieldRow
                    number={5}
                    label="Alamat"
                    hint="Isi Alamat"
                    height={150}
                  >
                    <Textarea
                      readOnly
                      value={address}
                      placeholder="Masukkan alamat..."
                      className="h-32 resize-none text-base"
                    />
                  </FieldRow>

                  <FieldRow
                    number={6}
                    label="Keperluan Layanan"
                    hint="Isi Keperluan Layanan"
                    height={126}
                  >
                    <div className="grid grid-cols-3 gap-4">
                      {PURPOSES.map((item) => (
                        <OptionCard
                          key={item}
                          selected={purpose === item}
                        >
                          {item}
                        </OptionCard>
                      ))}
                    </div>
                  </FieldRow>

                  <Button
                    className={cn(
                      "mt-7 h-14 w-full gap-2 text-lg font-medium",
                      frame >= CLICK.submit && "translate-y-px",
                    )}
                  >
                    <Send className="size-5" />
                    Kirim Buku Tamu
                  </Button>
                </div>
              </Card>
            </div>

            <div className="mt-8 pb-10 text-center text-sm text-muted-foreground">
              <p>
                © 2026 Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas.
              </p>
              <p className="mt-1">
                Sistem Informasi Buku Tamu Digital Jeta Arsip.
              </p>
            </div>
          </div>

              <Cursor
                x={cursor.x}
                y={cursor.y}
                clickFrames={[
                  CLICK.gender,
                  CLICK.education,
                  CLICK.job,
                  CLICK.purpose,
                  CLICK.submit,
                ]}
                scale={1.2}
              />
            </div>
          </div>

          <SuccessToast
            className="right-6 top-6"
            progress={toastIn}
            title="Buku tamu terkirim"
            description="Terima kasih, data kunjungan Anda telah tersimpan."
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
