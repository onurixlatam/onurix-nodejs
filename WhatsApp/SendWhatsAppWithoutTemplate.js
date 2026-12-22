// Run: npm install axios --save
const axios = require('axios').default;

const url = 'https://www.onurix.com/api/v1/whatsapp/send/no-template?key=AQUI_SU_SECRET_KEY&client=AQUI_SU_CLIENT_ID&phone-sender-id=AQUI_EL_ID_DEL_NUMERO_DE_TELEFONO_REMITENTE';

const data = {
    "phone": "AQUI_EL_TELEFONO_DESTINO",
    "message": {
        "type" : "text",
        "value": "AQUI_EL_MENSAJE"
    }
};

// Para enviar un archivo, quite los comentarios de este bloque. Tipos: "image", "document", "video" o "audio".
// data.message = {
//     "type": "document",
//     "value": {
//         "link": "AQUI_URL_HTTPS_PUBLICA_DEL_ARCHIVO", // O "meta_media_id" con el ID de un archivo ya subido a Meta, nunca ambos
//         "filename": "AQUI_NOMBRE_DEL_ARCHIVO.pdf", // Solo para "document", donde es obligatorio
//         "caption": "AQUI_TEXTO_QUE_ACOMPANA_AL_ARCHIVO" // Opcional, hasta 1024 caracteres. No aplica a "audio"
//     }
// };

const headers = {
    'Content-Type': 'application/json'
};

axios.post(url, data, { headers })
    .then(resp => {
        console.log(resp.data);
    })
    .catch(error => {
        console.log(error);
    });