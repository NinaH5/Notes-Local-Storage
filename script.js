const noteform=document.getElementById("noteform");
const noteinput=document.getElementById("noteinput");
const mainnote= document.getElementById("mainnote");
addednotes=JSON.parse(localStorage.getItem("added")) || [];
noteform.addEventListener("submit", e=>{
    e.preventDefault();
    if (noteinput.value==""){
        alert("Please Enter A Valid Note <3");
    }
    else{
        const notes={
            noteinput: e.target.elements.noted.value,
        };
        addednotes.push(notes);
        localStorage.setItem("added", JSON.stringify(addednotes));
    }
    displaynotes()
    e.target.reset()
});
function displaynotes(){
    const displaynote= document.getElementById("mainnote");
    displaynote.innerHTML="";
    addednotes.forEach(notes =>{
       const nts= document.createElement("li");
       const edit=document.createElement("button");
       const deletebtn= document.createElement("button");
       nts.innerHTML=`<input type="text" value="${notes.noteinput}" readonly>`;
       edit.innerHTML="Edit";
       deletebtn.innerHTML="Delete";
       displaynote.appendChild(nts);
       nts.appendChild(edit);
       nts.appendChild(deletebtn);
       edit.addEventListener("click", e=>{
            const input=nts.querySelector("input");
            input.removeAttribute("readonly");
            input.focus();
            input.addEventListener("blur", e=>{
                input.setAttribute("readonly", true);
                notes.noteinput=e.target.value;
                localStorage.setItem("added", JSON.stringify(addednotes));
                displaynotes()
            })
        });
        deletebtn.addEventListener("click", e=>{
            addednotes=addednotes.filter(n=>n!=notes);
            localStorage.setItem("added", JSON.stringify("addednotes"));
            displaynotes()
        });
    });
};
displaynotes()