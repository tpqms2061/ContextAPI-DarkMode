import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      태마 전환 (현재: {theme ? "다크" : "라이트"}모드)
    </button>
  );
};

export default ThemeToggle;
