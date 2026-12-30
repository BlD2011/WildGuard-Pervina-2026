
// Add your real photos here, e.g. {hero:'photos/leopard.jpg', 'Red panda':'data:image/jpeg;base64,...'}
// Photos: change a path here to swap a picture
const PHOTOS = {
    "hero": "images/hero.webp",
    "band": "images/band.png",
    "Orangutan": "images/orangutan.webp",
    "White rhinoceros": "images/white-rhinoceros.webp",
    "Axolotl": "images/axolotl.webp",
    "Mountain gorilla": "images/mountain-gorilla.webp",
    "Egyptian vulture": "images/egyptian-vulture.webp",
    "Balkan lynx": "images/balkan-lynx.webp",
    "Ring-tailed lemur": "images/ring-tailed-lemur.webp",
    "Hyacinth macaw": "images/hyacinth-macaw.webp",
    "Florida manatee": "images/florida-manatee.webp",
    "Red panda": "images/red-panda.webp",
    "Jaguar": "images/jaguar.webp",
    "Panther chameleon": "images/panther-chameleon.webp",
    "Sea otter": "images/sea-otter.webp",
    "Giant panda": "images/pandaaa.webp",
    "Mountain bongo": "images/mountain-bongo.webp",
    "African savanna elephant": "images/african-savanna-elephant.webp",
    "logo":"images/logo.webp",
    "Hawksbill sea turtle":"images/SeaTurtle.webp",
    "Tasmanian devil":"images/images.jpg",
    "Emperor penguin":"images/pen.jpg",
    "Antarctic fur seal":"images/seal.png",

};

// Animated card art, by animal name
const CARDART = {
    "African savanna elephant": "card-art/elp1.png",
    "Orangutan": "card-art/oran1.png",
    "White rhinoceros": "card-art/Rhino1.png",
    "Axolotl": "card-art/axol1.png",
    "Mountain gorilla": "card-art/gor1.png",
    "Egyptian vulture": "card-art/vult1.png",
    "Balkan lynx": "card-art/lynx1.png",
    "Hyacinth macaw": "card-art/mac1.png",
    "Florida manatee": "card-art/mant1.png",
    "Red panda": "card-art/red1.png",
    "Jaguar": "card-art/jag1.png",
    "Hawksbill sea turtle": "card-art/tur1.png",
    "Tasmanian devil": "card-art/Ts1.png",
    "Emperor penguin": "card-art/pen1.png",
    "Antarctic fur seal": "card-art/ant1.png"
};

const CR = 'Critically Endangered',
    EN = 'Endangered';

// [name, status, latitude, longitude, home, main threat]
const VU = 'Vulnerable',
    NT = 'Near Threatened';

const DATA = {
    Africa: [
        ['Mountain gorilla', EN, -1.4, 29.6, 'Highland forests of the Virungas and Bwindi.', 'Habitat pressure and disease'],
        ['African savanna elephant', EN, -2.6, 37.3, 'Savannas of eastern and southern Africa.', 'Poaching and habitat loss']
    ],

    Asia: [
        ['Red panda', EN, 28, 87, 'Mountain forests of the eastern Himalayas and southwest China.', 'Forest loss and poaching'],
        ['Orangutan', CR, 0, 113, 'Rainforests of Borneo and Sumatra.', 'Forest clearing']
    ],

    Europe: [
        ['Balkan lynx', CR, 41.6, 20.7, 'Mountain forests of North Macedonia and Albania.', 'Illegal killing and loss of prey'],
        ['Egyptian vulture', EN, 41.4, 25.7, 'Cliffs and open country, including the Balkans.', 'Poisoning']
    ],

    'North America': [
        ['Axolotl', CR, 19.3, -99.1, 'The canals of Xochimilco in Mexico City.', 'Water pollution and introduced fish'],
        ['Florida manatee', EN, 28, -81, 'Warm rivers and coasts of Florida.', 'Boat strikes and loss of seagrass']
    ],

    'South America': [
        ['Jaguar', NT, -4, -63, 'Rainforests and wetlands, especially the Amazon.', 'Habitat loss and conflict with people'],
        ['Hyacinth macaw', VU, -18, -57, 'The Pantanal and nearby savannas of Brazil.', 'Habitat loss and the pet trade']
    ],

    Oceania: [
        ['Hawksbill sea turtle', CR, -15, 146, 'Coral reefs, including the Great Barrier Reef.', 'Shell trade and bycatch'],
        ['Tasmanian devil', EN, -42, 146.6, 'The island of Tasmania.', 'A contagious facial cancer']
    ],

    Antarctica: [
        ['Emperor penguin', EN, null, null, 'Sea ice around the Antarctic coast.', 'Sea ice loss from climate change'],
        ['Antarctic fur seal', EN, null, null, 'Sub-Antarctic islands and the Southern Ocean.', 'Falling food supply in warming seas']
    ]
};

