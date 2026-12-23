import { useState } from 'react';
import { useLinkHistory } from './hooks/useLinkHistory';
import { HistorySidebar } from './components/sidebar/HistorySidebar';
import { ShortenerWorkspace } from './components/shortener/ShortenerWorkspace';
import { type ShortLink } from './types/link';

export default function App() {
  const { links, shortenUrl, deleteLink } = useLinkHistory();
  const [activeLink, setActiveLink] = useState<ShortLink | null>(null);

  const handleShorten = async (url: string) => {
    const created = await shortenUrl(url);
    setActiveLink(created);
  };

  const handleDelete = (id: string) => {
    deleteLink(id);
    if (activeLink?.id === id) {
      setActiveLink(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#191918]">
      <HistorySidebar
        links={links}
        activeId={activeLink?.id}
        onSelect={setActiveLink}
        onDelete={handleDelete}
      />
      <ShortenerWorkspace
        activeLink={activeLink}
        onShorten={handleShorten}
      />
    </div>
  );
}
