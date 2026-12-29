import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="relative min-h-screen font-body">
      <ParticleBackground />
      <Navbar />
      <Dashboard />
    </div>
  );
}
