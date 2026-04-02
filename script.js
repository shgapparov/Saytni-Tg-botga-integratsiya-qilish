let ism = document.getElementById('ism')
let familya = document.getElementById('familya')
let raqam = document.getElementById('raqam')
let xabarnoma = document.getElementById('xabar')
let xabarCon = document.querySelector('.xabar-con')
let lengz = raqam.value.length
let token = '8732221995:AAFdwY7Oh3f5550Tl7KMwleRuTgizqcCrWA'
let url = `https://api.telegram.org/bot${token}/sendMessage`
let chatID = 810261329;
function Yubor() {
    if (ism.value == "" || familya.value == "" || raqam.value == "") {
        Xabar('info', "Maydonlarni to'ldiring!")
    }
   
    else {
        let xabar = `
        📩 Yangi ariza👇
        👤 Ism:${ism.value}
        👥 Familya:${familya.value}
        📞 Tel:${raqam.value}
        📄 Fikr:${xabarnoma.value}
    `
        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: chatID,
                text: xabar
            })
        })
            .then(malumot => {
                Xabar('success', 'Muaffaqiyatli yuborildi!')




            })
            .catch(error => {
                Xabar('error', 'Xatolik yuz berdi!')


            })
    }

    ism.value = ''
    familya.value = ''
    raqam.value = ''
    xabarnoma.value = ''
}

function Xabar(type, message) {
    let toast = document.createElement('div')
    toast.classList.add('item', type)
    toast.innerText = message
    xabarCon.appendChild(toast)
    setTimeout(() => {
        toast.style.display = 'none'
    }, 3800);
}

