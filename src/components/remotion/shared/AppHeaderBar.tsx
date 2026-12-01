import { Logo } from "./Brand";

export const AppHeaderBar = () => {
  return (
    <div className="absolute left-0 top-0 z-20 w-full border-b border-border bg-card">
      <div className="mx-auto flex h-24 w-360 items-center gap-4 px-10">
        <Logo size={56} />
        <div>
          <div className="text-2xl font-bold leading-tight text-foreground">
            Jeta Arsip
          </div>
          <div className="text-lg text-muted-foreground">Kabupaten Banyumas</div>
        </div>
      </div>
    </div>
  );
};