const $ = s => document.querySelector(s);

const view = {
    Asia: [25, 100, 2],
    Africa: [0, 20, 2.3],
    Europe: [49, 14, 3.5],
    'North America': [42, -100, 2],
    'South America': [-18, -62, 2.2],
    Oceania: [-30, 150, 2.5]
};

let map, region = 'Africa';

const LOGO = 'images/logo.webp';

const logos = () =>
    document.querySelectorAll('img[data-logo]').forEach(i => i.src = LOGO);

function fill(el) {
    const k = el.dataset.key;
    const src = PHOTOS[k];

    el.innerHTML = src
        ? `<img src="${src}" alt="${k}">`
        : `<span>Photo: ${k}</span>`;
}

function show(i) {
    const [n, s, , , home, threat] = DATA[region][i];

    [...$('#list').children].forEach((b, j) =>
        b.setAttribute('aria-current', i === j)
    );

    $('#detail').innerHTML = `
        <div class="photo" data-key="${n}"></div>

        <div>
            <h3>${n}</h3>
            <span class="status">${s}</span>
            <p>${home}</p>
            <p><strong>Main threat:</strong> ${threat}.</p>
            <br>
            <button class="btn">Get this card for €4.00</button>
        </div>

        <div class="card">
            <div class="art">
                ${
                    CARDART[n]
                        ? `<img src="${CARDART[n]}" alt="Animated ${n}">`
                        : `<span>Animated ${n} goes here</span>`
                }
            </div>

            <footer>
                <div>
                    <h3>${n}</h3>
                    <small>
                        <img data-logo src="images/logo.webp" alt="" width="28" height="28">
                        WildGuard card
                    </small>
                </div>

                <div class="qr" title="Your unique QR code">QR</div>
            </footer>
        </div>
    `;

    $('#detail').querySelectorAll('.photo').forEach(fill);

    logos();
    translate();

    $('#detail .btn').onclick = () => {
        $('#buytitle').textContent = n + ' card, €4.00';
        translate();
        $('#buy').showModal();
    };
}

function draw() {
    if (!window.jsVectorMap) {
        $('#map').textContent =
            'The map could not load. Use the list to explore.';
        return;
    }

    if (map) map.destroy();

    $('#map').innerHTML = '';

    const rows = DATA[region]
        .map((a, i) => [a, i])
        .filter(([a]) => a[2] !== null);

    map = new jsVectorMap({
        selector: '#map',
        map: 'world',
        zoomButtons: false,
        zoomOnScroll: false,

        regionStyle: {
            initial: {
                fill: '#244B35',
                fillOpacity: .75,
                stroke: '#F3EFE3',
                strokeWidth: .4
            },

            hover: {
                fillOpacity: 1
            }
        },

        markers: rows.map(([a]) => ({
            name: tr(a[0]),
            coords: [a[2], a[3]]
        })),

        markerStyle: {
            initial: {
                fill: '#C4774D',
                stroke: '#F3EFE3',
                strokeWidth: 2,
                r: 7
            },

            hover: {
                fill: '#C4774D',
                r: 10
            }
        },

        onMarkerClick: (e, k) => show(rows[k][1])
    });

    const v = view[region];

    if (v) {
        map.setFocus({
            coords: [v[0], v[1]],
            scale: v[2],
            animate: false
        });
    }
}

