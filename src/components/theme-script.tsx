"use client";

import { useLayoutEffect, useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

/**
 * Restores a saved theme before the first paint; light is the default.
 * Inserted into the HTML by the server, because React warns about script tags
 * that it renders in the browser.
 */
export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
  });

  // Covers React rebuilding <html> in the browser, where the script does not run.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark";
    } catch {
      // Storage can be blocked; the default theme stays.
    }
  }, []);

  return null;
}
