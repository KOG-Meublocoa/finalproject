import { useState } from "react";

export default function CarDetail({ car, goHome }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const days =
    start && end
      ? (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)
      : 0;

  const total = days * car.price;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={goHome}>← Quay lại</button>

      <h2>{car.name}</h2>
      <p>Giá: {car.price.toLocaleString()} VND/ngày</p>

      {/* BẢNG THUÊ XE */}
      <h3>Thông tin thuê xe</h3>

      <table border="1" cellPadding="10">
        <tbody>
          <tr>
            <td>Ngày thuê</td>
            <td>
              <input type="date" onChange={(e) => setStart(e.target.value)} />
            </td>
          </tr>
          <tr>
            <td>Ngày trả</td>
            <td>
              <input type="date" onChange={(e) => setEnd(e.target.value)} />
            </td>
          </tr>
          <tr>
            <td>Số ngày</td>
            <td>{days > 0 ? days : 0}</td>
          </tr>
          <tr>
            <td>Tổng tiền</td>
            <td>{total > 0 ? total.toLocaleString() : 0} VND</td>
          </tr>
        </tbody>
      </table>

      <br />

      <select>
        <option>Thanh toán trực tiếp</option>
        <option>Chuyển khoản ngân hàng</option>
      </select>

      <br /><br />

      <button style={{ padding: "10px", background: "blue", color: "white" }}>
        Xác nhận thuê
      </button>
    </div>
  );
}

