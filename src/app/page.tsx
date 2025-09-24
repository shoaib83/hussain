 export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", background: "#f2f2f2" }}>
      {/* Top Navbar */}
      <header
        style={{
          background: "#ff6f00",
          color: "#fff",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Daraz Clone</h1>
        <input
          type="text"
          placeholder="Search in Daraz..."
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            width: "300px",
          }}
        />
        <button
          style={{
            background: "#fff",
            color: "#ff6f00",
            padding: "10px 20px",
            borderRadius: "8px",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
          }}
        >
          🛒 Cart
        </button>
      </header>

      {/* Categories */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          padding: "20px",
          background: "#fff",
          borderBottom: "1px solid #ddd",
        }}
      >
        <span style={{ cursor: "pointer" }}>📱 Mobiles</span>
        <span style={{ cursor: "pointer" }}>👕 Fashion</span>
        <span style={{ cursor: "pointer" }}>🏠 Home</span>
        <span style={{ cursor: "pointer" }}>💻 Electronics</span>
        <span style={{ cursor: "pointer" }}>🎮 Gaming</span>
      </nav>

      {/* Banner */}
      <section
        style={{
          margin: "20px auto",
          maxWidth: "1200px",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <img
          src="https://icms-image.slatic.net/images/ims-web/80c48c79-915d-41b5-b87f-6db1c32a12d3.jpg"
          alt="Daraz Banner"
          style={{ width: "100%", borderRadius: "12px" }}
        />
      </section>

      {/* Products Grid */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          maxWidth: "1200px",
          margin: "20px auto",
          padding: "0 20px",
        }}
      >
        {[
          { name: "iPhone 15 Pro", price: "Rs. 350,000", img: "https://dummyimage.com/300x200/000/fff&text=iPhone+15" },
          { name: "Gaming Laptop", price: "Rs. 250,000", img: "https://dummyimage.com/300x200/222/fff&text=Laptop" },
          { name: "Smart Watch", price: "Rs. 15,000", img: "https://dummyimage.com/300x200/444/fff&text=Smart+Watch" },
          { name: "Men’s Jacket", price: "Rs. 5,000", img: "https://dummyimage.com/300x200/666/fff&text=Jacket" },
          { name: "Bluetooth Speaker", price: "Rs. 7,500", img: "https://dummyimage.com/300x200/999/fff&text=Speaker" },
          { name: "LED TV 55’’", price: "Rs. 120,000", img: "https://dummyimage.com/300x200/333/fff&text=LED+TV" },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
            />
            <h3 style={{ fontSize: "18px", fontWeight: "bold" }}>{item.name}</h3>
            <p style={{ fontSize: "16px", color: "#ff6f00", fontWeight: "bold" }}>
              {item.price}
            </p>
            <button
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                background: "#ff6f00",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#203a43",
          color: "#fff",
          padding: "30px",
          marginTop: "40px",
          textAlign: "center",
        }}
      >
        <p>© 2025 Daraz Clone by Shoaib. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