function pick(r) {
    region = r;

    [...$('#tabs').children].forEach(b =>
        b.setAttribute('aria-pressed', b.dataset.r === r)
    );

    $('#list').innerHTML = DATA[r]
        .map(a => `
            <button>
                <strong>${a[0]}</strong>
                <small>${a[1]}</small>
            </button>
        `)
        .join('');

    [...$('#list').children].forEach((b, i) =>
        b.onclick = () => show(i)
    );

    $('#mapnote').textContent =
        r === 'Antarctica'
            ? 'Antarctica lies beyond the southern edge of this map. Choose its animals from the list.'
            : '';

    try { draw(); } catch (e) { console.error('Map error:', e); }
    show(0);
}

Object.keys(DATA).forEach(r => {
    const b = document.createElement('button');

    b.textContent = r;
    b.dataset.r = r;
    b.onclick = () => pick(r);

    $('#tabs').append(b);
});

[
    ['Sea otter', EN],
    ['Mountain bongo', 'Mountain form: ' + CR],
    ['Ring-tailed lemur', EN],
    ['Giant panda', VU],
    ['White rhinoceros', NT],
    ['Panther chameleon', 'Least Concern']
].forEach(([k, s]) => {
    const f = document.createElement('figure');

    f.innerHTML = `
        <img src="${PHOTOS[k]}" alt="${k}" loading="lazy">

        <figcaption>
            <b>${k}</b>
            <br>
            ${s}
        </figcaption>
    `;

    $('#gallery').append(f);
});

$('.hero').style.setProperty('--bg', `url(${PHOTOS.hero})`);
fill($('.band'));

