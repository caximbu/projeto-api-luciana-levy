import { useEffect, useState } from "react";

export default function ListaPaises() {
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,flags")
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar países");
        return res.json();
      })
      .then((dados) => setPaises(dados))
      .catch(() => setErro(true))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <p>Carregando países...</p>;
  if (erro) return <p>Erro ao carregar países 😢</p>;

  return (
    <div>
      <h2>Lista de Países</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {paises.slice(0, 15).map((p, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <img
              src={p.flags.png}
              alt={p.name.common}
              width="40"
              style={{ marginRight: "10px", border: "1px solid #ccc" }}
            />
            <div>
              <strong>{p.name.common}</strong> — {p.region}  
              <br />
              Capital: {p.capital ? p.capital[0] : "Sem capital"}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
