import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
    countInStock: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/products/${editId}`,
          formData
        );

        alert("Product Updated!");
      } else {
        await axios.post(
          "http://localhost:5000/api/products",
          formData
        );

        alert("Product Added!");
      }

      setFormData({
        name: "",
        price: "",
        description: "",
        category: "",
        image: "",
        countInStock: "",
      });

      setEditId(null);

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const editProduct = (product) => {
    setEditId(product._id);

    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      countInStock: product.countInStock,
    });
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`
      );

      alert("Product Deleted!");

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Panel</h1>

      <form
        onSubmit={submitHandler}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "400px",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={changeHandler}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={changeHandler}
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={changeHandler}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={changeHandler}
        />

        <input
          type="text"
          name="image"
          placeholder="Image Name"
          value={formData.image}
          onChange={changeHandler}
        />

        <input
          type="number"
          name="countInStock"
          placeholder="Stock"
          value={formData.countInStock}
          onChange={changeHandler}
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <h2>All Products</h2>

      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>{product.name}</h3>

          <p>₹{product.price}</p>

          <button
            onClick={() => editProduct(product)}
            style={{
              marginRight: "10px",
            }}
          >
            Edit
          </button>

          <button
            onClick={() =>
              deleteProduct(product._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;