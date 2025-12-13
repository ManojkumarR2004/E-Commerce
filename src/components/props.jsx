import { use, useState } from "react"


export default function Manage({year,month}){
    const name= "mahi"
    const[state,setState]=useState(0)
    function clickHand(){
        setState(prev => prev + 1)
    }
   
    return <>
    <h1 className="bg-color">State Example</h1>
    <p style={{backgroundColor:"grey",border:"1px solid white"}}>Counter {state}</p>
    <button onClick= {clickHand} className="bg-color">Increment</button>
    </>
    }
    
// export default function EventHandle() {
//     const[message,setMessage]=useState("")
//     const handlechange= (event)=>{
        
// setMessage(event.target.value)
//     }
//     return<>
//     <h1>Hi Mahi</h1>
//     <input type="text" onChange={handlechange} placeholder="Enter Message"/>
//     <p>{message}</p>
//     </>
// }

// export default function SubmitForm() {
//   const handleSubmit = (event) => {
//     event.preventDefault();

//     console.log(event.target.name.value);
//     console.log(event.target.age.value);
//   };

//   return (
//     <>
//       <h1>Form</h1>
//       <form onSubmit={handleSubmit}>
//         <input type="text" name="name" placeholder="Enter your name" />
//         <input type="text" name="age" placeholder="Enter your age" />
//         <button type="submit">Submit</button>
//       </form>
//       {/* <nav>
//         <li>
//             <ui></ui>
//         </li>
//       </nav> */}
//     </>
//   );
// }

