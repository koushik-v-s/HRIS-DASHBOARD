import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Moon, Sun } from "lucide-react";
import LeaveWidget from "./LeaveWidget";

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8 font-sans text-gray-900 transition-colors duration-300 md:p-12 dark:bg-gray-900 dark:text-gray-100">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4 dark:border-gray-800">
          <h1 className="text-2xl font-bold tracking-tight">Employee Dashboard</h1>
          <button
            onClick={() => setIsDark(!isDark)}
            className="rounded-full bg-gray-200 p-2 text-gray-700 transition-colors hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        <main>
          <LeaveWidget />
        </main>
      </div>

      <Toaster 
        position="bottom-right" 
        toastOptions={{
          className: "dark:bg-gray-800 dark:text-white dark:border dark:border-gray-700",
          style: {
            borderRadius: "10px",
            background: isDark ? "#1f2937" : "#fff",
            color: isDark ? "#fff" : "#374151"
          }
        }} 
      />
    </div>
  );
}

export default App;
