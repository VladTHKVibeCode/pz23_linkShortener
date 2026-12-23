import { useState } from 'react';
import { ArrowRight, Copy, Check, Sparkles } from 'lucide-react';
import { type ShortLink } from '../../types/link';

interface ShortenerWorkspaceProps {
  activeLink: ShortLink | null;
  onShorten: (url: string) => Promise<void>;
}

export function ShortenerWorkspace({ activeLink, onShorten }: ShortenerWorkspaceProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!input.trim()) return;

    try {
      // Простая проверка формата домена
      new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    } catch {
      setError('Пожалуйста, введите корректный URL');
      return;
    }

    setLoading(true);
    try {
      await onShorten(input.trim());
      setInput('');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!activeLink) return;
    navigator.clipboard.writeText(activeLink.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* Заголовок в стиле Anthropic */}
        <div className="text-center mb-8">
          <h1 className="font-serif-editorial text-4xl font-normal text-[#191918] tracking-tight">
            Сократите ссылку красиво
          </h1>
          <p className="text-[#6B6963] text-sm mt-2">
            Вставьте длинный адрес ниже, чтобы получить аккуратную короткую ссылку
          </p>
        </div>

        {/* Форма ввода */}
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-center bg-white border border-[#DEDCD5] rounded-2xl p-2 shadow-[0_2px_12px_rgba(0,0,0,0.03)] focus-within:border-[#D97757] transition-colors">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://example.com..."
              className="flex-1 bg-transparent px-4 py-2.5 text-[#191918] placeholder-[#9E9C95] focus:outline-none text-base"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#D97757] hover:bg-[#C66647] disabled:opacity-40 text-white font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{loading ? 'Создаём...' : 'Сократить'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
          {error && <p className="text-xs text-red-600 mt-2 ml-2">{error}</p>}
        </form>

        {/* Карточка результата с копированием */}
        {activeLink && (
          <div className="mt-6 bg-white border border-[#E6E4DD] rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] animate-fade-in">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[#87857E] mb-1">
                  <Sparkles size={12} className="text-[#D97757]" />
                  <span>Готовая короткая ссылка</span>
                </div>
                <a
                  href={activeLink.originalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg font-medium text-[#191918] hover:text-[#D97757] transition-colors block truncate"
                >
                  {activeLink.shortUrl}
                </a>
                <p className="text-xs text-[#87857E] truncate mt-1">
                  Оригинал: {activeLink.originalUrl}
                </p>
              </div>

              <button
                onClick={handleCopy}
                className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DEDCD5] bg-[#FAF9F6] hover:bg-[#F1EFEA] text-sm font-medium text-[#191918] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-emerald-700" />
                    <span>Скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} className="text-[#6B6963]" />
                    <span>Копировать</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
