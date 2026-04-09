module.exports = async function (context, req) {
  const gastos = [
    { id: 1, descricao: "Supermercado", valor: 250.00 },
    { id: 2, descricao: "Combustível", valor: 180.50 },
    { id: 3, descricao: "Internet", valor: 99.90 }
  ];

  context.res = {
    status: 200,
    headers: { "Content-Type": "application/json" },
    body: gastos
  };
};
