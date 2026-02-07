'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { clearToken, getValidToken } from '../lib/auth';

const AppHeader = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(!!getValidToken());
  }, [pathname]);

  if (pathname === '/' || !hasToken) {
    return null;
  }

  const handleLogout = () => {
    clearToken();
    setHasToken(false);
    router.replace('/');
  };

  return (
    <header className="app-header">
      <div className="app-headerInner">
        <div className="app-brand">
          <span className="app-brandTitle">Guardian Onboarding</span>
          <span className="app-brandSubtitle">Banco Digital</span>
        </div>

        <nav className="app-nav">
          <Link
            href="/products"
            className={`app-link${pathname === '/products' ? ' app-linkActive' : ''}`}
          >
            Productos
          </Link>
          <Link
            href="/onboarding"
            className={`app-link${pathname === '/onboarding' ? ' app-linkActive' : ''}`}
          >
            Onboarding
          </Link>
        </nav>

        <button type="button" className="app-logout" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </div>
    </header>
  );
};

export default AppHeader;
