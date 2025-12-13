import { useState } from "react";

export default function Counter(){
    const[State,setState]=useState(0);
    function Handleclick(){
        setState(State+1);
    }

 return <>
 <h1>State Example</h1>
<p>Counter {State}</p>
<button onClick={Handleclick}>Increment</button>
</>
};