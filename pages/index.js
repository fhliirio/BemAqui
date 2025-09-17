import { useState } from 'react';

export default function Home() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [servico, setServico] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Enviando...');
    const res = await fetch('/api/sheets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, telefone, servico })
    });
    if (res.ok) {
      setStatus('Pedido enviado com sucesso!');
      setNome('');
      setTelefone('');
      setServico('');
    } else {
      setStatus('Erro ao enviar pedido.');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Bem Aqui - Peça um serviço</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        /><br/><br/>
        <input
          type="tel"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        /><br/><br/>
        <input
          type="text"
          placeholder="Serviço desejado"
          value={servico}
          onChange={(e) => setServico(e.target.value)}
          required
        /><br/><br/>
        <button type="submit">Enviar</button>
      </form>
      <p>{status}</p>
    </div>
  );
}
