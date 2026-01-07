//console.log("helloworld")
//console.log(window.document.body)
//const para=document.getElementById("para")
//console.log(para)
//para.style.background="blue"
//const container=document.getElementsByClassName("container")
//console.log(container)
//container[0].style.background="aqua"
//container[1].style.background="skyblue"
//container[2].style.background="aqua"
//container[3].style.background="lightblue"
//const btn=document.getElementsByTagName("button")
//btn[0].style.background="pink"
//btn[1].style.background="light blue"
//btn[2].style.background="pink"
//btn[3].style.background="light blue"
// document.querySelector("h3").style.background="pink"
// document.querySelector(".box").style.background="purple"

const textVisible=document.getElementById("textVisible")
textVisible.textContent="this is visible content"

const main=document.getElementById("main");
main.innerHTML=`<h1>this is text in divisions</h1>
<p>Lorean ipsum dolor sit amet consectetur adipisicing elit.Earum ut,accusamus eum totam facers veritatis placeat harum minus architecto eius impedit tempora illo numquam aut quae omnis itaque quas iusto!</P>
<img src="../images/flower.jpg" alt="">`

const mainDiv=document.getElementById("mainDiv");
const card=document.createElement("div")
card.innerHTML="<h1>this is the appended text</h1>"
mainDiv.appendChild(card)
card.setAttribute("class","card-class")

const alertBtn=document.querySelector("#alertBtn");
alertBtn.addEventListener('click',()=>{
    const name="sravani"
    alert(`hello ${name}`)
})


<script>
    const cardData = [
        {
            title: "Card One",
            text: "This is the first card.",
            image: "https://picsum.photos/400/200?random=1"
        },
        {
            title: "Card Two",
            text: "This is the second card.",
            image: "https://picsum.photos/400/200?random=2"
        },
        {
            title: "Card Three",
            text: "This is the third card.",
            image: "https://picsum.photos/400/200?random=3"
        },
        {
            title: "Card Four",
            text: "This is the fourth card.",
            image: "https://picsum.photos/400/200?random=4"
        }
    ];

    const container = document.getElementById("cards");

    cardData.forEach(card => {
        const cardDiv = document.createElement("div");
        cardDiv.className = "card";
        cardDiv.innerHTML = `
            <img src="${card.image}" alt="${card.title}">
            <h3>${card.title}</h3>
            <p>${card.text}</p>
        `;

        container.appendChild(cardDiv);
    });
</script>