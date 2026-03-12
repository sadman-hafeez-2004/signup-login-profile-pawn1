require('dotenv').config();
const app = require('./app');
const PORT = process.env.PORT;
const DBC = require('./config/db.config');

const startServer = () => {
    DBC();
    app.listen(PORT, () => {
        console.log(`server running on http://localhost:${PORT}`);
    })
}
startServer();