const I18N = {
    "World map": ["Карта на светот", "Harta e botës", "Weltkarte"],
    "Gallery": ["Галерија", "Galeria", "Galerie"],
    "How cards work": ["Како функционираат картичките", "Si funksionojnë kartat", "So funktionieren die Karten"],
    "Mission": ["Мисија", "Misioni", "Mission"],
    "Choose an animal": ["Изберете животно", "Zgjidhni një kafshë", "Tier auswählen"],
    "Main": ["Главно мени", "Menyja kryesore", "Hauptmenü"],

    "Meet the wild lives worth protecting": [
        "Запознајте ги дивите животни што вреди да ги заштитиме",
        "Njihuni me kafshët e egra që ia vlen t’i mbrojmë",
        "Lerne die Wildtiere kennen, die unseren Schutz verdienen"
    ],

    "Explore endangered animals where they really live, learn what threatens them, and choose one to stand beside.": [
        "Истражете ги загрозените животни таму каде што навистина живеат, дознајте што ги загрозува и изберете едно што ќе го поддржите.",
        "Eksploroni kafshët e rrezikuara aty ku jetojnë vërtet, mësoni çfarë i kërcënon dhe zgjidhni një për ta mbështetur.",
        "Entdecke bedrohte Tiere dort, wo sie wirklich leben, erfahre, was sie gefährdet, und wähle eines aus, das du unterstützen möchtest."
    ],

    "Explore the world map": ["Истражете ја картата на светот", "Eksploroni hartën e botës", "Weltkarte erkunden"],
    "Where do they live?": ["Каде живеат?", "Ku jetojnë?", "Wo leben sie?"],

    "Pick a continent, then choose an animal from the map or the list.": [
        "Изберете континент, а потоа животно од картата или од списокот.",
        "Zgjidhni një kontinent, pastaj një kafshë nga harta ose nga lista.",
        "Wähle einen Kontinent und dann ein Tier auf der Karte oder in der Liste."
    ],

    "World map of endangered animals": [
        "Карта на светот со загрозени животни",
        "Harta botërore e kafshëve të rrezikuara",
        "Weltkarte bedrohter Tiere"
    ],

    "Antarctica lies beyond the southern edge of this map. Choose its animals from the list.": [
        "Антарктикот се наоѓа под јужниот раб на оваа карта. Изберете ги неговите животни од списокот.",
        "Antarktida ndodhet përtej skajit jugor të kësaj harte. Zgjidhni kafshët e saj nga lista.",
        "Die Antarktis liegt jenseits des südlichen Kartenrands. Wähle ihre Tiere aus der Liste."
    ],

    "The map could not load. Use the list to explore.": [
        "Картата не можеше да се вчита. Користете го списокот.",
        "Harta nuk u ngarkua. Përdorni listën.",
        "Die Karte konnte nicht geladen werden. Nutze die Liste."
    ],

    "Africa": ["Африка", "Afrika", "Afrika"],
    "Asia": ["Азија", "Azia", "Asien"],
    "Europe": ["Европа", "Evropa", "Europa"],
    "North America": ["Северна Америка", "Amerika e Veriut", "Nordamerika"],
    "South America": ["Јужна Америка", "Amerika e Jugut", "Südamerika"],
    "Oceania": ["Океанија", "Oqeania", "Ozeanien"],
    "Antarctica": ["Антарктик", "Antarktida", "Antarktis"],

    "Critically Endangered": ["Критично загрозен", "Në rrezik kritik", "Vom Aussterben bedroht"],
    "Endangered": ["Загрозен", "I rrezikuar", "Stark gefährdet"],
    "Vulnerable": ["Ранлив", "I cenueshëm", "Gefährdet"],
    "Near Threatened": ["Речиси загрозен", "Pranë kërcënimit", "Potenziell gefährdet"],
    "Least Concern": ["Најмала загриженост", "Shqetësimi më i vogël", "Nicht gefährdet"],

    "Mountain form: Critically Endangered": [
        "Планинска форма: критично загрозена",
        "Forma malore: në rrezik kritik",
        "Bergform: vom Aussterben bedroht"
    ],

    "Main threat:": ["Главна закана:", "Kërcënimi kryesor:", "Größte Bedrohung:"],
    "Get this card for €4.00": ["Земете ја картичката за 4,00 €", "Merreni këtë kartë për 4,00 €", "Diese Karte für 4,00 € holen"],
    "WildGuard card": ["WildGuard картичка", "Karta WildGuard", "WildGuard-Karte"],
    "Your unique QR code": ["Вашиот уникатен QR-код", "Kodi juaj unik QR", "Dein persönlicher QR-Code"],

    "Mountain gorilla": ["Планинска горила", "Gorilla e malit", "Berggorilla"],
    "African savanna elephant": ["Африкански савански слон", "Elefanti afrikan i savanës", "Afrikanischer Savannenelefant"],
    "Red panda": ["Црвена панда", "Panda e kuqe", "Roter Panda"],
    "Orangutan": ["Орангутан", "Orangutani", "Orang-Utan"],
    "Balkan lynx": ["Балкански рис", "Rrëqebulli i Ballkanit", "Balkanluchs"],
    "Egyptian vulture": ["Египетски мршојадец", "Kali i qyqes", "Schmutzgeier"],
    "Axolotl": ["Аксолотл", "Aksolotli", "Axolotl"],
    "Florida manatee": ["Флоридски манати", "Manati i Floridës", "Florida-Manati"],
    "Jaguar": ["Јагуар", "Jaguari", "Jaguar"],
    "Hyacinth macaw": ["Хијацинтна ара", "Papagalli ara hiacint", "Hyazinth-Ara"],
    "Hawksbill sea turtle": ["Јастребоклуна морска желка", "Breshka detare sqepskifter", "Echte Karettschildkröte"],
    "Tasmanian devil": ["Тасманиски ѓавол", "Djalli i Tasmanisë", "Beutelteufel"],
    "Emperor penguin": ["Царски пингвин", "Pinguini perandor", "Kaiserpinguin"],
    "Antarctic fur seal": ["Антарктичка крзнена фока", "Foka me gëzof e Antarktikut", "Antarktischer Seebär"],
    "Sea otter": ["Морска видра", "Vidra e detit", "Seeotter"],
    "Mountain bongo": ["Планински бонго", "Bongo e malit", "Bergbongo"],
    "Ring-tailed lemur": ["Прстенестоопашест лемур", "Lemuri bishtunazor", "Katta"],
    "Giant panda": ["Џиновска панда", "Panda gjigante", "Großer Panda"],
    "White rhinoceros": ["Бел носорог", "Rinoqeronti i bardhë", "Breitmaulnashorn"],
    "Panther chameleon": ["Пантерски камелеон", "Kameleoni panterë", "Pantherchamäleon"],

    "Highland forests of the Virungas and Bwindi.": [
        "Планинските шуми на Вирунга и Бвинди.",
        "Pyjet malore të Virungës dhe Bwindit.",
        "Bergwälder der Virunga-Berge und von Bwindi."
    ],

    "Habitat pressure and disease": [
        "Притисок врз живеалиштата и болести",
        "Presioni mbi habitatin dhe sëmundjet",
        "Druck auf den Lebensraum und Krankheiten"
    ],

    "Savannas of eastern and southern Africa.": [
        "Саваните на Источна и Јужна Африка.",
        "Savanat e Afrikës Lindore dhe Jugore.",
        "Savannen im östlichen und südlichen Afrika."
    ],

    "Poaching and habitat loss": [
        "Криволов и губење на живеалиштата",
        "Gjuetia e paligjshme dhe humbja e habitatit",
        "Wilderei und Verlust des Lebensraums"
    ],

    "Mountain forests of the eastern Himalayas and southwest China.": [
        "Планинските шуми на источните Хималаи и југозападна Кина.",
        "Pyjet malore të Himalajeve lindore dhe të Kinës jugperëndimore.",
        "Bergwälder im östlichen Himalaya und in Südwestchina."
    ],

    "Forest loss and poaching": [
        "Уништување на шумите и криволов",
        "Humbja e pyjeve dhe gjuetia e paligjshme",
        "Waldverlust und Wilderei"
    ],

    "Rainforests of Borneo and Sumatra.": [
        "Дождовните шуми на Борнео и Суматра.",
        "Pyjet tropikale të Borneos dhe Sumatrës.",
        "Regenwälder auf Borneo und Sumatra."
    ],

    "Forest clearing": ["Сеча на шумите", "Shpyllëzimi", "Rodung der Wälder"],

    "Mountain forests of North Macedonia and Albania.": [
        "Планинските шуми на Северна Македонија и Албанија.",
        "Pyjet malore të Maqedonisë së Veriut dhe Shqipërisë.",
        "Bergwälder in Nordmazedonien und Albanien."
    ],

    "Illegal killing and loss of prey": [
        "Незаконско убивање и намалување на пленот",
        "Vrasja e paligjshme dhe pakësimi i presë",
        "Illegale Tötung und Rückgang der Beutetiere"
    ],

    "Cliffs and open country, including the Balkans.": [
        "Карпи и отворени предели, вклучително и на Балканот.",
        "Shkëmbinj dhe zona të hapura, përfshirë Ballkanin.",
        "Felsklippen und offene Landschaften, auch auf dem Balkan."
    ],

    "Poisoning": ["Труење", "Helmimi", "Vergiftung"],

    "The canals of Xochimilco in Mexico City.": [
        "Каналите на Шочимилко во Мексико Сити.",
        "Kanalet e Xochimilcos në qytetin e Meksikos.",
        "Die Kanäle von Xochimilco in Mexiko-Stadt."
    ],

    "Water pollution and introduced fish": [
        "Загадување на водата и внесени видови риби",
        "Ndotja e ujit dhe peshqit e introduktuar",
        "Wasserverschmutzung und eingeschleppte Fische"
    ],

    "Warm rivers and coasts of Florida.": [
        "Топлите реки и крајбрежја на Флорида.",
        "Lumenjtë dhe brigjet e ngrohta të Floridës.",
        "Warme Flüsse und Küsten Floridas."
    ],

    "Boat strikes and loss of seagrass": [
        "Судири со чамци и исчезнување на морската трева",
        "Përplasjet me anije dhe humbja e barit të detit",
        "Zusammenstöße mit Booten und Verlust von Seegras"
    ],

    "Rainforests and wetlands, especially the Amazon.": [
        "Дождовни шуми и мочуришта, особено во Амазонија.",
        "Pyje tropikale dhe ligatina, veçanërisht në Amazonë.",
        "Regenwälder und Feuchtgebiete, vor allem im Amazonasgebiet."
    ],

    "Habitat loss and conflict with people": [
        "Губење на живеалиштата и конфликт со луѓето",
        "Humbja e habitatit dhe konflikti me njerëzit",
        "Lebensraumverlust und Konflikte mit Menschen"
    ],

    "The Pantanal and nearby savannas of Brazil.": [
        "Пантанал и блиските савани во Бразил.",
        "Pantanali dhe savanat përreth në Brazil.",
        "Das Pantanal und die nahen Savannen Brasiliens."
    ],

    "Habitat loss and the pet trade": [
        "Губење на живеалиштата и трговија со миленици",
        "Humbja e habitatit dhe tregtia e kafshëve shtëpiake",
        "Lebensraumverlust und Heimtierhandel"
    ],

    "Coral reefs, including the Great Barrier Reef.": [
        "Корални гребени, вклучително и Големиот корален гребен.",
        "Shkëmbinj koralorë, përfshirë Barrierën e Madhe Koralore.",
        "Korallenriffe, darunter das Great Barrier Reef."
    ],

    "Shell trade and bycatch": [
        "Трговија со оклопи и случаен улов",
        "Tregtia e guaskave dhe kapja aksidentale",
        "Handel mit Schildpatt und Beifang"
    ],

    "The island of Tasmania.": [
        "Островот Тасманија.",
        "Ishulli i Tasmanisë.",
        "Die Insel Tasmanien."
    ],

    "A contagious facial cancer": [
        "Заразен тумор на лицето",
        "Një kancer ngjitës i fytyrës",
        "Ein ansteckender Gesichtstumor"
    ],

    "Sea ice around the Antarctic coast.": [
        "Морскиот мраз околу брегот на Антарктикот.",
        "Akulli detar përreth bregut të Antarktidës.",
        "Das Meereis rund um die antarktische Küste."
    ],

    "Sea ice loss from climate change": [
        "Топење на морскиот мраз поради климатските промени",
        "Humbja e akullit detar nga ndryshimet klimatike",
        "Verlust des Meereises durch den Klimawandel"
    ],

    "Sub-Antarctic islands and the Southern Ocean.": [
        "Субантарктичките острови и Јужниот Океан.",
        "Ishujt subantarktikë dhe Oqeani Jugor.",
        "Subantarktische Inseln und der Südliche Ozean."
    ],

    "Falling food supply in warming seas": [
        "Сè помалку храна во морињата што се затоплуваат",
        "Pakësimi i ushqimit në detet që po ngrohen",
        "Schwindende Nahrung in sich erwärmenden Meeren"
    ],

    "Out in the wild": ["Во дивината", "Në natyrë të egër", "In der Wildnis"],

    "More of the lives that share our planet.": [
        "Уште животни со кои ја делиме нашата планета.",
        "Më shumë krijesa me të cilat ndajmë planetin.",
        "Noch mehr Lebewesen, die unseren Planeten mit uns teilen."
    ],

    "From one card to a living discovery": [
        "Од една картичка до живо откритие",
        "Nga një kartë te një zbulim i gjallë",
        "Von der Karte zur lebendigen Entdeckung"
    ],

    "Get your card": ["Добијте ја картичката", "Merrni kartën tuaj", "Hol dir deine Karte"],

    "Choose an animal. Its €4.00 digital card arrives by email.": [
        "Изберете животно. Неговата дигитална картичка од 4,00 € пристигнува по е-пошта.",
        "Zgjidhni një kafshë. Karta e saj digjitale prej 4,00 € vjen me email.",
        "Wähle ein Tier. Seine digitale Karte für 4,00 € kommt per E-Mail."
    ],

    "Scan the code": ["Скенирајте го кодот", "Skanoni kodin", "Scanne den Code"],

    "Each card carries its own QR code for the WildGuard app.": [
        "Секоја картичка има свој QR-код за апликацијата WildGuard.",
        "Çdo kartë ka kodin e vet QR për aplikacionin WildGuard.",
        "Jede Karte hat ihren eigenen QR-Code für die WildGuard-App."
    ],

    "Discover your animal": ["Откријте го вашето животно", "Zbuloni kafshën tuaj", "Entdecke dein Tier"],

    "Unlock the virtual animal, interact with it and learn about its world.": [
        "Отклучете го виртуелното животно, дружете се со него и запознајте го неговиот свет.",
        "Zhbllokoni kafshën virtuale, ndërveproni me të dhe mësoni për botën e saj.",
        "Schalte das virtuelle Tier frei, interagiere mit ihm und erfahre mehr über seine Welt."
    ],

    "Our mission": ["Нашата мисија", "Misioni ynë", "Unsere Mission"],

    "WildGuard exists to bring people closer to the endangered animals that share our planet. It is easier to care about protecting an animal once you know where it lives, how it survives and what puts it at risk.": [
        "WildGuard постои за да ги доближи луѓето до загрозените животни со кои ја делиме нашата планета. Полесно е да се грижите за заштитата на едно животно кога знаете каде живее, како опстанува и што го загрозува.",
        "WildGuard ekziston për t’i afruar njerëzit me kafshët e rrezikuara me të cilat ndajmë planetin. Është më e lehtë të kujdesesh për mbrojtjen e një kafshe kur e di ku jeton, si mbijeton dhe çfarë e rrezikon.",
        "WildGuard will Menschen den bedrohten Tieren näherbringen, mit denen wir unseren Planeten teilen. Der Schutz eines Tieres liegt einem eher am Herzen, wenn man weiß, wo es lebt, wie es überlebt und was es gefährdet."
    ],

    "That is why we start with a map. Explore a continent, meet the animals that naturally live there and choose the one you want to discover. Your virtual card and its QR code open the way to that animal in the WildGuard app.": [
        "Затоа започнуваме со карта. Истражете континент, запознајте ги животните што природно живеат таму и изберете го она што сакате да го откриете. Вашата виртуелна картичка и нејзиниот QR-код го отвораат патот до тоа животно во апликацијата WildGuard.",
        "Prandaj fillojmë me një hartë. Eksploroni një kontinent, njihuni me kafshët që jetojnë natyrshëm atje dhe zgjidhni atë që dëshironi të zbuloni. Karta juaj virtuale dhe kodi i saj QR hapin rrugën drejt asaj kafshe në aplikacionin WildGuard.",
        "Deshalb beginnen wir mit einer Karte. Erkunde einen Kontinent, lerne die Tiere kennen, die dort natürlich vorkommen, und wähle das aus, das du entdecken möchtest. Deine virtuelle Karte und ihr QR-Code führen dich in der WildGuard-App zu diesem Tier."
    ],

    "Protecting wildlife also means protecting homes: forests, rivers, oceans, grasslands and ice. When a habitat is healthy, many other species that live there benefit too.": [
        "Заштитата на дивиот свет значи и заштита на домовите: шумите, реките, океаните, тревните предели и мразот. Кога едно живеалиште е здраво, корист имаат и многу други видови што живеат таму.",
        "Të mbrosh jetën e egër do të thotë të mbrosh edhe shtëpitë e saj: pyjet, lumenjtë, oqeanet, kullotat dhe akullin. Kur një habitat është i shëndetshëm, përfitojnë edhe shumë specie të tjera që jetojnë atje.",
        "Wildtiere zu schützen heißt auch, ihr Zuhause zu schützen: Wälder, Flüsse, Ozeane, Grasland und Eis. Ist ein Lebensraum gesund, profitieren auch viele andere Arten, die dort leben."
    ],

    "WildGuard is more than a collection. It brings technology and education together so that curiosity can grow into care, and care into action.": [
        "WildGuard е повеќе од колекција. Ги спојува технологијата и образованието, за љубопитноста да прерасне во грижа, а грижата во дела.",
        "WildGuard është më shumë se një koleksion. Ai bashkon teknologjinë dhe edukimin, që kureshtja të kthehet në kujdes dhe kujdesi në veprim.",
        "WildGuard ist mehr als eine Sammlung. Es verbindet Technologie und Bildung, damit aus Neugier Fürsorge wird und aus Fürsorge Handeln."
    ],

    "Pervina WildGuard logo": ["Лого на Pervina WildGuard", "Logoja e Pervina WildGuard", "Logo von Pervina WildGuard"],

    "What we work towards": ["Кон што се стремиме", "Çfarë synojmë", "Unsere Ziele"],

    "Raise awareness about endangered species.": [
        "Подигање на свеста за загрозените видови.",
        "Të rrisim ndërgjegjësimin për speciet e rrezikuara.",
        "Das Bewusstsein für bedrohte Arten stärken."
    ],

    "Teach people about wildlife and biodiversity.": [
        "Едукација за дивиот свет и биодиверзитетот.",
        "T’i edukojmë njerëzit për jetën e egër dhe biodiversitetin.",
        "Wissen über Wildtiere und Artenvielfalt vermitteln."
    ],

    "Encourage involvement in conservation.": [
        "Поттикнување на вклученоста во заштитата на природата.",
        "Të nxisim përfshirjen në ruajtjen e natyrës.",
        "Zum Mitmachen im Naturschutz ermutigen."
    ],

    "Promote the protection of animals and their natural habitats.": [
        "Промовирање на заштитата на животните и нивните природни живеалишта.",
        "Të promovojmë mbrojtjen e kafshëve dhe habitateve të tyre natyrore.",
        "Den Schutz der Tiere und ihrer natürlichen Lebensräume fördern."
    ],

    "Pervina | WildGuard. Protect wildlife. Conservation statuses follow the IUCN Red List.": [
        "Pervina | WildGuard. Заштитете го дивиот свет. Статусите на загрозеност се според Црвената листа на IUCN.",
        "Pervina | WildGuard. Mbroni jetën e egër. Statuset e ruajtjes ndjekin Listën e Kuqe të IUCN-së.",
        "Pervina | WildGuard. Wildtiere schützen. Die Gefährdungsstufen folgen der Roten Liste der IUCN."
    ],

    "Card sales aren’t open yet, so nothing will be charged and no details are collected.": [
        "Продажбата на картички сè уште не е отворена, па ништо нема да ви биде наплатено и не се собираат податоци.",
        "Shitja e kartave ende nuk është hapur, prandaj nuk do t’ju tarifohet asgjë dhe nuk mblidhen të dhëna.",
        "Der Kartenverkauf ist noch nicht gestartet. Es wird nichts berechnet und es werden keine Daten erhoben."
    ],

    "Back to the animals": ["Назад кон животните", "Kthehu te kafshët", "Zurück zu den Tieren"],

    "Pervina | WildGuard – Protect Wildlife": [
        "Pervina | WildGuard – Заштитете го дивиот свет",
        "Pervina | WildGuard – Mbroni jetën e egër",
        "Pervina | WildGuard – Wildtiere schützen"
    ]
};

