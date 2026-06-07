import React from "react";
function App() {
  let firstName = "zain ali";
  const knowMyName = () => {
    alert("My name is " + firstName);
  };
  return (
    <>
      <h1>You want to know my name just click the button!</h1>
      <button onClick={ knowMyName }>Click Me</button>
    </>
  );
}
export default App;