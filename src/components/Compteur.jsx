import { useState } from "react";
import Button from "./Button";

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
    <div className="text-3xl font-bold my-6">
        <p>Valeur:  {value}</p>
        <p>
          <Button type="INCREMENT" label="+" action={increment}/>
          <Button type="DECREMENT" label="-" action={decrement}/>
        </p>
    </div>
  )
}