let lang = 'en';

const originals = new WeakMap();

function tr(s) {
    if (lang === 'en') return s;

    const i = {
        mk: 0,
        sq: 1,
        de: 2
    }[lang];

    if (I18N[s]) return I18N[s][i];

    let m;

    if (m = s.match(/^Animated (.+) goes here$/)) {
        return [
            `Овде доаѓа анимацијата: ${tr(m[1])}`,
            `Këtu vjen animacioni: ${tr(m[1])}`,
            `Hier folgt die Animation: ${tr(m[1])}`
        ][i];
    }

    if (m = s.match(/^(.+) card, €4\.00$/)) {
        return [
            `Картичка: ${tr(m[1])}, 4,00 €`,
            `Karta: ${tr(m[1])}, 4,00 €`,
            `Karte: ${tr(m[1])}, 4,00 €`
        ][i];
    }

    if (s.endsWith('.') && I18N[s.slice(0, -1)]) {
        return I18N[s.slice(0, -1)][i] + '.';
    }

    return s;
}

function swap(node, key, value) {
    let o = originals.get(node);

    if (!o) {
        originals.set(node, o = {});
    }

    o[key] ??= value;

    const t = o[key].trim();

    return t
        ? o[key].replace(t, () => tr(t))
        : o[key];
}

function translate() {
    const w = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let n;

    while (n = w.nextNode()) {
        if (!n.parentElement.closest('script,style,select')) {
            n.nodeValue = swap(n, 'text', n.nodeValue);
        }
    }

    document
        .querySelectorAll('[aria-label]:not(select),[title],img[alt]')
        .forEach(el => {
            ['aria-label', 'title', 'alt'].forEach(a => {
                const v = el.getAttribute(a);

                if (v) {
                    el.setAttribute(a, swap(el, a, v));
                }
            });
        });

    document.title = tr('Pervina | WildGuard – Protect Wildlife');
    document.documentElement.lang = lang;
}

function setLang(l) {
    lang = l;
    $('#lang').value = l;

    try {
        localStorage.setItem('lang', l);
    } catch (e) {}

    pick(region);
}

$('#lang').onchange = e => setLang(e.target.value);

let saved = 'en';

try {
    saved = localStorage.getItem('lang') || 'en';
} catch (e) {}

setLang(
    ['en', 'mk', 'sq', 'de'].includes(saved)
        ? saved
        : 'en'
);

addEventListener('resize', () => map && map.updateSize());
