import type { ReactNode } from "react";
import AmbientBackground from "@/components/AmbientBackground";
import { themes, themeVars } from "@/lib/quote-themes";
import type { ThemeId } from "@/types/quote";

/** Applies a theme's CSS variables and renders the ambient canvas behind children. */
export default function ThemeStage({ theme, children }: { theme: ThemeId; children: ReactNode }) {
  return (
    <div
      className="stage"
      style={themeVars(theme)}
      data-theme={theme}
      data-backdrop={themes[theme].backdrop}
      data-grid={themes[theme].grid}
    >
      <AmbientBackground />
      {children}
    </div>
  );
}
