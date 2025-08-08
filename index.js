const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const flights = [
  { id: 1, airline: 'IndiGo', from: 'Delhi', to: 'Bangkok', price: 8900 },
  { id: 2, airline: 'Air India', from: 'Mumbai', to: 'Dubai', price: 11500 },
  { id: 3, airline: 'Vistara', from: 'Bangalore', to: 'Singapore', price: 10200 }
];

app.get('/', (req, res) => {
  res.send('Welcome to the Travel Mock API!');
});

app.get('/flights', (req, res) => {
  res.json(flights);
});

app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});