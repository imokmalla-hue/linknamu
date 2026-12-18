import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  const { name, bio, image, links } = profile;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-10 px-5 py-10">
      <ProfileHeader name={name} bio={bio} image={image} />
      <LinkList links={links} />
    </main>
  );
}
