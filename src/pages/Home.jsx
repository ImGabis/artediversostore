import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ProductList from '../components/ProductList';
import Total from '../components/Total';
import ThemeToggle from '../components/ThemeToggle';
import Cart from '../components/Cart';
import SearchBar from '../components/SearchBar';
import FilterSortBar from '../components/FilterSortBar';
import productsData from '../data/products';

const Home = () => {
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState("light");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [category, setCategory] = useState("");

  const navigate = useNavigate();

  const handleSelectChange = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, selected: !prod.selected } : prod
      )
    );

    const product = products.find((p) => p.id === id);
    setCart((prevCart) =>
      prevCart.some((item) => item.id === id)
        ? prevCart.filter((item) => item.id !== id)
        : [...prevCart, product]
    );
  };

  const handleRemoveFromCart = (id) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id ? { ...prod, selected: false } : prod
      )
    );
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const total = cart.reduce((sum, prod) => sum + prod.price, 0);

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((product) =>
      minPrice ? product.price >= parseInt(minPrice) : true
    )
    .filter((product) =>
      maxPrice ? product.price <= parseInt(maxPrice) : true
    )
    .filter((product) =>
      category ? product.category === category : true
    )
    .sort((a, b) => {
      switch (sortOption) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

  return (
    <div className={`app ${theme}`}>
      <Header />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <FilterSortBar
        sortOption={sortOption}
        setSortOption={setSortOption}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        category={category}
        setCategory={setCategory}
      />
      <ProductList products={filteredProducts} onSelectChange={handleSelectChange} />
      <Cart cartItems={cart} onRemove={handleRemoveFromCart} />
      <Total total={total} />
      {cart.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <button
            className="boton-pagar"
            onClick={() =>
              navigate("/pago", {
                state: { carrito: cart, total }
              })
            }
          >
            Pagar ({cart.length} productos)
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
