const img = document.querySelector('#article-img')
const p = document.querySelector("#article-p")

const btn1 = document.querySelector("#btn1")
const btn2 = document.querySelector("#btn2")
const btn3 = document.querySelector("#btn3")

btn1.addEventListener('click', () => openTab(1))
btn2.addEventListener('click', () => openTab(2))
btn3.addEventListener('click', () => openTab(3))


function openTab(tabNumber){
    if (tabNumber === 1) {
        img.src = "img/bang_chang.webp"
        p.textContent = "Bang Chan was born on October 3, 1997 in Seoul, South Korea. He is the leader of the boy group Stray Kids, as well as a producer, vocalist, rapper and dancer."
    } else if (tabNumber === 2) {
        img.src = "img/Changbin.webp"
        p.textContent = "Changbin was born on August 11, 1999 in Yongin, South Korea. He is a rapper and producer of the boy group Stray Kids."
    } else {
        img.src = "img/Han.webp"
        p.textContent = "HAN was born on September 14, 2000 in Incheon, South Korea. He is a rapper, producer and vocalist of the boy group Stray Kids."
    }
}

