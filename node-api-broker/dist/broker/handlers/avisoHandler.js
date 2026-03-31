"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleAvisosMessage = handleAvisosMessage;
/**
 * Handler responsável por processar mensagens do tópico avisos.
 */
async function handleAvisosMessage(payload) {
    console.log("######################################");
    console.log("Mensagem recebida em avisos");
    console.log("Tópico:", payload.topic);
    console.log("Partição:", payload.partition);
    console.log("Offset:", payload.offset);
    console.log("Key:", payload.key);
    console.log("Value:", payload.value);
    console.log("######################################");
}
