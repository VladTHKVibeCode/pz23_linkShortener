import { useState, useEffect } from 'react';
import { type ShortLink } from '../types/link';

const STORAGE_KEY = 'anthropic_shortener_history';

export function useLinkHistory() {
  const [links, setLinks] = useState<ShortLink[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links]);

  const shortenUrl = async (rawUrl: string): Promise<ShortLink> => {
    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    
    // Имитация API-запроса (здесь легко подменить на fetch к вашему бэкенду)
    await new Promise((res) => setTimeout(res, 350));
    
    const slug = Math.random().toString(36).substring(2, 7);
    const newLink: ShortLink = {
      id: crypto.randomUUID(),
      originalUrl: normalizedUrl,
      shortUrl: `https://shrt.ai{slug}`,
      slug,
      createdAt: Date.now(),
    };

    setLinks((prev) => [newLink, ...prev]);
    return newLink;
  };

  const deleteLink = (id: string) => {
    setLinks((prev) => prev.filter((item) => item.id !== id));
  };

  return { links, shortenUrl, deleteLink };
}
