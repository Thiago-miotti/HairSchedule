import Logo from "../src/assets/Logo(1).svg";
import AppointmentForm from "./components/appointment-form";
import Schedule from "./components/schedule";

function App() {
  return (
    <div className="w-full h-screen flex gap-3 bg-base-gray-800 overflow-clip p-3">
      {/* Logo */}
      <div className="bg-base-gray-600 flex justify-center items-center w-35 h-12 absolute inset-0 rounded-br-lg">
        <img src={Logo} alt="Hair Day Logo" />
      </div>
      {/* Form */}
      <AppointmentForm />
      {/* Schedule */}
      <Schedule />
    </div>
  );
}

export default App;
