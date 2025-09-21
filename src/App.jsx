import { useState } from "react";
import "./App.css";
import Assignment from "./Assignment/Assignment";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Assignment />
      </div>
    </>
  );
}

export default App;
