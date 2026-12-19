import type { LinkItem } from "@/config/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-green-800 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-green-400 dark:hover:bg-stone-800 dark:focus-visible:outline-green-400"
    >
      {link.title}
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
