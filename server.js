const express = require('express');
const path = require('path');
const config = require('./config/config');
const visitorRoutes = require('./routes/visitorRoutes');

const app = express();

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies for form submissions
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', visitorRoutes);

// 404 Error Handler
app.use((req, res, next) => {
    res.status(404).render('error', {
        status: 404,
        message: 'Oops! The page you are looking for does not exist.'
    });
});

// 500 Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', {
        status: 500,
        message: 'Something went wrong on our end. Please try again later.'
    });
});

if (require.main === module) {
    app.listen(config.PORT, () => {
        console.log(`Server is running on http://localhost:${config.PORT}`);
    });
}

// Export the Express app for Serverless Deployment (Vercel)
module.exports = app;
