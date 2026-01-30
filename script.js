const btajoute = document.getElementById("btajoute");
const tbody = document.querySelector("tbody");
const recherch = document.getElementById("recherch");

btajoute.addEventListener("click", function(event) {
    event.preventDdefault();

const nom = document.querySelector("#nom").value;
const prenome = document.querySelector("#prenome").value;
const telephone = document.querySelector("#telephone").value;
const email = document.querySelector("#email").value;
const motif = document.querySelector("#motif").value;
const datesouhaitée = document.querySelector("#datesouhaitée").value;

if (!nom===""|| !prenome===""|| !telephone===""|| !email==="" || !motif==="" || !datesouhaitée==="" ){
    alert("vous devez remplir tous les champs !");
    return;
}

const tr = document.createElement("tr");
tr.innerhtml = `
<td>${nom}</td>
<td>${prenome}</td>
<td>${telephone}</td>
<td>${email}</td>
<td>${motif}</td>
<td>${datesouhaitée}</td>
<td><button>supprimer</button></td>
`;  
tbody.appendChild (tr);

alert("Demende ajoutée avec succées")
});

tbody.addEventListener("click",function(e){
    if (e.target && e.target.clsslist.contenains("supprimer")){
    const row = e.target.clossest("tr");
    row.remove();
    
    alert("Demende supprimée avec sucées");
    }
  });  
  
 let trouve = false;
 rows.forEach(tr => {
 if (tr.textContent.toLowerCase().includes(entre.value.toLowerCase())) {
  
   tr.style.display = "";
   trouve = true;
  } else {
   tr.style.display = "none";
 }
});

if (!trouve) {
  alert("Aucun résultat trouvé");
 };

