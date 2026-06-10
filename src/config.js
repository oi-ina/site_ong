const mysql = require('mysql/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',           
  password: 'T4nG3r1N4',  
  database: 'backup_sxf',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection().then(() => { 
    console.log("Conexão com o banco de dados estabelecida com sucesso!");
})
.catch(() => {
    console.log("Erro ao conectar ao banco de dados.");
})

module.exports = pool;

app.post("/signup", async (req, res) => {  // Add 'async' here
    const data = {
        username: req.body.username,
        password: req.body.password
    };
    // ... rest of code
});