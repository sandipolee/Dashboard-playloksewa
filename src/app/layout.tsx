import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

export const metadata: Metadata = {
  title: "Play Loksewa — Loksewa PSC Preparation & Admin Suite",
  description:
    "Editorial exam preparation platform and admin studio for Loksewa PSC Level 4 & Level 5",
};

const themeInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem("app_theme");
    var savedStyle = localStorage.getItem("app_color_style");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = savedTheme === "dark" || (savedTheme === "system" && prefersDark);
    var style = savedStyle === "colorful" ? "colorful" : "minimal";
    var root = document.documentElement;
    root.setAttribute("data-style", style);
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="light"
      data-style="minimal"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Mukta:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
