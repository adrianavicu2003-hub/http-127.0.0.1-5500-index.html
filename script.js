const buttons = document.querySelectorAll('.heartButton');
const container = document.getElementById('gifContainer');
const message = document.getElementById('loveMessage');

let clickCount = 0;

// Aquí puedes colocar cualquier gif que quieras
// Primer gif: trucha cute
const gifsTrucha = [
    'https://mistergif.com/media/1/trucha-arcoiris-6545.gif'
];

// Segundo gif: cobayas bebés
const gifsCuis = [
    'https://i.gifer.com/GEP.gif'
];

// Función para crear corazones que flotan
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.fontSize = (20 + Math.random() * 20) + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}

// Evento para cada botón
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Lluvia de corazones
        for(let i=0; i<15; i++) {
            setTimeout(createHeart, i * 100);
        }

        // Limpiar gif anterior
        container.innerHTML = '';

        if(clickCount === 0){
            // Primer clic: trucha
            const img = document.createElement('img');
            img.src = gifsTrucha[0]; // https://media.tenor.com/AwzSHYXUt6UAAAAM/salmon.gif
            container.appendChild(img); 
            message.textContent = "¡Yo te amo muchito como la trucha al truchito! >:D ";
        } else if(clickCount === 1){
            // Segundo clic: cobayas bebés
            const img = document.createElement('img'); https://i.gifer.com/GEP.gif
            img.src = gifsCuis[0]; // 
            container.appendChild(img);https://i.gifer.com/GEP.gif
            message.textContent = "¡Yo te amo como un cui a otro cui! :3 wiwiwiwiwi";
        }

        clickCount++;
    });
});
