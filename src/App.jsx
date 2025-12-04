import React from "react";
import Child from "./Component/Child";

export default function App() {
  return (
    <div>
      <h1>Props Complete Example</h1>

      {/* Passing props (name and age) to Child component */}
      <Child name="Shankar" age={20}/>
    </div>
  );
}