import type { LinkItem } from "@/data/profile";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    // Route Handler로 가는 링크이므로 next/link 대신 <a>를 사용합니다.
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener nofollow"
      className="flex min-h-18 flex-col justify-center rounded-2xl border border-border bg-card px-5 py-3 text-center transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="font-semibold">{link.title}</span>
      {link.description && (
        <span className="mt-0.5 text-sm text-muted">{link.description}</span>
      )}
    </a>
  );
}
