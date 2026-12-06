import { useEffect } from 'react';

export default function PageHead({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | ENGINEERING RESTAURANT`
      : 'ENGINEERING RESTAURANT | Fine Multi-Cuisine Dining in Cooch Behar';

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
