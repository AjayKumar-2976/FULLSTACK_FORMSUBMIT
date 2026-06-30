//USE STATE => store data inside component


//USE EFFECT => run something after component renders
//-- API CALLS, TIMERS, EVENT LISTeNERS

// func runs when ever state or props chnages


import { useState, useEffect } from "react";
//hooks are special function





function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users").
      then((res) => res.json()).
      then((data) =>
        setUsers(data))


  }, [])
  //[] depen array runs only once


  // return (
  //     <>
  //       <h2>USERS LIST</h2>

  //       {users.map((user) => (
  //         <>
  //           <div key={user.id}>
  //             <h3>{user.name}</h3>
  //             <p>{user.email}</p>
  //           </div>
  //         </>
  //       ))}
  //     </>
  //   )

  return (
    <>
      <h2>USERS LIST</h2>
      {users.map((user) => {

        return (
       
            <div key={user.id}
            className="border bg-gray-600 rounded p-2 mb-2">
              <h3 className="text-white">{user.name}</h3>
              <p  className="text-white">{user.email}</p>
              <p  className="text-white">{user.address.city}</p>
              <p  className="text-white">{user.address.street}</p>

            </div>
         
        )
      })}
    </>
  )

}

export default App;