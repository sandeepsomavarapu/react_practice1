import {Component} from 'react'

export default class ListEmployees extends Component {
    constructor(props) {
        super(props);
        this.state = {
            employees: [
               
            ]
        };
    }

    handleDelete = (id) => {
        this.setState((prevState) => ({
            employees: prevState.employees.filter((employee) => employee.id !== id)
        }));
    };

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
                    <tbody>
                        {this.state.employees.length > 0 ? (
                            this.state.employees.map((emp) => (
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
                                        <button className="btn btn-primary">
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
