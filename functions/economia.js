export async function onRequest() {

const response = await fetch("https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json");
const data = await response.json();
const dolar = data[data.length - 1].valor;

return new Response(`
<html>
<head>
<title>Dólar Hoje - Rede Artigo</title>
<link rel="stylesheet" href="/assets/style.css">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>

<header><h1>Dólar Hoje</h1></header>

<div class="container">
<h2>Valor Atual: R$ ${dolar}</h2>
<p>Dados oficiais do Banco Central.</p>
</div>

</body>
</html>
`, {
headers: { "Content-Type": "text/html" }
});
}
