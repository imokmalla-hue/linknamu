import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

export function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <nav aria-label="링크 목록">
      <ul className="flex flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
