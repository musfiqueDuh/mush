type YouTubeEmbedProps = {
  id: string;
  title?: string;
};

export function YouTubeEmbed({
  id,
  title = "Embedded YouTube video",
}: YouTubeEmbedProps) {
  return (
    <div className="my-8 overflow-hidden border border-border bg-black/20">
      <div className="aspect-video">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
