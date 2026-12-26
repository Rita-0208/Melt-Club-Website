
import { useState, useEffect ,useRef } from 'react';
import { gsap } from 'gsap';
import './App.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// NAVBAR
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        MELT CLUB<span>.</span>
      </div>

      <input
        type="checkbox"
        id="menu-toggle"
        className="menu-toggle"
      />

      <label htmlFor="menu-toggle" className="menu-icon">
        <span></span>
        <span></span>
        <span></span>
      </label>

      <div className="nav-menu">
        <div className="nav-links">
          <a href="#flavours">Flavours</a>
          <a href="#craft">Our Craft</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#story">Our Story</a>
        </div>

        <a href="#signup" className="signup-btn">
          SIGN UP NOW ↗
        </a>
      </div>
    </nav>
  );
}
// SLIDE DATA
const slides = [
  {
    title: 'MADE TO MELT.',
    description: 'Big, bold and beautifully baked. Discover cookies that make every moment sweeter.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1000',
    background: '#e9c9a7'
  },
  {
    title: 'DARK AT HEART.',
    description: 'Rich chocolate, irresistible flavour and a little bit of magic in every bite.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000',
    background: '#c69b7b'
  },
  {
    title: 'SWEET MOMENTS.',
    description: 'A perfect combination of sweetness, softness and delicious chocolate.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1000',
    background: '#e7bda0'
  },
  {
    title: 'BAKED WITH LOVE.',
    description: 'Every cookie tells a story. Make your moments extra special.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1000',
    background: '#d7b49a'
  },
  {
    title: 'FEEL THE MELT.',
    description: 'One bite is all it takes to fall in love with our cookies.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000',
    background: '#bd9578'
  }
];

// HERO SLIDER

// PRODUCT DATA

const products = [
  {
    id: 1,
    name: "Classic Choco Chip",
    price: 149,
    category: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
  },
  {
    id: 2,
    name: "Double Chocolate",
    price: 179,
    category: "CHOCOLATE LOVER",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600"
  },
  {
    id: 3,
    name: "Red Velvet",
    price: 169,
    category: "CUSTOM FAVOURITE",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600"
  },
  {
    id: 4,
    name: "Pistachio Dream",
    price: 199,
    category: "SPECIAL EDITION",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
  }
];

// PRODUCTS COMPONENT
function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <section className="products-section" id="flavours">

      <div className="products-heading">
        <p className="eyebrow">A LITTLE PIECE OF HAPPINESS</p>

        <h2>
          OUR COOKIE <span>COLLECTION.</span>
        </h2>

        <p>
          Handcrafted with love. Baked to perfection.
          Find your favourite flavour.
        </p>
      </div>
      <button
  className="open-cart-btn"
  onClick={() => setCartOpen(true)}
>
  YOUR BAG ({cart.length})
</button>
      <div className="products-grid">

        {products.map((product) => (
          <div
          className="product-card"
          key={product.id}
          onClick={() => {
            setSelectedProduct(product);
            setQuantity(1);
          }}
        >

            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
              />

              <span className="product-tag">
                {product.category}
              </span>
            </div>

            <div className="product-info">

              <div className="product-details">
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                ADD TO CART +
              </button>

            </div>

          </div>
        ))}

      </div>

      <div className="cart-summary">
        <span>YOUR CART</span>
        <span>{cart.length} ITEMS</span>
        <strong>
          ₹{cart.reduce((total, item) => total + item.price, 0)}
        </strong>
      </div>
      
{selectedProduct && (
  <div className="modal-overlay"
    onClick={() => setSelectedProduct(null)}>

    <div className="product-modal"
      onClick={(e) => e.stopPropagation()}>

      <button
        className="modal-close"
        onClick={() => setSelectedProduct(null)}
      >
        ×
      </button>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
      />

      <div className="modal-content">
        <h2>{selectedProduct.name}</h2>
        <h3>₹{selectedProduct.price}</h3>

        <p>
          Freshly baked with premium ingredients.
          A delicious treat made with love.
        </p>

        <div className="quantity-control">
          <button onClick={() =>
            setQuantity(Math.max(1, quantity - 1))
          }>−</button>

          <span>{quantity}</span>

          <button onClick={() =>
            setQuantity(quantity + 1)
          }>+</button>
        </div>

        <button
          className="add-cart-btn"
          onClick={() => {
            setCart(prev => [
              ...prev,
              ...Array(quantity).fill(selectedProduct)
            ]);
            setSelectedProduct(null);
          }}
        >
          ADD TO CART — ₹{selectedProduct.price * quantity}
        </button>
      </div>

    </div>
  </div>
)}

