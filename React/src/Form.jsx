// import React from "react";

// function Form() {
//   return (

//     <div className="flex justify-center items-center h-screen">

//       <div className="flex flex-col gap-4 w-80">

//         <h2 className="text-3xl font-bold text-center">
//           LOGIN FORM
//         </h2>

//         <input
//           type="text"
//           placeholder="Email"
//           className="border p-3"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="border p-3"
//         />

//         <button className="bg-black text-white p-3">
//           Submit
//         </button>

//       </div>

//     </div>

//   );
// }

// export default Form;



import React, { useEffect, useState } from "react";

function Form() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);

  // GET ALL USERS
  const getUsers = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/users"
      );

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  // SUBMIT FORM
  const handleSubmit = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/users",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      alert("Form Submitted Successfully");

      setEmail("");
      setPassword("");

      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="flex flex-col items-center mt-10">

      <div className="flex flex-col gap-4 w-80">

        <h2 className="text-3xl font-bold text-center">
          LOGIN FORM
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="border p-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="border p-3"
        />

        <button
          onClick={handleSubmit}
          className="bg-black text-white p-3"
        >
          Submit
        </button>

      </div>

      <h2 className="text-2xl font-bold mt-10">
        Users List
      </h2>

      <table className="mt-4 border">

        <thead>
          <tr>
            <th className="border p-2">Email</th>
            <th className="border p-2">Password</th>
          </tr>
        </thead>

        <tbody>

          {users.map((user) => (
            <tr key={user._id}>

              <td className="border p-2">
                {user.email}
              </td>

              <td className="border p-2">
                {user.password}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Form;




























// import React, { useEffect, useState } from "react";

// function Form() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [users, setUsers] = useState([]);
//   const [selectedUser, setSelectedUser] = useState(null);

//   // GET ALL USERS
//   const getUsers = async () => {
//     try {
//       const response = await fetch(
//         "http://localhost:5000/users"
//       );

//       const data = await response.json();

//       setUsers(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // GET USER BY ID
//   const getUserById = async (id) => {
//     try {
//       const response = await fetch(
//         `http://localhost:5000/users/${id}`
//       );

//       const data = await response.json();

//       setSelectedUser(data);

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // CREATE USER
//   const handleSubmit = async () => {
//     try {
//       const response = await fetch(
//         "http://localhost:5000/users",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type": "application/json",
//           },

//           body: JSON.stringify({
//             email,
//             password,
//           }),
//         }
//       );

//       const data = await response.json();

//       console.log(data);

//       alert("User Created Successfully");

//       setEmail("");
//       setPassword("");

//       getUsers();

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   return (
//     <div className="flex flex-col items-center mt-10">

//       <div className="flex flex-col gap-4 w-80">

//         <h2 className="text-3xl font-bold text-center">
//           LOGIN FORM
//         </h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) =>
//             setEmail(e.target.value)
//           }
//           className="border p-3"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) =>
//             setPassword(e.target.value)
//           }
//           className="border p-3"
//         />

//         <button
//           onClick={handleSubmit}
//           className="bg-black text-white p-3"
//         >
//           Submit
//         </button>

//       </div>

//       <h2 className="text-2xl font-bold mt-10">
//         Users List
//       </h2>

//       <table className="mt-4 border">

//         <thead>
//           <tr>
//             <th className="border p-2">Email</th>
//             <th className="border p-2">Password</th>
//             <th className="border p-2">Action</th>
//           </tr>
//         </thead>

//         <tbody>

//           {users.map((user) => (
//             <tr key={user._id}>

//               <td className="border p-2">
//                 {user.email}
//               </td>

//               <td className="border p-2">
//                 {user.password}
//               </td>

//               <td className="border p-2">

//                 <button
//                   onClick={() =>
//                     getUserById(user._id)
//                   }
//                   className="bg-blue-500 text-white px-3 py-1"
//                 >
//                   View
//                 </button>

//               </td>

//             </tr>
//           ))}

//         </tbody>

//       </table>

//       {selectedUser && (

//         <div className="mt-10 border p-5 w-80">

//           <h2 className="text-xl font-bold mb-4">
//             User Details
//           </h2>

//           <p>
//             <strong>ID:</strong>{" "}
//             {selectedUser._id}
//           </p>

//           <p>
//             <strong>Email:</strong>{" "}
//             {selectedUser.email}
//           </p>

//           <p>
//             <strong>Password:</strong>{" "}
//             {selectedUser.password}
//           </p>

//         </div>

//       )}

//     </div>
//   );
// }

// export default Form;