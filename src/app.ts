import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

function parseOperand(raw: unknown): number | null {
  if (typeof raw !== 'string') {
    return null;
  }

  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }

  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return null;
  }

  return value;
}

function getOperands(req: Express.Request): { a: number; b: number } | null {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    return null;
  }

  return { a, b };
}

app.get('/api/v1/add', function (req, res) {
  const operands = getOperands(req);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.status(200).json({ result: operands.a + operands.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = getOperands(req);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.status(200).json({ result: operands.a - operands.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = getOperands(req);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.status(200).json({ result: operands.a * operands.b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = getOperands(req);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  if (operands.b === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }

  return res.status(200).json({ result: operands.a / operands.b });
});