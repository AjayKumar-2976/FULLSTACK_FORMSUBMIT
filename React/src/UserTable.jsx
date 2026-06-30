import React from 'react'
import { useState,useEffect } from 'react'

function UserTable() {
      const [users, setUsers] = useState([])
//puts data inside setUsers
//1. storage place 2. update function
//Take API data and store/update it inside users state
  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users").
      then((res) => res.json()).
      then((data) => setUsers(data))
  }, [])

  return (
    <div>
        <h2 className='text-center'>Users Table</h2>

        <table className='border border-black w-full'>
              
              <thead>
                <tr>
                    <td className='border border-black p-2'>ID</td>
                    <td className='border border-black p-2'>NAME</td>
                    <td className='border border-black p-2'>EMAIL</td>
                    <td className='border border-black p-2'>CITY</td>
                </tr>
              </thead>

              <tbody>
                {users.map((user)=>(
                    <tr key={user.id} className='border border-black'>
                            <td className='border border-black p-2'>{user.id}</td>
                            <td className='border border-black p-2'>{user.name}</td>
                            <td className='border border-black p-2'>{user.email}</td>
                            <td className='border border-black p-2'>{user.address.city}</td>
                        
                    </tr>
                ))}
              </tbody>

        </table>
    </div>
  )
}

export default UserTable