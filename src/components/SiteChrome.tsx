'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

interface SiteChromeProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  mobileShell: React.ReactNode;
  children: React.ReactNode;
}

export default function SiteChrome({
  header,
  footer,
  mobileShell,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isFullscreenDemo = pathname?.startsWith('/salong/demo') ?? false;

  if (isFullscreenDemo) {
    return (
      <main id="hovedinnhold" className="flex-1 w-full">
        {children}
      </main>
    );
  }

  return (
    <>
      {header}

      <main
        id="hovedinnhold"
        className="flex-1 max-w-7xl 2xl:max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 pb-24 lg:pb-10"
      >
        {children}
      </main>

      {footer}
      {mobileShell}
    </>
  );
}
