import { useTheme } from "../context/ThemeContext";

const ThemeBox = () => {
  const { theme } = useTheme();

  return (
    <div
      style={{
        backgroundColor: theme ? "#333" : "#eee",
        color: theme ? "#fff" : "#000",
        paddin: "1rem",
        marginTop: "1rem",
        borderRadius: 8,
      }}
    >
      ThemeBox
    </div>
  );
};

export default ThemeBox;
