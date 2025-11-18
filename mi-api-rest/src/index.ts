import express, { Express, Request, Response } from 'express';

const app: Express = express();
const port: number = 3000;

app.use(express.json());

interface products {
  id: number;
  name: string;
  price: number;
  category: string;
}

let productos: products[] = [
  { id: 1, name: "Laptop", price: 3500, category: "electronics" },
  { id: 2, name: "Keyboard", price: 150, category: "electronics" },
  { id: 3, name: "Shirt", price: 80, category: "clothing" },
  { id: 4, name: "Book", price: 40, category: "books" }
];

app.get('/products', (req: Request, res: Response) => {
  const { category, minPrice, maxPrice } = req.query;


  if (minPrice && isNaN(Number(minPrice))) {
    return res.status(400).json({ error: "minPrice debe ser un número" });
  }

  if (maxPrice && isNaN(Number(maxPrice))) {
    return res.status(400).json({ error: "maxPrice debe ser un número" });
  }

  let resultado = [...productos];


  if (category) {
    resultado = resultado.filter(p =>
      p.category.toLowerCase() === String(category).toLowerCase()
    );
  }


  if (minPrice) {
    const min = Number(minPrice);
    resultado = resultado.filter(p => p.price >= min);
  }


  if (maxPrice) {
    const max = Number(maxPrice);
    resultado = resultado.filter(p => p.price <= max);
  }


  return res.status(200).json(resultado);
});





app.post('/products', (req: Request, res: Response) => {
  const product = req.body;
  productos.push(product);
  res.status(201).json(product);
});


app.put('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id: number = parseInt(req.params.id);
  const index = productos.findIndex(u => u.id === id);

  if (index !== 1) {
    productos[index] = { ...productos[index], ...req.body };
    res.json(productos[index]);
  } else {
    res.status(404).json({ error: 'Producto no encontrado' });
  }
});


app.delete('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id: number = parseInt(req.params.id);
  productos = productos.filter(u => u.id !== id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);

});
