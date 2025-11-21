import express from 'express';

const app = express();

app.use(express.json());


let categories = ['successQuotes', 'perseveranceQuotes', 'happinessQuotes'];

let successQuotes = [
  {
    quote: 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
    author: 'Winston S. Churchill'
  },
  {
    quote: 'The way to get started is to quit talking and begin doing.',
    author: 'Walt Disney'
  }
];

let perseveranceQuotes = [
  {
    quote: 'It’s not that I’m so smart, it’s just that I stay with problems longer.',
    author: 'Albert Einstein'
  },
  {
    quote: 'Perseverance is failing 19 times and succeeding the 20th.',
    author: 'Julie Andrews'
  }
];

let happinessQuotes = [
  {
    quote: 'Happiness is not something ready made. It comes from your own actions.',
    author: 'Dalai Lama'
  },
  {
    quote: 'For every minute you are angry you lose sixty seconds of happiness.',
    author: 'Ralph Waldo Emerson'
  }
];


function getQuotesArrayByCategory(category) {
  if (category === 'successQuotes') return successQuotes;
  if (category === 'perseveranceQuotes') return perseveranceQuotes;
  if (category === 'happinessQuotes') return happinessQuotes;
  return null;
}


// GET /math/circle/:radius
app.get('/math/circle/:radius', (req, res) => {
  const radius = parseFloat(req.params.radius);

  if (Number.isNaN(radius) || radius < 0) {
    return res.status(400).json({
      error: 'Invalid radius. Please provide a non-negative number.'
    });
  }

  const area = Math.PI * radius * radius;
  const circumference = 2 * Math.PI * radius;

  res.json({
    radius,
    area,
    circumference
  });
});

// GET /math/rectangle/:width/:height
app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);

  if (Number.isNaN(width) || Number.isNaN(height) || width < 0 || height < 0) {
    return res.status(400).json({
      error: 'Invalid width or height. Please provide non-negative numbers.'
    });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    width,
    height,
    area,
    perimeter
  });
});

// GET /math/power/:base/:exponent
app.get('/math/power/:base/:exponent', (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);

  if (Number.isNaN(base) || Number.isNaN(exponent)) {
    return res.status(400).json({
      error: 'Invalid base or exponent. Please provide numeric values.'
    });
  }

  const result = Math.pow(base, exponent);

  const wantsRoot = 'root' in req.query;
  const response = { result };

  if (wantsRoot) {
    if (base < 0) {
      response.rootError = 'Cannot take square root of a negative base.';
    } else {
      response.root = Math.sqrt(base);
    }
  }

  res.json(response);
});



// 1.1 GET /quotebook/categories

app.get('/quotebook/categories', (req, res) => {
  const lines = categories.map(
    (cat) => `A possible category is ${cat}`
  );
  res.type('text').send(lines.join('\n'));
});

// 1.2 GET /quotebook/quote/:category
app.get('/quotebook/quote/:category', (req, res) => {
  const category = req.params.category;
  const quotesArray = getQuotesArrayByCategory(category);

  if (!quotesArray) {
    return res.status(400).json({
      error: `no category listed for ${category}`
    });
  }

  const randomIndex = Math.floor(Math.random() * quotesArray.length);
  const randomQuote = quotesArray[randomIndex];

  res.json(randomQuote);
});

// 1.3 POST /quotebook/quote/new
app.post('/quotebook/quote/new', (req, res) => {
  const { category, quote, author } = req.body;

  if (
    !category ||
    !quote ||
    !author ||
    !categories.includes(category)
  ) {
    return res.status(400).json({
      error: 'invalid or insufficient user input'
    });
  }

  const newQuoteObj = { quote, author };

  if (category === 'successQuotes') {
    successQuotes.push(newQuoteObj);
  } else if (category === 'perseveranceQuotes') {
    perseveranceQuotes.push(newQuoteObj);
  } else if (category === 'happinessQuotes') {
    happinessQuotes.push(newQuoteObj);
  }

  res.type('text').send('Success!');
});


app.get('/', (req, res) => {
  res.json({
    message: 'Express server is running',
    endpoints: [
      '/math/circle/:radius',
      '/math/rectangle/:width/:height',
      '/math/power/:base/:exponent',
      '/quotebook/categories',
      '/quotebook/quote/:category',
      '/quotebook/quote/new (POST)'
    ]
  });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
