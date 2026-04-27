require('dotenv').config();

const express = require('express');
const methodOverride = require('method-override');

const clientesRoutes = require('./routes/clientesRoutes');
const serviciosRoutes = require('./routes/serviciosRoutes');
const proyectosRoutes = require('./routes/proyectosRoutes');
const pagosRoutes = require('./routes/pagosRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const {
  getDashboardStats,
} = require('./controllers/dashboardController');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', getDashboardStats);

app.use('/clientes', clientesRoutes);
app.use('/servicios', serviciosRoutes);
app.use('/proyectos', proyectosRoutes);
app.use('/pagos', pagosRoutes);
app.use('/usuarios', usuariosRoutes);

app.use((req, res) => {
  res.status(404).render('error/404', {
    pageTitle: 'Página no encontrada',
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error/500', {
    pageTitle: 'Error interno',
    errorMessage:
      'Ocurrió un problema al procesar la solicitud. Revisa la conexión con MySQL y vuelve a intentarlo.',
  });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
