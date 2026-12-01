// 🕵️ Aquí nacerá el AGENTE RESPUESTA RÁPIDA
// Código de misión: La20SLo10N · Código de agente: RespLAyLO
// Respuesta válida: 'SOS-enviada' · Respuesta inválida: 'SOS-bloqueada'

const CODIGO_MISION = 'La20SLo10N';
const CODIGO_AGENTE = 'RespLAyLO';

function enviarSOS(codigo, nombreClave) {
  if (codigo === undefined) {
    if(nombreClave === CODIGO_AGENTE){
      return `Hola Mundo, Agente ${nombreClave} al habla...`;
    }
    return "Hola Mundo, Agente anónimo al habla...";
  } else if (codigo === CODIGO_MISION) {
    return "SOS-enviada";
  } else {
    return "SOS-bloqueada";
  }
}

module.exports = { enviarSOS };
