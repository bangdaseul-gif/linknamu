import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/config/profile";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center px-7 py-24 sm:px-10">
      <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <Profile {...profile} />
        <ul className="mt-12 space-y-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
