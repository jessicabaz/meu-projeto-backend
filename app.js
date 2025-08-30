const express = require('express'); // Importa o express no projeto
const app = express(); // Instancia do express

// function 

//  // indentação é o espaço entre a margem e o inicio do codigo
//      retorn 5;
//}

// Arrow function (função de seta)
// const criarServicodr = ()=>{

// }

const PORT = 8081;

// tambem conhecida de função de call back (fornece valor para outras funçoes)
//////////// SEMPRE A ULTIMA LINHA DO CODIGO!
app.listen(PORT, ()=>{
    console.log(`servidor rodando em http://localhost:${PORT}`);
});