const texts =document.querySelector(".text");

window.SpeechRecognition = window.SpeechRecognition ||window.webkitspeechRecognition;

const recognition = new window.SpeechRecognition();
recognition.interimResults = true;


let p = document.createElement("p");

recognition.addEventListener('result',(e) =>{
    const text =Array.from(e.results)
    .map(result => result[0])
    .map(result => result.transcript)
    .join("");

    p.innerText = text;
    texts.appendChild(p);

    if(e.results[0].isFinal){
        if(text.includes("hello")){
            p= document.createElement('p')
            p.classList.add('replay');
            p.innerText= 'Hi';
           texts.appendChild(p);
        }

           if(text.includes("what is your name")|| text.includes("what is your name")){
        if(text.includes("hello"))
            p= document.createElement('p')
            p.classList.add('replay');
            p.innerText= 'my name is Nina, what is your name?';
           texts.appendChild(p);
}
        
        if(text.includes("open my YouTube channel")){
            p= document.createElement('p');
            p.classList.add('replay');
            p.innerText= 'opening Your channel';
           texts.appendChild(p);
           window.open("https://www.youtube.com/@codewithVictoriaNina")
        }
        
         p = document.createElement("p"); }
  console.log(e);

})
 recognition.addEventListener("end",() =>{
    recognition.start();
 })
 recognition.start();



