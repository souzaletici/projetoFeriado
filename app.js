const express = require('express')
const {Sequelize, DataTypes, Op} = require('sequelize')

const app = express()
app.use(express.json())

const path = require('patch')
app.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname, 'frontend.html'))
})
app.use(express.static(__dirname))


//inicialização 
(async()=>{
    try{
        await sequelize.authenticate();
        await sequelize.sync() //criar a tabela se nao existir
        app.listen(3000, ()=>console.log("Rodando"))
    }catch(e){
        console.log('Erro ao iniciar',e);
        process.exit(1);
    }
})

