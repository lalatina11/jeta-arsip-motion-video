import { Logo } from "./Brand";

type AppHeaderBarProps = {
  contentLeft?: number;
};

const HeaderContent = () => {
  return (
    <>
      <Logo size={56} />
      <div>
        <div className="text-2xl font-bold leading-tight text-foreground">
          Jeta Arsip
        </div>
        <div className="text-lg text-muted-foreground">Kabupaten Banyumas</div>
      </div>
    </>
  );
};

export const AppHeaderBar = ({ contentLeft }: AppHeaderBarProps) => {
  return (
    <div className="absolute left-0 top-0 z-20 w-full border-b border-border bg-card">
      {contentLeft === undefined ? (
        <div className="mx-auto flex h-24 w-360 items-center gap-4 px-10">
          <HeaderContent />
        </div>
      ) : (
        <div
          className="flex h-24 items-center gap-4"
          style={{ paddingLeft: contentLeft }}
        >
          <HeaderContent />
        </div>
      )}
    </div>
  );
};
