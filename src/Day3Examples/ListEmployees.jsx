import React, { Component } from 'react';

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
            editingId: null,
        };
        this.nameRef = React.createRef();
        this.departmentRef = React.createRef();
        this.salaryRef = React.createRef();
    }
  
    handleSubmit = (event) => {
        event.preventDefault();
        console.log(this.props)

        const name = this.nameRef.current.value.trim();
        const department = this.departmentRef.current.value.trim();
        const salaryRaw = this.salaryRef.current.value.trim();
        const salary = Number(salaryRaw);

        if (!name || !department || !salaryRaw || !Number.isFinite(salary) || salary <= 0) {
            alert("Please Enter Valid Employee details");
            return;
        }

        const { editingId } = this.state;

        if (editingId === null) {
            this.setState((prevState) => {
                const employees = prevState.employees;
                const nextId = employees.length > 0
                    ? Math.max(...employees.map((emp) => emp.id)) + 1
                    : 101;
                return {
                    employees: [...employees, { id: nextId, name, department, salary }],
                };
            });
        } else {
            this.setState((prevState) => ({
                employees: prevState.employees.map((emp) =>
                    emp.id === editingId ? { ...emp, name, department, salary } : emp
                ),
                editingId: null,
            }));
        }

        this.clearForm();
    };

    clearForm = () => {
        this.nameRef.current.value = "";
        this.departmentRef.current.value = "";
        this.salaryRef.current.value = "";
    };

    handleDelete = (id) => {
        if (window.confirm("Are you sure ?")) {
            this.setState((prevState) => ({
                employees: prevState.employees.filter((employee) => employee.id !== id),
            }));
        }
    };

    handleEdit = (emp) => {
        this.nameRef.current.value = emp.name;
        this.departmentRef.current.value = emp.department;
        this.salaryRef.current.value = String(emp.salary);
        this.setState({ editingId: emp.id });
    };

    render() {
        const { employees, editingId } = this.state;

        return (
            <div align="center">
                <div>
                    <h4>{editingId !== null ? "Edit Employee Form" : "Add Employee Form"}</h4>
                    <form onSubmit={this.handleSubmit}>
                        <input type="text" name="name" ref={this.nameRef} placeholder="Employee Name" /><br />
                        <input type="text" name="department" ref={this.departmentRef} placeholder="Employee Department" /><br />
                        <input type="number" name="salary" ref={this.salaryRef} placeholder="Employee Salary" /><br />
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
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => this.handleEdit(emp)}
                                        >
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