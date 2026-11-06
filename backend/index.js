const express = require('express');
const UserRouter = require('./routers/userRouter');
const cors = require('cors');

require('./connection');

const app = express();

const port = 5000;

// middleware
app.use(cors({
    origin: ['http://localhost:5000']
}))
app.use(express.json());
app.use('/user', UserRouter);

// endpoint or route
app.get('/', (req, res) => {
    res.send('response from express');
});

app.get('/add', (req, res) => {
    res.send('response from add');
});

// delete
// update

app.listen(port, () => {
    console.log('server started');
});