import { useState } from 'react';

export function Watermark() {
  const [downloading, setDownloading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isStandalone =
    typeof window !== 'undefined' &&
    (Boolean((window as unknown as { __KIDOUMI_STANDALONE__?: boolean }).__KIDOUMI_STANDALONE__) ||
      window.location.protocol === 'file:');

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/kidoumi-store.html', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const html = await res.text();
      if (!html.includes('__KIDOUMI_STANDALONE__')) {
        throw new Error('فایل مستقل معتبر نیست');
      }
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kidoumi-store.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      setErrorMsg('خطا در دانلود فایل');
      window.setTimeout(() => setErrorMsg(null), 3500);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2.5">
      {!isStandalone && (
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="px-4 py-2.5 rounded-2xl bg-[#E85D4A] hover:bg-[#d94e3a] disabled:opacity-70 text-white text-xs font-bold shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-white/25"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          <span>
            {errorMsg
              ? errorMsg
              : downloading
                ? 'در حال آماده‌سازی...'
                : 'دانلود فایل HTML مستقل'}
          </span>
        </button>
      )}

      <div className="select-none px-3.5 py-2.5 rounded-2xl bg-black/85 backdrop-blur-md text-white text-[11px] font-bold shadow-lg border border-white/10 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#E85D4A] animate-pulse" />
        <span>طراح: علی گیم</span>
      </div>
    </div>
  );
}
