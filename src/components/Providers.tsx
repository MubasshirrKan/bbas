"use client";

import { useEffect, useState } from "react";
import '@/i18n/config';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
