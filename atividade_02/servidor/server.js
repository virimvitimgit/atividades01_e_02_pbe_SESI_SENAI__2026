const express = require('express')
const clubes = require('../dados.json')

const calcularJogos = ()=>{
    clubes.forEach(c=>{
        c.jogos = c.derrotas + c.vitorias + c.empates
    })
}

const calcularPontos = ()=>{
<<<<<<< HEAD
    clubes.forEach(c=>{
        c.pontos = (c.vitorias * 3) + c.empates
=======
    clubes.forEach(p=>{
        p.pontos = (p.vitorias * 3) + p.empates
>>>>>>> d2cc5f41b87cd3ba5476e3393722e7b11e8d32d0
    })
}

const listarClubes= (req, resp)=>{
    calcularPontos() 
    calcularJogos()
    resp.send(clubes)
}

const novoClube = (req, resp)=>{
    if(req.body){
        clubes.push(req.body)
        resp.send("Pedido de cadastro do Clube em Processamento")
    }else{
    resp.send("Erro ao processar o pedido de cadastro do Clube")
    }
}

const porta = 3000
const app = express()
app.use(express.urlencoded({extended:true}))

app.post("/", novoClube)
app.get("/", listarClubes)

app.listen(porta,()=>{
    console.log(`Servidor http://127.0.0.1:${porta}`)
    console.log(`Cliente http://127.0.0.1:5500/cliente/`)
})
