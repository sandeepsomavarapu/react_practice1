import React, { useEffect, useState } from 'react'
import axios from 'axios';

export default function ListUsers() {
    const [users,setUsers]=useState([])
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response=>{console.log(response)
            setUsers(response.data);
        })
        .catch(error=>{
            console.log(error)
        })
    },[])

  return (
    <div>
      <h2>Users List</h2>
      <table className="table table-dark">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user=>(
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address.city}</td>
                </tr>
                ))}
            </tbody>

      </table>
    </div>
  )
}
