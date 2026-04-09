import React, { useState } from 'react';

function App() {
  const [gastos, setGastos] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarGastos() {
    setLoading(true);
    try {
      const response = await fetch('/api/gastos');
      const data = await response.json();
      setGastos(data);
    } catch (error) {
      console.error('Erro ao buscar gastos:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: 600, margin: '40px auto', padding: 20 }}>
      <h1>Gestor de Gastos</h1>
      <button
        onClick={buscarGastos}
        style={{ padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}
      >
        Buscar Gastos da API
      </button>

      {loading && <p>Carregando...</p>}

      {gastos && (
        <div style={{ marginTop: 20 }}>
          <h2>Gastos retornados:</h2>
          <ul>
            {gastos.map((g) => (
              <li key={g.id}>
                {g.descricao} — R$ {g.valor.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
