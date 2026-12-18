import React, { Component } from 'react'
export default class EmployeeInfo extends Component {
    constructor(props) {
        super(props)
        this.state = {
            employee: { id: 101, name: 'suresh', department: 'IT', salary: 80000 }
        }
    }
    render() {
        const{employee}=this.state;
        return (
            <div>
                <h2>Employee Info:</h2>
                <p>{employee.id}</p>
                <p>{employee.name}</p>
                <p>{employee.department}</p>
                <p>{employee.salary}</p>
            </div>
        )
    }
}
