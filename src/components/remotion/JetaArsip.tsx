import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SCENES } from "./timeline";
import { ClosingScene } from "./scenes/ClosingScene";
import { GuestBookScene } from "./scenes/GuestBookScene";
import { HookScene } from "./scenes/HookScene";
import { IntroScene } from "./scenes/IntroScene";
import { SurveyScene } from "./scenes/SurveyScene";

export const JetaArsip = () => {
  return (
    <AbsoluteFill className="remotion-video bg-background font-sans text-foreground">
      <Sequence
        from={SCENES.hook.from}
        durationInFrames={SCENES.hook.duration}
      >
        <HookScene />
        <Audio src={staticFile("audio/vo-1.mp3")} />
      </Sequence>

      <Sequence
        from={SCENES.intro.from}
        durationInFrames={SCENES.intro.duration}
      >
        <IntroScene />
        <Audio src={staticFile("audio/vo-2.mp3")} />
      </Sequence>

      <Sequence
        from={SCENES.guestBook.from}
        durationInFrames={SCENES.guestBook.duration}
      >
        <GuestBookScene />
        <Audio src={staticFile("audio/vo-3.mp3")} />
      </Sequence>

      <Sequence
        from={SCENES.survey.from}
        durationInFrames={SCENES.survey.duration}
      >
        <SurveyScene />
        <Audio src={staticFile("audio/vo-4.mp3")} />
      </Sequence>

      <Sequence
        from={SCENES.closing.from}
        durationInFrames={SCENES.closing.duration}
      >
        <ClosingScene />
        <Audio src={staticFile("audio/vo-5.mp3")} />
      </Sequence>

      <Audio src={staticFile("audio/bgm.mp3")} volume={0.09} />
    </AbsoluteFill>
  );
};
