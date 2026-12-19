"use client";

import { useEffect, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

const labels: Record<CopyStatus, string> = {
  idle: "복사",
  copied: "복사됨",
  failed: "실패",
};

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // 클립보드가 차단되었거나 https가 아닌 주소로 접속한 경우입니다.
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      title={email}
      className="glass min-h-16 w-20 shrink-0 rounded-3xl text-sm font-semibold"
    >
      <span className="sr-only">이메일 주소 </span>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
