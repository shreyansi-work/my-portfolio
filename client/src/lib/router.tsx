import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

type NavigateOptions = { replace?: boolean };
type RouterValue = { path: string; navigate: (to: string, options?: NavigateOptions) => void };

const RouterContext = createContext<RouterValue | null>(null);

function scrollToTarget(hash: string, behavior: ScrollBehavior) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  let attempts = 0;
  const find = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior, block: 'start' });
      return;
    }
    if (attempts < 40) {
      attempts += 1;
      requestAnimationFrame(find);
    }
  };
  requestAnimationFrame(find);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      requestAnimationFrame(() => scrollToTarget(window.location.hash, 'instant'));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    // Route changes start at the top unless a hash target is present.
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);

  const navigate = useCallback((to: string, options: NavigateOptions = {}) => {
    const url = new URL(to, window.location.origin);
    if (url.origin !== window.location.origin) {
      window.location.assign(url.href);
      return;
    }
    const target = `${url.pathname}${url.search}${url.hash}`;
    if (url.pathname === window.location.pathname) {
      // Same page: smooth-scroll to the section, or to the top when no hash is given.
      window.history.pushState(null, '', target);
      if (url.hash) scrollToTarget(url.hash, 'smooth');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Cross-page navigation must jump instantly; CSS scroll-behavior:smooth would otherwise carry over.
    if (options.replace) window.history.replaceState(null, '', target);
    else window.history.pushState(null, '', target);
    setPath(url.pathname);
    requestAnimationFrame(() => scrollToTarget(url.hash, 'instant'));
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const value = useContext(RouterContext);
  if (!value) throw new Error('useRouter must be used inside RouterProvider');
  return value;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  replace?: boolean;
};

export function Link({ to, replace, onClick, target, download, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target && target !== '_self') return;
    if (download) return;
    const url = new URL(to, window.location.origin);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} target={target} download={download} {...rest}>
      {children}
    </a>
  );
}
