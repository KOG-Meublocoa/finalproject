export default function Register({ goHome, goLogin }) {
  return (
    <div style={styles.container}>
      <h2>Đăng ký</h2>

      <input placeholder="Tài khoản" style={styles.input} />
      <input type="password" placeholder="Mật khẩu" style={styles.input} />

      <button style={styles.btn} onClick={goLogin}>
        Đăng ký
      </button>

      <p onClick={goLogin} style={styles.link}>
        Đã có tài khoản? Đăng nhập
      </p>

      <button onClick={goHome}>← Về trang chủ</button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  input: { display: "block", margin: "10px auto", padding: "8px" },
  btn: { padding: "10px", background: "green", color: "white" },
  link: { color: "blue", cursor: "pointer" }
};