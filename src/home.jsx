import { useState } from "react";

export default function Home({ goLogin, goRegister, goDetail }) {
  const [search, setSearch] = useState("");

  const cars = [
    { id: 1, name: "Toyota Camry", price: 800000 },
    { id: 2, name: "Honda Civic", price: 700000 },
    { id: 3, name: "Ford Ranger", price: 900000 },
    { id: 4, name: "Mazda CX5", price: 850000 },
    { id: 5, name: "Kia Morning", price: 500000 },
    { id: 6, name: "Hyundai Accent", price: 600000 },
    { id: 7, name: "Vinfast VF8", price: 1000000 },
    { id: 8, name: "BMW X5", price: 1500000 },
    { id: 9, name: "Mercedes C300", price: 1400000 },
    { id: 10, name: "Toyota Fortuner", price: 1200000 }
  ];

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* MENU */}
      <div style={styles.navbar}>
        <h2>🚗 Thuê Xe</h2>
        <div>
          <button onClick={goLogin}>Đăng nhập</button>
          <button onClick={goRegister}>Đăng ký</button>
        </div>
      </div>

      {/* SEARCH */}
      <div style={{ textAlign: "center", margin: "20px" }}>
        <input
          placeholder="Tìm xe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "300px" }}
        />
      </div>

      {/* LIST CAR */}
      <div style={styles.grid}>
        {filteredCars.map((car) => (
          <div key={car.id} style={styles.card}>
            <h3>{car.name}</h3>
            <p>{car.price.toLocaleString()} VND/ngày</p>
            <button onClick={() => goDetail(car)}>Xem</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#333",
    color: "white"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    padding: "20px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    textAlign: "center"
  }
};