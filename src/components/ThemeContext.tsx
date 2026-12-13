"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type ThemeMode = "dark" | "light" | "system";
export type ColorStyle = "minimal" | "colorful";

interface ThemeContextType {
  theme: ThemeMode;
  resolvedTheme: "dark" | "light";
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  colorStyle: ColorStyle;
  setColorStyle: (style: ColorStyle) => void;
  toggleColorStyle: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [resolvedTheme, setResolvedTheme] = useState<"dark" | "light">("light");
  const [colorStyle, setColorStyleState] = useState<ColorStyle>("minimal");
  const [mounted, setMounted] = useState(false);

  const applyTheme = (targetTheme: ThemeMode) => {
    let effective: "dark" | "light" = "light";
    if (targetTheme === "system") {
      effective = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } else {
      effective = targetTheme;
    }

    setResolvedTheme(effective);
    const root = document.documentElement;

    if (effective === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
    }
  };

  const applyColorStyle = (targetStyle: ColorStyle) => {
    document.documentElement.setAttribute("data-style", targetStyle);
  };

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("app_theme") as ThemeMode | null;
    const savedStyle = localStorage.getItem(
      "app_color_style"
    ) as ColorStyle | null;

    const initialTheme: ThemeMode = savedTheme || "light";
    const initialStyle: ColorStyle =
      savedStyle === "colorful" ? "colorful" : "minimal";

    setThemeState(initialTheme);
    setColorStyleState(initialStyle);
    applyTheme(initialTheme);
    applyColorStyle(initialStyle);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (localStorage.getItem("app_theme") === "system") {
        applyTheme("system");
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    localStorage.setItem("app_theme", newTheme);
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const nextTheme: ThemeMode = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  const setColorStyle = (newStyle: ColorStyle) => {
    setColorStyleState(newStyle);
    localStorage.setItem("app_color_style", newStyle);
    applyColorStyle(newStyle);
  };

  const toggleColorStyle = () => {
    setColorStyle(colorStyle === "minimal" ? "colorful" : "minimal");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: mounted ? theme : "light",
        resolvedTheme: mounted ? resolvedTheme : "light",
        setTheme,
        toggleTheme,
        colorStyle: mounted ? colorStyle : "minimal",
        setColorStyle,
        toggleColorStyle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
