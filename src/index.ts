import { createServer } from 'node:http';

const quotes = [
  {
    author: 'Albert Einstein',
    quote:
      'Life is like riding a bicycle. To keep your balance, you must keep moving.',
  },
  {
    author: 'Maya Angelou',
    quote:
      'You will face many defeats in life, but never let yourself be defeated.',
  },
  {
    author: 'Nelson Mandela',
    quote: 'It always seems impossible until it is done.',
  },
  {
    author: 'Oscar Wilde',
    quote: 'Be yourself; everyone else is already taken.',
  },
  {
    author: 'Mark Twain',
    quote: 'The secret of getting ahead is getting started.',
  },
  {
    author: 'Walt Disney',
    quote: 'The way to get started is to quit talking and begin doing.',
  },
  {
    author: 'Steve Jobs',
    quote:
      "Your time is limited, so don't waste it living someone else's life.",
  },
  {
    author: 'Helen Keller',
    quote:
      'Keep your face always toward the sunshine, and shadows will fall behind you.',
  },
  {
    author: 'Confucius',
    quote: 'It does not matter how slowly you go as long as you do not stop.',
  },
  {
    author: 'Abraham Lincoln',
    quote: 'The best way to predict your future is to create it.',
  },
] as const;

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

const port = Number(process.env.PORT) || 3000;

const server = createServer((request, response) => {
  if (request.method !== 'GET') {
    response.writeHead(405, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  if (!request.url || request.url === '/quotes' || request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(
      JSON.stringify({
        data: getRandomQuote(),
      }),
    );
    return;
  }

  response.writeHead(404, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(port, () => {
  console.log(`Random quote API listening on port ${port}`);
});
