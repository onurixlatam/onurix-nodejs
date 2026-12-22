// Ejecutar: npm install axios --save
const axios = require('axios').default;

let headers = {
     'accept': 'application/json',
};

let params = {
     'key':'AQUI_SU_KEY',
     'client':'AQUI_SU_CLIENT',
     'id':'AQUI_ID_DEL_ENVIO',//El primer "id" de la respuesta del envio. No es el "id" que esta dentro de "data"
     'limit':50,//Mensajes por pagina, maximo 100
};

async function getMessagesState() {
     do {
          const resp = await axios.get('https://www.onurix.com/api/v1/messages-state',{headers, params});
          console.log(resp.data.messages);
          params.page = resp.data.next_page;
          // Una pagina puede llegar vacia: solo next_page en null indica que no hay mas mensajes.
     } while (params.page !== null);
}

getMessagesState().catch(error=>{
     console.log(error);
});
