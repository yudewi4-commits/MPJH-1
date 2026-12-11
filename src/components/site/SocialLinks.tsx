import { Button } from "@/components/ui/button";
import { company } from "@/lib/site-data";
import { MaxLogo } from "./MaxLogo";

export function SocialLinks() {
  return <div className="flex items-center gap-3">
    <Button asChild variant="ghost" size="icon" className="size-12 rounded-2xl bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20 hover:text-ink-foreground">
      <a href={company.vk} target="_blank" rel="noreferrer" aria-label="ВКонтакте" title="ВКонтакте">
        <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true" fill="currentColor"><path d="M12.8 18.5C5.7 18.5 1.7 13.6 1.5 5.5H5c.2 5.9 2.8 8.4 4.8 8.9V5.5h3.3v5.1c2-.2 4.1-2.6 4.8-5.1h3.3c-.6 3.1-2.9 5.5-4.5 6.5 1.6.8 4.3 2.9 5.3 6.5h-3.6c-.8-2.4-2.7-4.3-5.3-4.6v4.6z" /></svg>
      </a>
    </Button>
    <Button asChild variant="ghost" size="icon" className="size-12 rounded-2xl bg-ink-foreground/10 hover:bg-ink-foreground/20">
      <a href={company.maxChannel} target="_blank" rel="noreferrer" aria-label="MAX" title="MAX"><MaxLogo className="size-8" /></a>
    </Button>
  </div>;
}