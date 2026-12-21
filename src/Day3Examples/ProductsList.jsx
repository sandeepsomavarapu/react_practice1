import React, { useState } from 'react'

export default function ProductsList() {
    const [products, setProducts] = useState([
        { id: 201, name: "Wireless Mouse", category: "Electronics", price: 799 },
        { id: 202, name: "Mechanical Keyboard", category: "Electronics", price: 2499 },
        { id: 203, name: "Office Chair", category: "Furniture", price: 6999 },
        { id: 204, name: "Desk Lamp", category: "Lighting", price: 1299 },
        { id: 205, name: "Water Bottle", category: "Accessories", price: 499 },
    ]);

    const [name, setName] = useState("")
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState("")
    const [editingId, setEditingId] = useState(null)

    return (
        <div>
                <h2>Products Info</h2>
                <table className="table table-hover table-dark">
                    <thead>
                        <tr>
                            <th>ProductId</th>
                            <th>ProductName</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? (
                            products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.price}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger me-2"
                                            
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                        <button
                                            className="btn btn-primary"
                                            
                                        >
                                            <i className="fa-solid fa-pen-to-square"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No Products to Display
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>



        </div>
    )
}
