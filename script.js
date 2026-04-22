const firebaseConfig = {
  apiKey: "AIzaSyAaY6KC990pW8BCtRNpIlz4P21NQQtkmLA",
  authDomain: "assistente-escolar-83440.firebaseapp.com",
  projectId: "assistente-escolar-83440"
};


firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


let horarios = {};function carregarHorario(turma){
  db.collection("turmas").doc(turma).get()
  .then(doc=>{
    if(doc.exists){
      horarios = doc.data();
    }
  });
}


function msg(texto, tipo){
  let d=document.createElement("div");
  d.className="msg "+tipo;
  d.innerText=texto;
  document.getElementById("chat").appendChild(d);
}

// ENTER
function enter(e){
  if(e.key==="Enter") enviar();
}

// CHAT
async function enviar(){
  let input=document.getElementById("msg");
  let texto=input.value;

  if(!texto) return;

  msg(texto,"user");
  input.value="";

  let respostaSistema = interpretar(texto.toLowerCase());

  if(respostaSistema){
    msg(respostaSistema,"bot");
    return;
  }

  msg("🤖 pensando...","bot");

  try{
    const res = await fetch("http://localhost:3000/chat",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({ pergunta: texto })
    });

    const data = await res.json();

    msg(data.resposta,"bot");

  }catch(e){
    msg("Erro na IA 😢","bot");
  }
}

// RESPOSTA INTELIGENTE
function interpretar(p){
  let hoje=new Date().getDay();
  let dias=["domingo","segunda","terca","quarta","quinta","sexta","sabado"];

  if(p.includes("hoje")){
    return "📚 Aula de hoje: " + (horarios[dias[hoje]] || "não cadastrada");
  }

  if(p.includes("amanha")){
    return "📚 Aula amanhã: " + (horarios[(dias[(hoje+1)%7])] || "não cadastrada");
  }

  return null;
}
