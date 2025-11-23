// src/App.jsx
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";

export default function App() {
  return (
    <div className="font-Poppins w-full flex flex-col items-center justify-center">
      <div className="flex flex-col gap-7 w-full">
        <GuestForm />
        <GuestList />
      </div>
    </div>
  );
}
