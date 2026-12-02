const tasks = {
    1: '<img src="image/joulupukki.jpg" alt="joulupukki" width="500"><br>🎅 Ho ho ho! Joulukuu on täällä! Laita joulumusiikki soimaan 🎁❄️',
    2: <img src="image/joulu.jpg" alt="joulu" width="500"><br>🎅 Kerro yksi hauska joulumuisto! 🎄',
    3: '<img src="image/joulumeme.jpg" alt="joulumeme" width="500"><br>Kun luulet että joululoma alkaa huomenna mutta opettaja antaa vielä yhden projektin 😂',
    4: '<img src="image/gepardi.jpg" alt="gepardi" width="500"><br>Tänään vietetään kansainvälistä gepardipäivää! 🐆 Gepardi on maailman nopein maaeläin.',
    5: '<img src="image/depressed.png" alt="Musta kissa joulutunnelmissa" width="500"><br>Kun opettaja sanoo, että joululomaan on vielä kolme viikkoa.',
    6: 'Juo enemmän vettä 💧',
    7: '<img src="image/kakku.jpg" alt="kakku" width="500"><br>🎉 Rey ja Amritin syntymäpäivä! Paljon onnea! 🎂',
    8: '<img src="image/jouluruoka.jpg" alt="jouluruoka" width="500"><br>🍽️ Keksi oma jouluruoka! Kerro sen nimi ja ainekset!',
    9: '<img src="image/enkeli.jpg" alt="enkeli" width="500"><br>❄️ Haaste! Mene ulos ja tee yksi lumienkeli tai hyppää kolme kertaa hankeen! 😆',
    10: '<img src="image/nobel.jpg" alt="nobel" width="500"><br>Nobelin päivä. 10.12. on Alfred Nobelin kuolinpäivä, jolloin jaetaan vuoden Nobel-palkinnot.',
    11: '<img src="image/excited.png" alt="Innostunut kissa joulutunnelmissa" width="500"><br>En odota joulua yhtään.<br><strong>Minä 1. joulukuuta klo 00.01</strong>',
    12: 'Pidä pieni tauko ☕',
    13: '<img src="image/homealone.jpg" alt="homealone" width="500"><br>🎬 Jouluelokuvahaaste: valitse jouluelokuva, tee herkkuja ja vietä rento leffailta!',
    14: '<img src="image/joulukirje.jpg" alt="joulukirje" width="500"><br>💌 Kirjoita käsin kirje tai joulutervehdys jollekulle!',
    15: '<img src="image/rovaniemi.jpg" alt="rovaniemi" width="500"><br>🎄 Tiesitkö? Suomessa joulupukin virallinen kotipaikka on Rovaniemi, ja siellä käy joka vuosi tuhansia vierailijoita ympäri maailmaa!',
    16: 'Pulma: 4 × 4?<br><input type="text" id="pulmaVastaus"><button onclick="tarkistaPulma()">Tarkista</button><div id="pulmaTulos"></div>',
    17: 'Venytä vartaloasi rauhallisesti 2 minuuttia 🧘',
    18: 'Piirrä jotain jouluista 🎨',
    19: '<img src="image/piparkakku.jpg" alt="piparkakku" width="500"><br>🍪 Leivo jotain hyvää!',
    20: '<img src="image/unelmat.jpg" alt="unelmat" width="500"><br>✨ Kirjoita 3 unelmaa tai tavoitetta vuodelle 2027!',
    21: '<img src="image/poro.jpg" alt="poro" width="500"><br>🦌 Tiesitkö? Joulupukin porojen nimet ovat Rudolf, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner ja Blitzen!',
    22: '<img src="image/Talvipaivanseisaus.jpg" alt="Talvipaivanseisaus" width="500"><br>Talvipäivänseisaus on pohjoisella pallonpuoliskolla vuoden pimein päivä. Eli vuoden lyhin päivä ja pisin yö.',
    23: '<div class="eve-preview"><span class="eve-sleigh" aria-hidden="true">🎅🛷🦌</span><span class="eve-gift" aria-hidden="true">🎁</span><span class="eve-text">Huomenna! Älä kurki vielä 😏</span></div>',
    24: 'Hyvää joulua! 🎅🎄'
};

const doors = document.querySelectorAll(".door");
const message = document.getElementById("message");

doors.forEach((door) => {
    door.addEventListener("click", () => {
        const number = door.textContent.trim();

        door.classList.add("open");
        message.innerHTML = tasks[number];

        door.innerHTML = "🎁";
    });
});
