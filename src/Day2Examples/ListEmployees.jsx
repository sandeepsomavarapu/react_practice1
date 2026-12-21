import { Component } from 'react'

export default class ListEmployees extends Component {
    constructor(props) {
        super(props);
        this.state = {
            employees: [
                { id: 101, name: 'suresh', department: 'IT', salary: 80000 },
                { id: 102, name: 'ramesh', department: 'Admin', salary: 89000 },
                { id: 103, name: 'naresh', department: 'HR', salary: 78000 },
                { id: 104, name: 'rajesh', department: 'Admin', salary: 57000 },
                { id: 105, name: 'kumar', department: 'IT', salary: 78900 },
                { id: 106, name: 'sandeep', department: 'HR', salary: 18000 }
            ],
            name: "",
            department: "",
            salary: "",
            editingId: null,
        };
    }
    handleSubmit = (event) => {
        event.preventDefault();
        const { employees, name, department, salary, editingId } = this.state;
        const trimmedName = name.trim();
        const trimmedDept = department.trim();
        if (!trimmedName || !trimmedDept) return;

        if (editingId === null) {
            const nextId = employees.length > 0
                ? Math.max(...employees.map((emp) => emp.id)) + 1
                : 101;

            const newEmployee = {
                id: nextId,
                name: trimmedName,
                department: trimmedDept,
                salary: Number(salary) || 0,
            };

            this.setState((prevState) => ({
                employees: [...prevState.employees, newEmployee],
                name: "",
                department: "",
                salary: "",
            }));
        }
        else{
            //update employee
            console.log("inside update elsepart")
            const updatedEmployees=employees.map((emp)=>
                emp.id===editingId?{...emp,name:name.trim(),department,salary:Number(salary)}:emp
            )
            this.setState({
            employees:updatedEmployees,
            name:"",
            department:""  ,
            salary:""

            })
        }
    };
    handleChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    };
    handleDelete = (id) => {
        let result = window.confirm("Are you sure ?")
        if (result === true) {
            this.setState((prevState) => ({
                employees: prevState.employees.filter((employee) => employee.id !== id)
            }));
        }
    };
    handleEdit = (emp) => {
        this.setState({
            name: emp.name,
            department: emp.department,
            salary: String(emp.salary),
            editingId: emp.id
        })
    };

    render() {
        const {
            employees,
            name, department, salary,
            editingId
        } = this.state
        return (
            <div align="center">
                <div>
                    <h4>{editingId !== null ? "Edit Employee Form" : "Add Employee Form"}</h4>
                    <form onSubmit={this.handleSubmit}>
                        {/* <input type="text" name="id" value={id} placeholder='Employee ID' onChange={this.handleChange}/><br></br>*/}
                        <input type="text" name="name" value={name} placeholder='Employee Name' onChange={this.handleChange} /><br></br>
                        <input type="text" name="department" value={department} placeholder='Employee Department' onChange={this.handleChange} /><br></br>
                        <input type="text" name="salary" value={salary} placeholder='Employee Salary' onChange={this.handleChange} /><br></br>
                        <button type="submit">{editingId !== null ? "UpdateEmployee" : "AddEmployee"}</button>
                    </form>
                </div>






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
                    <tbody>
                        {employees.length > 0 ? (
                            employees.map((emp) => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger me-2"
                                            onClick={() => this.handleDelete(emp.id)}
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                        <button className="btn btn-primary" onClick={() => this.handleEdit(emp)}>
                                            <i className="fa-solid fa-pen-to-square"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No Employees to Display
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        );
    }
}
