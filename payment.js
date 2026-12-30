// TEST payments only. Nothing is sent, saved or charged.
(() => {
const MIN = 4, TEST_CARD = '4242424242424242';
const TEXT = {
en:{from:'Get this card from €4.00',how:'Choose an animal. Its digital card costs €4.00 or more and arrives by email.',price:'Your price in euros (minimum 4)',open:'Test payment method',note:'Test mode. Do not enter a real card. Use 4242 4242 4242 4242, any future date and any 3 digits.',email:'Email address',card:'Card number',exp:'Expiry (MM/YY)',cvc:'CVC',pay:'Run test payment',low:'The minimum price is €4.00.',badMail:'Enter a valid email address.',badCard:'Only the test card 4242 4242 4242 4242 works.',badExp:'Enter a future date as MM/YY.',badCvc:'Enter 3 digits.',ok:a=>`Test successful for ${a}. No money was taken and no email was sent.`},
mk:{from:'Земете ја картичката од 4,00 €',how:'Изберете животно. Неговата дигитална картичка чини 4,00 € или повеќе и пристигнува по е-пошта.',price:'Вашата цена во евра (најмалку 4)',open:'Тест за плаќање',note:'Тест режим. Не внесувајте вистинска картичка. Користете 4242 4242 4242 4242, кој било иден датум и кои било 3 цифри.',email:'Адреса на е-пошта',card:'Број на картичка',exp:'Важи до (ММ/ГГ)',cvc:'CVC',pay:'Направи тест плаќање',low:'Минималната цена е 4,00 €.',badMail:'Внесете важечка адреса на е-пошта.',badCard:'Работи само тест картичката 4242 4242 4242 4242.',badExp:'Внесете иден датум во формат ММ/ГГ.',badCvc:'Внесете 3 цифри.',ok:a=>`Тестот за ${a} е успешен. Не се наплатени пари и не е испратена е-пошта.`},
sq:{from:'Merreni kartën duke filluar nga 4,00 €',how:'Zgjidhni një kafshë. Karta e saj digjitale kushton 4,00 € ose më shumë dhe vjen me email.',price:'Çmimi juaj në euro (minimumi 4)',open:'Provo mënyrën e pagesës',note:'Modalitet testimi. Mos shkruani një kartë të vërtetë. Përdorni 4242 4242 4242 4242, çdo datë të ardhshme dhe çfarëdo 3 shifra.',email:'Adresa e emailit',card:'Numri i kartës',exp:'Skadimi (MM/VV)',cvc:'CVC',pay:'Kryej pagesën provë',low:'Çmimi minimal është 4,00 €.',badMail:'Shkruani një adresë emaili të vlefshme.',badCard:'Funksionon vetëm karta e testimit 4242 4242 4242 4242.',badExp:'Shkruani një datë të ardhshme si MM/VV.',badCvc:'Shkruani 3 shifra.',ok:a=>`Testi për ${a} u krye me sukses. Nuk u morën para dhe nuk u dërgua email.`},
de:{from:'Diese Karte ab 4,00 € holen',how:'Wähle ein Tier. Seine digitale Karte kostet 4,00 € oder mehr und kommt per E-Mail.',price:'Dein Preis in Euro (mindestens 4)',open:'Zahlung testen',note:'Testmodus. Gib keine echte Karte ein. Nutze 4242 4242 4242 4242, ein beliebiges zukünftiges Datum und 3 beliebige Ziffern.',email:'E-Mail-Adresse',card:'Kartennummer',exp:'Gültig bis (MM/JJ)',cvc:'CVC',pay:'Testzahlung ausführen',low:'Der Mindestpreis beträgt 4,00 €.',badMail:'Gib eine gültige E-Mail-Adresse ein.',badCard:'Nur die Testkarte 4242 4242 4242 4242 funktioniert.',badExp:'Gib ein zukünftiges Datum als MM/JJ ein.',badCvc:'Gib 3 Ziffern ein.',ok:a=>`Test über ${a} erfolgreich. Es wurde nichts abgebucht und keine E-Mail gesendet.`}};
const t = () => TEXT[document.documentElement.lang] || TEXT.en;
const dialog = document.querySelector('#buy');

document.head.insertAdjacentHTML('beforeend', `<style>
#pay label{display:block;margin:12px 0;font-weight:600}
#pay input{display:block;width:100%;margin-top:4px;padding:10px;font:inherit;color:#244B35;background:#F3EFE3;border:1px solid #244B35;border-radius:8px}
#bubble{margin:16px 0;padding:16px;border:2px solid #C4774D;border-radius:14px}
#buy .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
#msg{font-weight:600}
</style>`);

dialog.querySelector('form').insertAdjacentHTML('beforebegin', `<form id="pay" novalidate>
<label><span data-t="price"></span><input id="price" type="number" min="${MIN}" step="0.01" inputmode="decimal"></label>
<div class="actions"><button type="button" class="btn" id="openTest" data-t="open"></button></div>
<div id="bubble" hidden><p data-t="note"></p>
<label><span data-t="email"></span><input id="mail" type="email" autocomplete="off"></label>
<label><span data-t="card"></span><input id="card" inputmode="numeric" autocomplete="off" maxlength="19"></label>
<label><span data-t="exp"></span><input id="exp" autocomplete="off" maxlength="5"></label>
<label><span data-t="cvc"></span><input id="cvc" inputmode="numeric" autocomplete="off" maxlength="3"></label>
<button class="btn" data-t="pay"></button></div>
<p id="msg" role="status"></p></form>`);

const $ = id => document.getElementById(id);
const form = $('pay');
// put the test button beside "Back to the animals"
form.querySelector('.actions').append(dialog.querySelector('form[method=dialog] .btn'));
dialog.querySelector('form[method=dialog] ').id = 'back';
form.querySelector('.actions .btn:last-child').setAttribute('form', 'back');

const open = dialog.showModal.bind(dialog);
dialog.showModal = () => {
  form.reset(); $('price').value = MIN; $('bubble').hidden = true; $('msg').textContent = '';
  form.querySelectorAll('[data-t]').forEach(el => el.textContent = t()[el.dataset.t]);
  const title = $('buytitle'); title.textContent = title.textContent.replace(/, (€4\.00|4,00 €)$/, '');
  open();
};
dialog.addEventListener('close', () => form.reset());
$('openTest').onclick = () => { $('bubble').hidden = false; $('mail').focus(); };

form.onsubmit = e => {
  e.preventDefault();
  if ($('bubble').hidden) { $('openTest').click(); return; }
  const price = Number($('price').value);
  const [, mm, yy] = $('exp').value.match(/^(0[1-9]|1[0-2])\/(\d\d)$/) || [];
  const error =
    !(price >= MIN) ? 'low' :
    !($('mail').value && $('mail').checkValidity()) ? 'badMail' :
    $('card').value.replace(/\s/g, '') !== TEST_CARD ? 'badCard' :
    !(mm && new Date(2000 + Number(yy), Number(mm)) > new Date()) ? 'badExp' :
    !/^\d{3}$/.test($('cvc').value) ? 'badCvc' : '';
  if (error) { $('msg').textContent = t()[error]; return; }
  form.reset(); $('price').value = price; $('bubble').hidden = true;
  $('msg').textContent = t().ok(price.toFixed(2) + ' €');
};

// update the "€4.00" wording on the page
function rename() {
  const button = document.querySelector('#detail .btn'), how = document.querySelector('#how li p');
  if (button) button.textContent = t().from;
  if (how) how.textContent = t().how;
}
new MutationObserver(rename).observe(document.querySelector('#detail'), {childList: true});
rename();
})();
