import { Sidebar } from './components/Sidebar';
import { WeatherDetails } from './components/WeatherDetails';
import { SettingsProvider } from './context/SettingsContext';
import { WeatherProvider } from './context/WeatherContext';

function AppContent() {
  return (
    <div className="flex gap-6 p-6 min-h-screen max-w-[1400px] mx-auto flex-col md:flex-row">
      <Sidebar />
      <WeatherDetails />
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <WeatherProvider>
        <AppContent />
      </WeatherProvider>
    </SettingsProvider>
  );
}

export default App;