{cartOpen && (
  <div className="cart-overlay"
    onClick={() => setCartOpen(false)}>

    <div className="cart-sidebar"
      onClick={(e) => e.stopPropagation()}>

      <div className="cart-header">
        <h2>YOUR BAG ({cart.length})</h2>

        <button onClick={() => setCartOpen(false)}>
          ×
        </button>
      </div>

      {cart.length === 0 ? (
        <p>Your bag is empty. Add some sweetness!</p>
      ) : (
        cart.map((item, index) => (
          <div className="cart-item" key={index}>

            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() =>
                setCart(prev => prev.filter((_, i) => i !== index))
              }>
                Remove
              </button>
            </div>

          </div>
        ))
      )}

      <div className="cart-footer">
        <h3>
          Total: ₹{cart.reduce(
            (total, item) => total + item.price, 0
          )}
        </h3>

        <button
          className="checkout-btn"
          disabled={cart.length === 0}
          onClick={() => alert("Checkout coming soon!")}
        >
          PROCEED TO CHECKOUT
        </button>
      </div>

    </div>
  </div>
)}

    </section>
  );
}

function HeroSlider() {

  
const [currentSlide, setCurrentSlide] = useState(0);

const slide = slides[currentSlide];

// GSAP REFERENCES
const eyebrowRef = useRef(null);
const titleRef = useRef(null);
const descriptionRef = useRef(null);
const buttonRef = useRef(null);
const imageRef = useRef(null);

  // AUTOMATIC SLIDE CHANGE
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        (prev + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);
  // GSAP ANIMATIONS
useEffect(() => {

  const elements = [
    eyebrowRef.current,
    titleRef.current,
    descriptionRef.current,
    buttonRef.current
  ];

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 35
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out"
    }
  );

  gsap.fromTo(
    imageRef.current,
    {
      opacity: 0,
      scale: 0.8,
      rotation: -8
    },
    {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 1.2,
      ease: "power3.out"
    }
  );

}, [currentSlide]);

  // NEXT BUTTON
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      (prev + 1) % slides.length
    );
  };

  // PREVIOUS BUTTON
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundColor: slide.background }}
    >

      <div className="hero-content" key={currentSlide}>

        <p className="eyebrow" ref={eyebrowRef}>
          FRESHLY BAKED • ALWAYS IRRESISTIBLE
        </p>

        <h1 ref={titleRef}>
          {slide.title.split(' ')[0]}
          <br />
          <span>
            {slide.title.split(' ').slice(1).join(' ')}
          </span>
        </h1>

        <p className="hero-description" ref={descriptionRef}>
        {slide.description}
          
        </p>

        <a href="#flavours" className="hero-btn" ref={buttonRef}>
          EXPLORE FLAVOURS ↗
        </a>

        <p className="hero-note">
          BAKED WITH LOVE. MADE TO SHARE.
        </p>

      </div>

      <div className="hero-image" key={`image-${currentSlide}`}>
        <img
          ref={imageRef}
          src={slide.image}
          alt={slide.title}
        />

        <div className="floating-label">
          FRESHLY BAKED
        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="slider-controls">

        <button onClick={prevSlide} aria-label="Previous slide">
          ←
        </button>

        <span>
          0{currentSlide + 1} / 0{slides.length}
        </span>

        <button onClick={nextSlide} aria-label="Next slide">
          →
        </button>

      </div>

    </section>
  );
}

