import express from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

// Import routes
import homeRouter from './routers/home.r.js';
import categoryRouter from './routers/category.r.js';
import productRouter from './routers/product.r.js';

import session from 'express-session';
import authRouter from './routers/auth.r.js';
import userM from './models/user.m.js';

const app = express();

// Define the port
const port = 3000;

// Configure Handlebars
const hbs = create({
  extname: '.hbs',
  layoutsDir: 'views/layouts/',
  defaultLayout: 'main',
  helpers: {
    // Helper to check if two values are equal
    ifEquals: function (a, b, options) {
      return a == b ? options.fn(this) : options.inverse(this);
    },
    // Helper to repeat a block n times for counting pages
    pages: function (n, options) {
      let accum = '';
      for (let i = 1; i <= n; ++i) {
        options.data.index = i;
        options.data.first = i === 1;
        options.data.last = i === n;
        accum += options.fn(i);
      }
      return accum;
    },
    // Helper to add two numbers
    sum: (a, b) => a + b
  },
});

// Register Handlebars as the view engine
app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');

// Create __dirname variable
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Serve static files from the assets/img directory
app.use('/imgs', express.static(__dirname + '/assets/imgs'));

// Use home routes

app.use('/', homeRouter);

// Use category routes
app.use('/categories', categoryRouter);

// Use product routes
app.use('/products', productRouter);

// Start the server
app.listen(port, () => console.log(`Example app listening on port ${port}!`));

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Đặt true nếu dùng HTTPS
}));

// Use auth routes
app.use('/auth', authRouter);
app.use(async (req, res, next) => {
    if (req.session.userId) {
        try {
            const user = await userM.oneById(req.session.userId);
            if (user) {
                // Tạo field initials để hiện avatar (giống logic trong auth controller)
                user.initials = user.name.split(' ').map(n => n.charAt(0).toUpperCase()).join('');
                
                // Lưu user vào res.locals để mọi file .hbs đều dùng được
                res.locals.user = user; 
            }
        } catch (error) {
            console.error("Error loading user from session:", error);
        }
    }
    next();
});