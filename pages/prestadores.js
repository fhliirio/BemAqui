import { useEffect, useState } from 'react';

export default function Prestadores() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/sheets');
      const json = await res.json();
      setData(json.prestadores || []);
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Prestadores disponíveis</h1>
      <ul>
        {data.map((p, i) => (
          <li key={i}>{p.nome} - {p.servico} - {p.telefone}</li>
        ))}
      </ul>
    </div>
  );
}
