import CopyEmailButton from "@/components/CopyEmailButton";
import type { LinkItem } from "@/config/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onOpen: () => void;
};

export default function LinkCard({ link, count, onOpen }: LinkCardProps) {
  // 메일 링크는 새 창으로 열면 빈 탭이 남을 수 있어 현재 창에서 엽니다.
  const isEmail = link.url.startsWith("mailto:");

  const card = (
    <a
      href={link.url}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      onClick={onOpen}
      onAuxClick={(event) => {
        // 마우스 가운데 버튼으로 새 탭을 여는 경우입니다.
        if (event.button === 1) onOpen();
      }}
      className="glass flex min-h-16 w-full items-center justify-center rounded-3xl px-16 py-4 text-center text-[1.0625rem] font-semibold tracking-tight"
    >
      {link.title}
      {!isEmail && <span className="sr-only"> (새 창에서 열림)</span>}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-medium tabular-nums text-stone-600 dark:text-stone-300">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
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
