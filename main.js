// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Show success message (you can customize this)
    alert('Message sent! We\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });
});

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Show success message
    alert('Thank you for subscribing!');
    
    // Reset form
    newsletterForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('Newsletter subscription:', { email });
});

// Update Current Year in Footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Navbar Background on Scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add to Cart Functionality (Basic)
const shopButtons = document.querySelectorAll('.btn:not([type="submit"])');
const cartCount = document.querySelector('.cart-count');
let itemCount = 0;

shopButtons.forEach(button => {
    button.addEventListener('click', () => {
        itemCount++;
        cartCount.textContent = itemCount;
        
        // Add a simple animation
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
        
        // Show feedback
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.style.background = 'hsl(122, 100%, 35%)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1000);
    });
});

// Animate elements on scroll (optional enhancement)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections for animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

 // 🛍️ Sample Product Data
    const products = [
      { id: 1, name: "Apple", category: "fruits", price: 2 },
      { id: 2, name: "Banana", category: "fruits", price: 1 },
      { id: 3, name: "Mango", category: "fruits", price: 5 },
      { id: 4, name: "Carrot", category: "vegetables", price: 3 },
      { id: 5, name: "Potato", category: "vegetables", price: 2 },
      { id: 6, name: "Tomato", category: "vegetables", price: 4 },
      { id: 7, name: "Orange", category: "fruits", price: 3 },
    ];

    // 🎯 Get Elements
    const productList = document.getElementById("productList");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceFilter = document.getElementById("priceFilter");

    // 🖼️ Display Products Function
    function displayProducts(filteredProducts) {
      productList.innerHTML = "";
      if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
      }

      filteredProducts.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
          <h3>${p.name}</h3>
          <p>Category: ${p.category}</p>
          <p>Price: $${p.price}</p>
        `;
        productList.appendChild(div);
      });
    }

    // 🧠 Filter Logic
    function filterProducts() {
      const searchText = searchInput.value.toLowerCase();
      const selectedCategory = categoryFilter.value;
      const maxPrice = parseFloat(priceFilter.value);

      const filtered = products.filter(p => {
        const matchName = p.name.toLowerCase().includes(searchText);
        const matchCategory = selectedCategory === "all" || p.category === selectedCategory;
        const matchPrice = p.price <= maxPrice;
        return matchName && matchCategory && matchPrice;
      });

      displayProducts(filtered);
    }

    // ⏰ Event Listeners
    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
    priceFilter.addEventListener("input", filterProducts);

    // 🏁 Initial Display
    displayProducts(products);