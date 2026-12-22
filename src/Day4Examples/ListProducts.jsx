import React, { useEffect, useState } from 'react'
import axios from 'axios';
import ListUsers from './ListUsers'
const API_URL = "http://localhost:1234/products";


export default function ListProducts() {
    const [products, setProducts] = useState([])

    const [name, setName] = useState("")
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState("")

    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("")

    const loadProducts = async () => {
        try {
            const response = await axios.get(API_URL)
            console.log(response)
            setProducts(response.data)
            setError("")
        }
        catch (error) {
            console.error(error)
            setError(error)
        }
    }
    //get products
    useEffect(() => {
        loadProducts()
    }, [])

    //insert and update
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!name.trim() || !category.trim() || price === "" || !Number.isFinite(Number(price))) { setError("Please Enter valid Product details") }
        const productData = {
            name: name.trim(),
            category: category.trim(),
            price: Number(price)
        }
        try {
            if (editingId === null) {
                //POST Data
                await axios.post(API_URL, productData)
            }
            else {
                await axios.put(`${API_URL}/${editingId}`, productData)
            }
            setName("")
            setPrice("")
            setCategory("")
            setEditingId(null)
            setError("")
        }
        catch (error) {
            console.error(error)
            setError("unable to save product")
        }
    }
    //Edit
    const handleEdit = (product) => {
        setName(product.name)
        setPrice(String(product.price))
        setCategory(product.category)
        setEditingId(product.id)
    }
    //Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) {
            return
        }

        try {
            await axios.delete(`${API_URL}/${id}`);
            if (editingId === id) {
                setName("")
                setPrice("")
                setCategory("")
                setEditingId(null)
            }
            await loadProducts()
        }
        catch (error) {
            console.error(error)
            setError("Unable to delete product")
        }
    }

    return (
        <div>
            <h2>Product Management</h2>
            {error && (<div className="alert alert-danger">{error}</div>)}
            <form onSubmit={handleSubmit}>
                <h4>{editingId === null ? "AddProduct Form" : "EditProduct Form"}</h4>

                <input type="text" placeholder='Product Name' value={name} onChange={e => setName(e.target.value)}></input>
                <input type="text" placeholder='Product Category' value={category} onChange={e => setCategory(e.target.value)}></input>
                <input type="text" placeholder='Product Price' value={price} onChange={e => setPrice(e.target.value)}></input>
                <button type="submit" className='btn btn-success'>{editingId === null ? "AddProduct" : "EditProduct"}</button>
            </form>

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
                                        onClick={() =>handleDelete(product.id)}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>handleEdit(product)}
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
