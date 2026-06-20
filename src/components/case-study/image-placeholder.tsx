type ImagePlaceholderProps = {
  code: string;
  title: string;
  note: string;
  ratio?: "square" | "landscape" | "portrait" | "wide";
};

const ratioClasses = {
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/9]",
};

export function ImagePlaceholder({
  code,
  title,
  note,
  ratio = "landscape",
}: ImagePlaceholderProps) {
  return (
    <figure className="border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.18))] p-4 shadow-[0_22px_60px_rgba(0,0,0,0.16)]">
      <div
        className={`relative overflow-hidden border border-dashed border-accent-cyan/35 bg-[linear-gradient(135deg,rgba(168,218,220,0.12),rgba(255,193,204,0.08),transparent_72%)] ${ratioClasses[ratio]}`}
      >
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:20%_20%]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/6 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-start justify-between p-4">
          <span className="border border-border bg-black/30 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-accent-cyan">
            {code}
          </span>
          <div>
            <p className="text-xl font-semibold tracking-[-0.03em] text-foreground">{title}</p>
            <p className="mt-1 max-w-md text-sm leading-6 text-muted">{note}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-muted">
        <figcaption>Guided placeholder for final case-study media</figcaption>
        <span className="text-accent-pink">Ready for real asset swap</span>
      </div>
    </figure>
  );
}
