import { ThemeProvider } from "./context/ThemeContext";
import ThemeBox from "./components/ThemedBox";
import ThemeToggle from "./components/ThemeToggle";

const App = () => {
  return (
    <ThemeProvider>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "1.5rem",
          width: 360, //px는 생략가능
          margin: "2rem auto",
          borderRadius: 8,
        }}
      >
        <h2>🌗 Context API: 다크 모드 예제</h2>
        <ThemeToggle />
        <ThemeBox />
      </div>
      ;
    </ThemeProvider>
  );
};

export default App;
