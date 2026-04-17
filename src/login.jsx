export default function Login({ goHome, goRegister, setUser }) {
  return (
    <div style={styles.container}>
      <h2>Đăng nhập</h2>

      <input placeholder="Tài khoản" style={styles.input} />
      <input type="password" placeholder="Mật khẩu" style={styles.input} />

      <button style={styles.btn} onClick={() => setUser(true)}>
        Đăng nhập
      </button>

      <p onClick={goRegister} style={styles.link}>
        Chưa có tài khoản? Đăng ký
      </p>

      <button onClick={goHome}>← Về trang chủ</button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "50px" },
  input: { display: "block", margin: "10px auto", padding: "8px" },
  btn: { padding: "10px", background: "blue", color: "white" },
  link: { color: "blue", cursor: "pointer" }
};