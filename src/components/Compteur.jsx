import { useState } from "react";

export default function Compteur(props) {
  const {initial}=props;
  const [value,setValue]=useState(initial);

  const increment=()=>{
    console.log("increment");
    setValue(value + 1);
  }

   const decrement=()=>{
     console.log("decrement");
     setValue(value - 1);
  }
  return (
    <div>
        <p>Valeur:{value}</p>
        <button type="button" onClick={increment}>+</button>
        <button type="button" onClick={()=>decrement()}>-</button>
    </div>
  )
}
