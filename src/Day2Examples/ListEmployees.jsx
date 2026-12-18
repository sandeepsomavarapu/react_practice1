import React, { Component } from 'react'

export default class ListEmployees extends Component {
    constructor(props) {
        super(props)
        this.state = {
            employees: [
                { id: 101, name: 'suresh', department: 'IT', salary: 80000 },
                { id: 102, name: 'ramesh', department: 'Admin', salary: 89000 },
                { id: 103, name: 'naresh', department: 'HR', salary: 78000 },
                { id: 104, name: 'rajesh', department: 'Admin', salary: 57000 },
                { id: 105, name: 'kumar', department: 'IT', salary: 78900 },
                { id: 106, name: 'sandeep', department: 'HR', salary: 18000 }
            ]
        }
    }
    handleDelete=(id)=>{
        this.setState((prevState)=>({
            employees:prevState.employees.filter((employee)=>employee.id!==id)
        })
        )
    }
    render() {
        return (
            <div align="center">
                <h2>Employee Info</h2>
                <table className="table table-hover table-dark">
                    <thead>
                        <tr>
                            <th>EmpId</th>
                            <th>EmpName</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    {
                        this.state.employees.map(emp =>

                            <tbody key={emp.id}>
                                <tr>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button className='btn btn-danger' onClick={()=>this.handleDelete(emp.id)}><i class="fa-solid fa-trash"></i></button>
                                        <button className='btn btn-primary'><i class="fa-solid fa-pen-to-square"></i></button>
                                    </td>
                                </tr>
                            </tbody>
                        )}
                </table>
            </div>
        )
    }
}
