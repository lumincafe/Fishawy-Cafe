import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../../shared/theme/themeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-10 h-10 shrink-0 rounded-full border border-[#C9A15B] bg-[#2A1810] text-[#C9A15B] flex items-center justify-center text-xl cursor-pointer transition-all duration-300 hover:bg-[#C9A15B] hover:text-black"
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  );
}