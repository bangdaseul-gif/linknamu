import CopyEmailButton from "@/components/CopyEmailButton";
import type { LinkItem } from "@/config/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // 메일 링크는 새 창으로 열면 빈 탭이 남을 수 있어 현재 창에서 엽니다.
  const isEmail = link.url.startsWith("mailto:");

  const card = (
    <a
      href={link.url}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      className="glass flex min-h-16 w-full items-center justify-center rounded-3xl px-6 py-4 text-center text-[1.0625rem] font-semibold tracking-tight"
    >
      {link.title}
      {!isEmail && <span className="sr-only"> (새 창에서 열림)</span>}
    </a>
  );

  if (!isEmail) return card;

  return (
    <div className="flex gap-3">
      {card}
      <CopyEmailButton email={link.url.slice("mailto:".length)} />
    </div>
  );
}
