// Application entry point orchestrating layout constraints and rendering the Leave Widget.
import LeaveWidget from "./LeaveWidget";

function App() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8 md:p-12 font-sans text-gray-900">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-8 border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-bold tracking-tight">Employee Dashboard</h1>
        </header>
        <main>
          <LeaveWidget />
        </main>
      </div>
    </div>
  );
}

export default App;
