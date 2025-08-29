const hearts = document.querySelectorAll('.heart') ;

for (let i=0; i<hearts.length; i++) {
    hearts[i].addEventListener('click', () => {
        const counter = document.getElementById('lovecount');

        let number = parseInt(counter.textContent) ;
        number = number +1;
        
        counter.textContent = number; 
    })
}

const calls = document.querySelectorAll(".call") ;
const star = document.getElementById('starcount') ;
const contaidiv = document.getElementById("history");

calls.forEach(call => {
    call.addEventListener('click', () => {
        let coin = parseInt(star.textContent);
        if (coin < 20) {
            alert("Not sufficient coin to make a call.") ;
        }
        else {

            coin = coin - 20;

            star.textContent = coin;


            console.log("hello") ;
            let newdiv = document.createElement("div") ;
            newdiv.classList.add("his-card") ;
    
            let leftdiv = document.createElement("div") ;
            leftdiv.classList.add("left-his") ;
    
            let rightdiv = document.createElement("div");
            rightdiv.classList.add("right-his") ;
    
            let title = document.createElement("p") ;
            title.classList.add("matha") ;
            let parentdiv = call.closest(".card") ;
            title.textContent = parentdiv.querySelector(".big").textContent;
    
            let subtitle = document.createElement("p") ;
            subtitle.classList.add("callu") ;
            subtitle.textContent = parentdiv.querySelector(".phone").textContent;
            
            let time = document.createElement("div") ;
            time.classList.add("rigth-his") ;

            let exattime = document.createElement("p") ;
            exattime.classList.add("seetime");
            exattime.textContent = new Date().toLocaleTimeString();

            time.appendChild(exattime) ;

            leftdiv.appendChild(title);
            leftdiv.appendChild(subtitle) ;
    
            newdiv.appendChild(leftdiv) ;
            contaidiv.appendChild(newdiv) ;
            newdiv.appendChild(time) ;
    
            alert("Making a call to: " + parentdiv.querySelector(".big").textContent + " at " + parentdiv.querySelector(".phone").textContent );
        }
    })
});

const copyme = document.querySelectorAll(".copy");

copyme.forEach(copy => {
    copy.addEventListener('click', ()=> {
        let parentt = copy.closest(".card") ;

        let copydiv = document.querySelector(".copycount");
        let intcopy = parseInt(copydiv.textContent) ;
        intcopy = intcopy + 1;
        copydiv.textContent = intcopy;
        let phn = parentt.querySelector(".phone").textContent;
        navigator.clipboard.writeText(phn).then(() => {
            alert("Text copied!") ;
        }).catch(err => {
            console.log(err) ;
        });
    });
});

let clearbtn = document.getElementById("clear") ;

clearbtn.addEventListener('click', () => {
    let first = contaidiv.firstElementChild;

    while(contaidiv.children.length > 1) {
        contaidiv.removeChild(contaidiv.lastElementChild) ;
    }
})