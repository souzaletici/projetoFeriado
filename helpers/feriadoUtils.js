const{Op} = require ('sequelize');

function toISO(d) {
    return new Date(d).toISOString().slice(0,10);
}
function validarDataIso(data){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;
    return toISO(new Date(data))=== data;
}
async function buscarFeriadoPorData(model, data){
    return model.findOne({where:{data} });
}

async function buscarFeriadoPorData(model, data){
    return model.findOne({
        where: {nome: {[Op.substring]: nome}},
        order:[['data', 'ASC']]
    })
}

module.exports ={
    toISO,
    validarDataIso,
    buscarFeriadoPorData,
    buscarFeriadoPorNome
}