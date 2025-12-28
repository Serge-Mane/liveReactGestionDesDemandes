//const {label,type,action}=props;
export default function Button({label,type,action}) {
  return (
    <button className={`border rounded-lg py-5 px-10 
        ${type==="INCREMENT" 
            ? "border-solid border-2 border-green-100 bg-green-100"
            :"border-solid border-2 border-red-100 bg-red-100"}`} 
            type="button" onClick={action}>{label}</button>
  )
}
