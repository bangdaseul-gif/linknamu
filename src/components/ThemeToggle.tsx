"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소가 차단된 브라우저에서도 전환 자체는 동작합니다.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="화면 밝기 모드 전환"
      className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-stone-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700 dark:hover:bg-stone-800 dark:focus-visible:outline-green-400"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className="dark:hidden" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
