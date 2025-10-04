const express = require('express');
const path = require('path');
const { createServer } = require('http');
const cors = require('cors');

const usersRouter = require('./server/routes/users.router');
const screen1EventsRouter = require('./server/routes/screen1Events.router');
const databaseRouter = require('./server/routes/database.router');
const { initSocketInstance } = require('./server/services/socket.service');

const PORT = 5050;

const app = express();
const httpServer = createServer(app);

app.use(cors());
app.use(express.json());
app.use('/app1', express.static(path.join(__dirname, 'app1')));
app.use('/app2', express.static(path.join(__dirname, 'app2')));
app.use('/database-test', express.static(path.join(__dirname, 'database-test')));

app.use('/', usersRouter);
app.use('/', screen1EventsRouter);
app.use('/api/database', databaseRouter);

initSocketInstance(httpServer);

httpServer.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
