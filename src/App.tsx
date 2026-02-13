import { useToggle } from "./hooks/useToggle";

function App() {
  const [dark, toggleState] = useToggle(false);
  return (
    <div onClick={toggleState} className={` ${dark && "bg-black text-white"}`}>
      Hello world
    </div>
  );
}

export default App;
