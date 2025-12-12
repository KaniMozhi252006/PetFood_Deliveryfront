import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';
function App() {
  const [showHome, setShowHome] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);

  // New Product Fields
  const [pName, setPName] = useState('');
  const [category, setCategory] = useState('dog');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      fetchProducts(token);
    }
  }, []);

  const fetchProducts = async (token) => {
    try {
      const res = await axios.get('http://localhost:3001/api/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/register', {
        name,
        email,
        password
      });
      alert('Registration successful! Please log in.');
    } catch (err) {
      console.error(err);
      alert('Registration failed.');
    }
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3001/api/login', {
        email,
        password
      });

      localStorage.setItem('token', res.data.token);
      setIsLoggedIn(true);
      fetchProducts(res.data.token);
    } catch (err) {
      console.error(err);
      alert('Login failed.');
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setProducts([]);
  };

  // ADD PRODUCT
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');

      await axios.post(
        'http://localhost:3001/api/products',
        {
          name: pName,
          category,
          description,
          price: Number(price),
          imageUrl,
          stock: Number(stock)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setPName('');
      setCategory('dog');
      setDescription('');
      setPrice('');
      setImageUrl('');
      setStock('');
      fetchProducts(token);
    } catch (err) {
      console.error(err);
      alert('Adding product failed.');
    }
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3001/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchProducts(token);
    } catch (err) {
      alert('Delete failed.');
    }
  };

 const Navbar = () => (
    <nav className="navbar">
      <h2 className="logo">Pawsome Meals 🐾</h2>
      {showHome && (
        <button className="nav-btn" onClick={() => setShowHome(false)}>
          Register / Login
        </button>
      )}
    </nav>
  );

if (showHome) {
  return (
    <div>
      <Navbar />
      <div className="home-container">
        <h1>Welcome to Pawsome Meals 🐾</h1>
        <p>
          Healthy and delicious meals delivered for your pets! Freshly prepared,
          vet-approved, and right to your doorstep.
        </p>
        <p>
          Click the button above to Register or Login and start managing your pet's meals.
        </p>
      </div>
    </div>
  );
}


  if (!isLoggedIn) {
    return (
      <div className="container">
        <div className="auth-card glass">
          <h1 className="title">🐾 Pet Food Delivery</h1>

          <div className="form-section">
            <h2>Register</h2>
            <form onSubmit={handleRegister} className="form">
              <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} required />
              <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
              <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
              <button type="submit" className="btn">Register</button>
            </form>
          </div>

          <div className="form-section">
            <h2>Login</h2>
            <form onSubmit={handleLogin} className="form">
              <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
              <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
              <button type="submit" className="btn">Login</button>
            </form>
          </div>
        </div>
      </div>
    );
  }


  // LOGGED IN UI
  return (
    <div className="dashboard">
      <header className="navbar glass">
        <h1 className="title">🐾 Pet Food Delivery</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <section className="add-product-section glass">
        <h2>Add Product</h2>
        <form onSubmit={handleAddProduct} className="form product-form">
          <input type="text" placeholder="Product Name" value={pName} onChange={(e) => setPName(e.target.value)} required />

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="bird">Bird</option>
            <option value="fish">Fish</option>
            <option value="other">Other</option>
          </select>

          <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
          <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input type="text" placeholder="Image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} />

          <button type="submit" className="btn">Add Product</button>
        </form>
      </section>

      <section className="product-list glass">
        <h2>Your Products</h2>
        <div className="grid">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              <img src={p.imageUrl} alt="food" className="product-img" />
              <h3>{p.name}</h3>
              <p className="cat">{p.category}</p>
              <p className="price">₹{p.price}</p>
              <button onClick={() => handleDelete(p._id)} className="delete-btn">Delete</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
