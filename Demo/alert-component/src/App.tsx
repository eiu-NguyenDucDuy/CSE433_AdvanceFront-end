// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import { Alert } from "./Alert";
import { PersonScore } from "./PersonScore";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <div className="App">
        <PersonScore />
      </div>
    </>

    // <Alert type="warning" heading="Warning" closable onClose={() => {console.log("Clicked");}};>
    //   Test
    // </Alert>
    // <div>
    //   <a href="https://vitejs.dev" target="_blank">
    //     <img src={viteLogo} className="logo" alt="Vite logo" />
    //   </a>
    //   <a href="https://react.dev" target="_blank">
    //     <img src={reactLogo} className="logo react" alt="React logo" />
    //   </a>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //   </div>
    // </div>
  );
}

export default App;
