import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header } from "@/components/index";
import { ThemeProvider } from "@/app/AppContext";

export const metadata: Metadata = {
  title: "Silky View · 主题切换实验室",
  description: "试用 View Transition API 的明暗主题过渡，调整时长，复制独立 HTML 示例。",
};

// Apply the saved palette before first paint. React takes over after hydration.
const initialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem("theme"); } catch {}
  const dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
