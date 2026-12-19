import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/config/profile";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-[2rem] border-2 border-stone-800 px-6 pb-10 pt-20 dark:border-stone-500 sm:px-10">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <Profile {...profile} />
        <ul className="mt-12 space-y-4">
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
