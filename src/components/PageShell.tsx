import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [stage, setStage] = useState<'in' | 'out'>('in');
  const [renderPath, setRenderPath] = useState(pathname);
  const [content, setContent] = useState<ReactNode>(children);

  useEffect(() => {
    if (pathname === renderPath) {
      setContent(children);
      return;
    }
    setStage('out');
    const t = setTimeout(() => {
      setRenderPath(pathname);
      setContent(children);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setStage('in');
    }, 260);
    return () => clearTimeout(t);
  }, [pathname, children, renderPath]);

  return (
    <div
      style={{
        opacity: stage === 'in' ? 1 : 0,
        transform: stage === 'in' ? 'none' : 'translateY(14px)',
        transition:
          'opacity 0.26s ease, transform 0.26s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {content}
    </div>
  );
}