// ABOUT US COMPONENT
function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-image", {
        x: -80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 75%"
        }
      });

      gsap.from(".about-content", {
        x: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 75%"
        }
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="story" ref={aboutRef}>
      
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1000"
          alt="Freshly baked cookies"
        />
      </div>

      <div className="about-content">
    
        <p className="eyebrow">A LITTLE ABOUT US</p>

        <h2>
          BAKED WITH
          <br />
          <span>LOVE.</span>
        </h2>

        <p>
          At Melt Club, we believe every cookie
          deserves to be special. We combine
          quality ingredients, creative flavours
          and a whole lot of love to create
          unforgettable treats.
        </p>

        <p>
          From the first mix to the final bite,
          every detail is made to bring happiness
          to your everyday moments.
        </p>

        <a href="#ingredients" className="about-btn">
          DISCOVER OUR CRAFT ↗
        </a>

      </div>

    </section>
  );
}



function BrandValues() {
  const values = [
    {
      number: "01",
      title: "QUALITY INGREDIENTS",
      description: "Only carefully selected ingredients go into our cookies."
    },
    {
      number: "02",
      title: "FRESHLY BAKED",
      description: "Every batch is made with care and attention."
    },
    {
      number: "03",
      title: "MADE WITH LOVE",
      description: "A little extra happiness in every single bite."
    }
  ];

  return (
    <section className="values-section" id="craft">

      <div className="values-heading">
        <p className="eyebrow">WHAT MAKES US SPECIAL</p>
        <h2>THE MELT <span>PROMISE.</span></h2>
      </div>

      <div className="values-grid">
        {values.map((value) => (
          <div className="value-card" key={value.number}>
            <span>{value.number}</span>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

function Ingredients() {
  return (
    <section className="ingredients-section" id="ingredients">

      <div className="ingredients-content">
        <p className="eyebrow">ONLY THE GOOD STUFF</p>

        <h2>
          REAL INGREDIENTS.
          <br />
          <span>REAL HAPPINESS.</span>
        </h2>

        <p>
          Every MELT CLUB cookie starts with carefully
          selected ingredients. From rich chocolate to
          creamy butter, we believe quality makes every
          bite special.
        </p>

        <div className="ingredient-list">
          <div>
            <span>01</span>
            <h3>Premium Chocolate</h3>
            <p>Rich chocolate for an unforgettable taste.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Fresh Butter</h3>
            <p>For soft, rich and delicious cookies.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Quality Flour</h3>
            <p>The perfect foundation for every cookie.</p>
          </div>
        </div>
      </div>

      <div className="ingredients-image">
        <img
          src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=900"
          alt="Chocolate ingredients"
        />
      </div>

    </section>
  );
}

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setMessage("Thank you for joining MELT CLUB! 🍪");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  };

  return (
    <section className="signup-section" id="signup">

      <div className="signup-content">
        <p className="eyebrow">JOIN THE MELT CLUB</p>

        <h2>
          LIFE IS SHORT.
          <br />
          <span>EAT COOKIES.</span>
        </h2>

        <p>
          Become a part of our sweet community.
          Sign up to discover new flavours,
          exclusive offers and delicious surprises.
        </p>

        <div className="signup-highlight">
          ✦ Fresh cookies. Exclusive offers. Sweet moments.
        </div>
      </div>

      <div className="signup-form-container">

        <h2>Create Your Account</h2>
        <p>Join our cookie-loving community!</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit" className="signup-submit">
            CREATE ACCOUNT ↗
          </button>

        </form>

        {message && (
          <p className="signup-message">{message}</p>
        )}

      </div>

    </section>
  );
}

// FOOTER SECTION
function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>MELT CLUB<span>.</span></h2>
          <p>
            Baked with love, served with happiness.
            Every bite is a little moment of joy.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#flavours">Our Cookies</a>
          <a href="#story">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: hello@meltclub.com</p>
          <p>Follow us for more sweetness!</p>

          <div className="footer-socials">
            <a href="https://instagram.com/"
              target="_blank" rel="noreferrer">
              Instagram
            </a>

            <a href="https://facebook.com/"
              target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 MELT CLUB. All Rights Reserved.</p>
        <p>Made with ♥ for cookie lovers.</p>
      </div>

    </footer>
  );
}


// MAIN APP
function App() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <Products />
      <About />
      <BrandValues />
      <Ingredients/>
      <Signup/>
      <Footer/>
    </>
  );
}

export default App;

