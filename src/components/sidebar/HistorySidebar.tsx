import { Link2, Copy, Check, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { type ShortLink } from '../../types/link';

interface HistorySidebarProps {
  links: ShortLink[];
  activeId?: string;
  onSelect: (link: ShortLink) => void;
  onDelete: (id: string) => void;
}

export function HistorySidebar({ links, activeId, onSelect, onDelete }: HistorySidebarProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, link: ShortLink) => {
    e.stopPropagation();
    navigator.clipboard.writeText(link.shortUrl);
    setCopiedId(link.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <aside className="w-72 bg-[#F3F1EC] border-r border-[#E6E4DD] flex flex-col h-screen shrink-0">
      <div className="p-5 border-b border-[#E6E4DD] flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md bg-[#D97757] flex items-center justify-center text-white">
          <Link2 size={14} />
        </div>
        <span className="font-serif-editorial text-lg font-medium tracking-tight text-[#191918]">
          История ссылок
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {links.length === 0 ? (
          <p className="text-xs text-[#87857E] text-center mt-10 px-4 leading-relaxed">
            Здесь появятся ваши сокращённые ссылки
          </p>
        ) : (
          links.map((link) => {
            const isSelected = link.id === activeId;
            return (
              <div
                key={link.id}
                onClick={() => onSelect(link)}
                className={`group p-3 rounded-xl cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#EAE7DF] text-[#191918]'
                    : 'hover:bg-[#EAE7DF]/60 text-[#3D3C38]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-[#191918] truncate">
                    {link.shortUrl.replace('https://', '')}
                  </div>
                  <div className="text-xs text-[#73716A] truncate mt-0.5">
                    {link.originalUrl}
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => handleCopy(e, link)}
                    title="Копировать"
                    className="p-1.5 rounded-lg hover:bg-[#DFDCD2] text-[#5C5A54]"
                  >
                    {copiedId === link.id ? <Check size={14} className="text-emerald-700" /> : <Copy size={14} />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(link.id);
                    }}
                    title="Удалить"
                    className="p-1.5 rounded-lg hover:bg-[#DFDCD2] text-[#5C5A54] hover:text-red-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
