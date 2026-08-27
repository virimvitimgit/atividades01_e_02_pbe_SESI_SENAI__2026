const express = require('express')
const consultas = require('../dados.json')

const calcularIMC = ()=>{
    consultas.forEach(n=>{
        n.imc = n.altura * n.altura
    })
}

const listarConsultas= (req, resp)=>{ 
    calcularIMC()
    resp.send(consultas)
}

const novaConsulta = (req, resp)=>{
    if(req.body){
        consultas.push(req.body)
        resp.send("Pedido de consulta recebido, em Processamento")
    }else{
    resp.send("Erro ao processar o pedido de consulta")
    }
}

const porta = 3000
const app = express()
app.use(express.urlencoded({extended:true}))

app.post("/", novaConsulta)
app.get("/", listarConsultas)

app.listen(porta,()=>{
    console.log(`Servidor http://127.0.0.1:${porta}`)
    console.log(`Cliente http://127.0.0.1:5500/cliente/`)
})