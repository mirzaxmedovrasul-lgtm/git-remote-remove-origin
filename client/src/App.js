import { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (id) setCode(id);
  }, []);

  const handleConfirm = async () => {
    setMessage('');
    if (!code) {
      setMessage('Илтимос, ПИН киритинг');
      return;
    }
    try {
      setLoading(true);
      const backendBase = process.env.REACT_APP_API_BASE || "http://localhost:5000";
      window.location.href = `${backendBase}/download/${encodeURIComponent(code)}`;
    } catch (err) {
      console.error(err);
      setMessage('Хатолик юз берди');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="burger">☰</div>
        <div className="logo"> </div>
      </header>

      <main className="maincard">
        <h2>Киринг — ПИН кодни киритинг</h2>
        <input
          className="pin"
          placeholder="ПИН код"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className="confirm" onClick={handleConfirm} disabled={loading}>
          {loading ? "Кутинг..." : "Тасдиқлаш"}
        </button>
        {message && <div className="message">{message}</div>}

        <p className="hint">PIN-код ҳужжат ёнидаги рақам</p>

        <div className="docthumb">
          <img src="/doc-preview.png" alt="doc" />
        </div>
      </main>
    </div>
  );
}

export default App;
