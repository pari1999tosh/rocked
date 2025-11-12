
const app = require('./server');
const router = require('./src/router/rockedRoutes.js')
app.get('/heartbeat', (req, res) => {
  res.json({ status: 'ok' });
});

// TODO: implement the base route for the APIs
app.use('/rocked/v1', router);