import { useEffect, useState } from "react";

function App() {
  const [info, setInfo] = useState({});

  useEffect(() => {
    fetch("http://localhost:5001/about")
      .then((res) => res.json())
      .then((data) => setInfo(data));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>👨‍💻 Thông tin sinh viên</h1>

        <p><strong>Họ tên:</strong> {info.fullname}</p>
        <p><strong>MSSV:</strong> {info.studentId}</p>
        <p><strong>Lớp:</strong> {info.class}</p>

        <div style={styles.footer}>
          DevOps Mini Project 🚀
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial"
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  title: {
    marginBottom: "20px",
    color: "#333"
  },
  footer: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#888"
  }
};

export default App;