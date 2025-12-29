import { useEffect, useState } from "react"

 function Requests() {
  const [requests, setRequests] = useState([]);

  const getRequests=async()=>{
      const response = await fetch("http://localhost:3004/requests");
      const data= await response.json();
      setRequests(data);
      console.log(data);
  }
  useEffect(()=>{
    getRequests()
  },[])

  return (
    <table className="w-full">
       <thead>
          <tr className=" border-b border-gray-600">
            <td>Prenom Enfant</td>
            <td>Nom Enfant</td>
            <td>Prenom Parent</td>
            <td>Nom Parent</td>
            <td>STATTUT</td>
            <td>ACTION</td>
          </tr>
      </thead>
      <tbody>
        {requests.map((request)=>(
          <tr className=" border-b border-gray-600">
            <td>{request.child.firstName}</td>
            <td>{request.child.lastName}</td>
            <td>{request.parent.firstName}</td>
            <td>{request.parent.lastName}</td>
            <td>STATTUT</td>
            <td>ACTION</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
export default Requests