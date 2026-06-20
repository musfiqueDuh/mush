import type { ReactNode } from "react";
import type { DocEntry, DocSegment } from "@/lib/docs";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { DocsToc } from "@/components/docs/docs-toc";

type DocsPageShellProps = {
  docs: DocEntry[];
  currentSlug?: string;
  segments?: DocSegment[];
  children: ReactNode;
};

export function DocsPageShell({
  docs,
  currentSlug,
  segments = [],
  children,
}: DocsPageShellProps) {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 py-6 md:px-8 lg:px-10 xl:px-16">
      <div className="grid gap-6 xl:grid-cols-[18rem_minmax(0,1fr)_16rem]">
        <div className="xl:sticky xl:top-6 xl:self-start">
          <DocsSidebar docs={docs} currentSlug={currentSlug} />
        </div>
        <div>{children}</div>
        <div className="xl:sticky xl:top-6 xl:self-start">
          <DocsToc segments={segments} />
        </div>
      </div>
    </div>
  );
}
