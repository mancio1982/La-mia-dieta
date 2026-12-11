const data = {
  colazione: {
    title: 'Colazione', note: 'Alterna le proposte. La colazione completa combina una fonte di carboidrati, una di proteine e una di grassi; puoi aggiungere frutta e una bevanda non zuccherata.',
    groups: ['Tutte', 'Esempi completi', 'Altre idee', 'Settimana tipo'],
    items: [
      {group:'Esempi completi', text:'Pane con lievito madre con una delle farciture: 2 cucchiaini di confettura senza zuccheri aggiunti + 1 yogurt; oppure 1 uovo; oppure 1–2 fettine di prosciutto crudo DOP con pomodoro (massimo 2 volte a settimana); oppure 2 cucchiaini di nocciolata con oltre il 45% di nocciole (1 volta a settimana, senza frutta secca). Aggiungi frutta secca oppure 2 cucchiaini di olio EVO.'},
      {group:'Esempi completi', text:'4 biscotti della #dottoressacarla, oppure 2 formelle Weetabix, oppure 4 biscotti al cocco e cacao + 4 mandorle/4 nocciole/1–2 noci + 1 cucchiaino di semi di lino + 2 cucchiaini di semi di chia + 1 yogurt bianco intero.'},
      {group:'Esempi completi', text:'3 pancakes della dottoressa Carla + frutta secca (6 mandorle o 3 noci) + 2 cucchiaini di confettura senza zuccheri aggiunti o nocciolata (in questo caso senza frutta secca).'},
      {group:'Altre idee', text:'Mug cake alla banana + latte o yogurt bianco.'},
      {group:'Altre idee', text:'Mug cake della dottoressa Carla.'},
      {group:'Altre idee', text:'Plumcake della dottoressa Carla + latte o bevanda di soia.'},
      {group:'Altre idee', text:'Pancakes di banana + cioccolato fondente + latte.'},
      {group:'Altre idee', text:'Pancakes della #dottoressacarla + nocciolata Novi.'},
      {group:'Altre idee', text:'Porridge: fiocchi di avena cotti in latte parzialmente scremato e acqua + banana + mandorle o cioccolato fondente.'},
      {group:'Altre idee', text:'Biscotti della #dottoressacarla + latte parzialmente scremato o bevanda di soia.'},
      {group:'Altre idee', text:'Pane integrale + banana + miele + crema di mandorle 100% + latte parzialmente scremato o bevanda di soia.'},
      {group:'Altre idee', text:'Pane o wasa + prosciutto crudo + frutta secca + 1 frutto.'},
      {group:'Altre idee', text:'Pane tostato + uovo strapazzato + noci + frutto.'},
      {group:'Altre idee', text:'Yogurt greco + cereali (fiocchi di avena, riso o farro) + noci.'},
      {group:'Altre idee', text:'Yogurt + cioccolato fondente in scaglie + fette biscottate integrali + frutto.'},
      {group:'Altre idee', text:'Yogurt + pane + olio EVO e pomodorini + frutto.'},
      {group:'Altre idee', text:'Crepes (1 uovo, 80 g farina, 160 ml latte di cocco o mandorla o acqua) + ricotta + frutto.'},
      {group:'Settimana tipo', text:'Pancakes di banana + 1 cubetto di cioccolato fondente.'},
      {group:'Settimana tipo', text:'Yogurt bianco intero dolcificato con 1 cucchiaino di nocciolata (>45% nocciola) + pane e olio + frutta.'},
      {group:'Settimana tipo', text:'Pancakes di banana + 1 cubetto di cioccolato fondente.'},
      {group:'Settimana tipo', text:'Yogurt bianco intero con frutta + pane con 1 cucchiaino di nocciolata (>45% nocciola).'},
      {group:'Settimana tipo', text:'Pane con prosciutto crudo + frutta.'},
      {group:'Settimana tipo', text:'Biscotti o ciambellone + latte + 1 frutto + 2–3 noci (nel giorno di allenamento).'},
      {group:'Settimana tipo', text:'Pancakes della dottoressa Carla + 2 cucchiaini di sciroppo d’acero + frutta.'}
    ]
  },
  spuntino: {
    title:'Spuntino', note:'Il piano indica 2–3 spuntini al giorno e suggerisce di scegliere prima di tutto la frutta. Nei giorni di allenamento puoi prevederne uno prima e uno dopo, se hai fame.',
    groups:['Tutte','Frutta e yogurt','Pane e cereali','Idee salate','Allenamento'], items:[
      {group:'Frutta e yogurt',text:'Frutta fresca, per esempio mirtilli e lamponi + frutta secca oleosa.',tag:'Pre allenamento'},
      {group:'Allenamento',text:'Pancakes della dottoressa Carla + un velo di nocciolata 100%.',tag:'Pre allenamento'},
      {group:'Pane e cereali',text:'Pane con 1 cucchiaino di nocciolata Novi.',tag:'Pre allenamento'},
      {group:'Allenamento',text:'Pop corn + cubetto di parmigiano.',tag:'Pre o post allenamento'},
      {group:'Frutta e yogurt',text:'Frutta fresca + yogurt bianco senza zuccheri aggiunti.',tag:'Pre o post allenamento'},
      {group:'Allenamento',text:'1 pacchetto di crackers di legumi + banana.',tag:'Post allenamento'},
      {group:'Idee salate',text:'Pane con un velo di robiola + finocchi e carotine baby.'},
      {group:'Idee salate',text:'Chips di verdure (ad esempio Veg&Crock Noberasco) + frutta secca oleosa.'},
      {group:'Pane e cereali',text:'Mandarino + pane all’uvetta.'},
      {group:'Pane e cereali',text:'2 crackers norvegesi + mirtilli.'},
      {group:'Pane e cereali',text:'2 gallette di riso al cioccolato + Fruit & Crock Noberasco.'},
      {group:'Frutta e yogurt',text:'Mix di frutta secca disidratata e frutta secca oleosa.'},
      {group:'Pane e cereali',text:'Pizza rossa + piccolo frutto.',tag:'Pre allenamento'},
      {group:'Pane e cereali',text:'Taralli di buona qualità + frutta (anche purea tipo Frullì).'},
      {group:'Pane e cereali',text:'Fruit & Crock + cracker norvegese o fette biscottate.'},
      {group:'Idee salate',text:'Pane e olio con pomodoro e tonno.'},
      {group:'Pane e cereali',text:'Pane con confettura e burro d’arachidi.'},
      {group:'Idee salate',text:'Pane con ricotta e un velo di nocciolata.'},
      {group:'Idee salate',text:'Pinzimonio di verdure + frutta secca oleosa.',tag:'Massimo 1–2 volte a settimana'},
      {group:'Idee salate',text:'Lupini (sciacquare bene).'},
      {group:'Frutta e yogurt',text:'Pane con ricotta senza crema di latte oppure yogurt greco + 2 cucchiaini di confettura senza zuccheri aggiunti.',tag:'Massimo 1–2 volte a settimana · pre allenamento'},
      {group:'Allenamento',text:'1 yogurt + cereali tipo fiocchi di farro.',tag:'Post allenamento'},
      {group:'Pane e cereali',text:'Mandarino + 50 g di pane alle olive.'}
    ]
  }
};
data.pasto1 = {
  title:'Pasto 1', note:'Pranzo e cena si possono scambiare nella stessa giornata. Per questo pasto scegli una fonte per ciascuna colonna: carboidrati + proteine + grassi + verdure. Le quantità e le porzioni sono quelle indicate nel piano.',
  groups:['Tutte','Esempi combinati','Idee con legumi','Idee con formaggi','Idee con carne bianca','Idee con pesce'],
  items:[
    {group:'Esempi combinati',text:'Riso basmati con salmone scottato, porri e carote.'},
    {group:'Esempi combinati',text:'Pasta con vongole e zucchine.'},
    {group:'Esempi combinati',text:'Patate con fagiolini e tonno.'},
    {group:'Esempi combinati',text:'Farro con macinato di carne bianca e dadolata di verdure.'},
    {group:'Esempi combinati',text:'Orzo con calamari e bietole.'},
    {group:'Idee con legumi',text:'Riso basmati con piselli + zucchina e carota crude grattugiate + insalata (rucola e pomodorini).'},
    {group:'Idee con legumi',text:'Pasta di grano saraceno + ragù di lenticchie e verdure.'},
    {group:'Idee con legumi',text:'Insalata di cous cous di farro con fagioli cotti + verdura cotta.'},
    {group:'Idee con legumi',text:'Risotto con piselli cotti + insalata songino e carote.'},
    {group:'Idee con legumi',text:'Frisella + pomodori e cetrioli + cannellini con timo e maggiorana.'},
    {group:'Idee con legumi',text:'Piadina (di riso o farro) + hummus di ceci, cannellini o edamame + insalata.'},
    {group:'Idee con legumi',text:'Quinoa con peperoni grigliati, ceci e olive nere.'},
    {group:'Idee con legumi',text:'Riso basmati + fagioli corona con zucchine in padella + insalata di finocchio e radicchio.'},
    {group:'Idee con formaggi',text:'Riso ai funghi mantecato con Philadelphia light o macinato di tacchino + radicchio e finocchi.'},
    {group:'Idee con formaggi',text:'Pasta di grano saragolla o Senatore Cappelli con sugo di melanzane e ricotta + verdura.'},
    {group:'Idee con formaggi',text:'Orzotto ai funghi mantecato con parmigiano + radicchio e finocchi.'},
    {group:'Idee con carne bianca',text:'Quinoa saltata con melanzane, peperoni, zucchine, sedano e carote + insalata mista con straccetti di pollo.'},
    {group:'Idee con carne bianca',text:'Pasta o polenta integrale con ragù di carne (o pesce, ad esempio sgombro) + insalata.'},
    {group:'Idee con carne bianca',text:'Porridge di avena con radicchio e macinato di tacchino al rosmarino.'},
    {group:'Idee con pesce',text:'Pasta con tonno, zucchine grattugiate e cipolla.'},
    {group:'Idee con pesce',text:'Grano saraceno con zucchine avanzate e gamberi.'},
    {group:'Idee con pesce',text:'Piadina con salmone affumicato selvaggio + rucola o altra insalata.'},
    {group:'Idee con pesce',text:'Pasta di farro con sugo bianco di palombo + insalata verde.'},
    {group:'Idee con pesce',text:'Insalata di spinaci freschi con semi di zucca e funghi freschi, condita con succo d’arancia + risotto con frutti di mare.'},
    {group:'Idee con pesce',text:'Riso nero con gamberi e zucchine + insalata verde.'},
    {group:'Idee con pesce',text:'Orecchiette di grano arso con broccoli, acciughe e olive taggiasche + insalata.'},
    {group:'Idee con pesce',text:'Insalata mista con radicchio e lattuga, semi di lino e semi di zucca + quinoa saltata con verdure e calamari.'},
    {group:'Idee con pesce',text:'Riso rosso con salmone selvaggio e porri + verdura cruda.'}
  ]
};
data.pasto2 = {
  title:'Pasto 2', note:'Pranzo e cena si possono scambiare nella stessa giornata. Scegli una fonte proteica e abbinala a una fonte di carboidrati, una di grassi e verdura cotta (porzione libera); alterna le verdure rispetto all’altro pasto.',
  groups:['Tutte','Settimana tipo','Idee con legumi','Idee con formaggi','Idee con carne bianca','Idee con uova','Idee con pesce'],
  items:[
    {group:'Settimana tipo',text:'Frittata con funghi + carote + mezzo piatto di riso con sugo.'},
    {group:'Settimana tipo',text:'Pasta di ceci o lenticchie con pesto o sugo + pane + finocchio.'},
    {group:'Settimana tipo',text:'Hamburger di pollo e manzo + panino + zucchine grigliate e pomodoro.'},
    {group:'Settimana tipo',text:'Polpette di ricotta con spinaci + pane + finocchio.'},
    {group:'Settimana tipo',text:'Muffin di verdure (peperoni o spinaci) + pane.'},
    {group:'Settimana tipo',text:'Cotolette di ceci e zucca/zucchine + panino.'},
    {group:'Settimana tipo',text:'Uova al sugo + riso + verdura a scelta.'},
    {group:'Settimana tipo',text:'Hummus di legumi + piadina + carote e pomodorini.'},
    {group:'Settimana tipo',text:'Peperoni ripieni di carne oppure medaglioni di tonno e melanzane + farro, orzo o riso con pesto o sugo.'},
    {group:'Settimana tipo',text:'Mozzarella e pomodoro + mezzo piatto di pasta di farro (si può condire con mozzarella e pomodoro).'},
    {group:'Settimana tipo',text:'Pancakes salati con verdure + pane e pomodoro.'},
    {group:'Settimana tipo',text:'Riso con ceci spellati e carote arrostite al forno.'},
    {group:'Settimana tipo',text:'Frittata con bietole + pane + finocchio.'},
    {group:'Settimana tipo',text:'Pasta tipo Legumotti con passato di verdure + crostini di pane e/o riso basmati.'},
    {group:'Settimana tipo',text:'Zucchine ripiene di tonno + patate al forno.'},
    {group:'Settimana tipo',text:'Melanzane tipo pizzetta con mozzarella o ricotta + pane.'},
    {group:'Settimana tipo',text:'Uova in padella + pasta con zucchine.'},
    {group:'Idee con legumi',text:'Frittata di ceci oppure ceci in insalata + verdura cotta + pane.'},
    {group:'Idee con legumi',text:'Fagioli cannellini con spinaci saltati e crostone di pane + olio.'},
    {group:'Idee con legumi',text:'Pasta di ceci o lenticchie con verdura al forno e zeste di limone + patata americana al forno + radicchio e finocchio in insalata.'},
    {group:'Idee con legumi',text:'Insalata di mais cotto con ceci cotti, rucola e pomodorini.'},
    {group:'Idee con legumi',text:'Hummus di ceci con piadina e songino.'},
    {group:'Idee con legumi',text:'Zuppa di legumi e cereali + insalata di finocchio e arancia con semi di lino.'},
    {group:'Idee con legumi',text:'Polpette di cannellini e patate al curry + insalata mista.'},
    {group:'Idee con legumi',text:'Fagioli corona + tonno + pane + verdura cruda.'},
    {group:'Idee con formaggi',text:'Feta al forno con verdure + verdure al forno + pane.'},
    {group:'Idee con formaggi',text:'Ricotta con insalatona mista + pane + olio e 1 cucchiaio di olive.'},
    {group:'Idee con formaggi',text:'Insalata di valeriana e anguria con primo sale + pane.'},
    {group:'Idee con formaggi',text:'Insalata di rucola, pesca e scaglie di parmigiano 30 mesi.'},
    {group:'Idee con formaggi',text:'Bruschetta con ricotta + 1 cucchiaino di paté di olive nere + insalata con avocado.'},
    {group:'Idee con carne bianca',text:'Pollo al curry o alla griglia + verdure avanzate + riso basmati avanzato.'},
    {group:'Idee con carne bianca',text:'Straccetti di pollo con porro, zucchine e patate.'},
    {group:'Idee con carne bianca',text:'Cotoletta di pollo al forno + patate tipo chips + verdura verde cotta a scelta.'},
    {group:'Idee con carne bianca',text:'Polpette di pollo e tacchino con zucchina grattugiata, cotte in sughetto di carote e cipolla + insalata verde con ravanelli.'},
    {group:'Idee con carne bianca',text:'Insalata di cetriolo e melone con prosciutto crudo DOP + pane o cous cous di farro.'},
    {group:'Idee con carne bianca',text:'Dadini di pollo infarinati e finiti di cuocere con il limone + verdure Leggerezza Orogel + cous cous di farro.'},
    {group:'Idee con carne bianca',text:'Scaloppina di petto di pollo ai funghi + cavolo nero in padella + cereali.'},
    {group:'Idee con carne bianca',text:'Saltimbocca alla romana (vitello, prosciutto crudo e salvia) + bietole o verza in padella + pane.'},
    {group:'Idee con uova',text:'Frittata con verdure verdi + pane.'},
    {group:'Idee con uova',text:'Tacos di frittata con insalata mista, songino, rucola e salsa yogurt + frisella con pomodoro + verdura cruda.'},
    {group:'Idee con uova',text:'2 uova strapazzate + verdura grigliata + pane.'},
    {group:'Idee con uova',text:'Muffin di spinaci o peperoni con 2 uova + patate americane al forno con paprika e verdura mista cotta al forno.'},
    {group:'Idee con uova',text:'Frittata + vellutata di zucchine + frisella sbriciolata.'},
    {group:'Idee con uova',text:'Uova in purgatorio con zucchine e cipolle + insalata di spinacino e mezza arancia + pane.'},
    {group:'Idee con uova',text:'2 uova in camicia con tuorlo morbido + hamburger di zucchine e patate grattugiate.'},
    {group:'Idee con uova',text:'2 uova sode + finocchio + wasa + guacamole (pomodorini e avocado).'},
    {group:'Idee con uova',text:'Frittata di 2 uova e 2 albumi con spinaci + broccoli e cavolfiori + pane.'},
    {group:'Idee con pesce',text:'Filetti di orata al forno con gratinatura di pane, prezzemolo e capperi oppure in padella + bietole in padella o al forno + wasa.'},
    {group:'Idee con pesce',text:'Hamburger di melanzane e merluzzo o nasello + pane + insalata.'},
    {group:'Idee con pesce',text:'Trancio di salmone selvaggio (congelato) + quinoa o altro cereale saltato con verdure.'},
    {group:'Idee con pesce',text:'Spiedini di gamberi e calamari alla griglia con verdure grigliate + pane.'},
    {group:'Idee con pesce',text:'Sgombro sfilettato con insalata e pane.'},
    {group:'Idee con pesce',text:'Orata e moscardini al forno con olive e pomodorini + bietole e patate aromatizzate al limone.'},
    {group:'Idee con pesce',text:'Alici spinate e panate al forno + patate al forno + melanzane e radicchio grigliati.'},
    {group:'Idee con pesce',text:'Salmone scottato in padella + crema di verdure miste + crostini di pane.'},
    {group:'Idee con pesce',text:'Verdure al forno con miele e paprika + polpette di pesce bianco + pane.'}
  ]
};

let current='colazione', activeGroup='Tutte';
const cards=document.querySelector('#cards'), search=document.querySelector('#search');
function render(){
 const d=data[current], q=search.value.trim().toLocaleLowerCase('it');
 document.querySelectorAll('.menu-item').forEach(b=>b.classList.toggle('active',b.dataset.category===current));
 document.querySelector('#sectionTitle').textContent=d.title;
 document.querySelector('#sectionNote').textContent=d.note;
 document.querySelector('#filters').innerHTML=d.groups.map(g=>`<button class="filter ${g===activeGroup?'active':''}" data-group="${g}">${g}</button>`).join('');
 const shown=d.items.filter(x=>(activeGroup==='Tutte'||x.group===activeGroup)&&(!q||(x.text+' '+x.group+' '+(x.tag||'')).toLocaleLowerCase('it').includes(q)));
 document.querySelector('#count').textContent=`${shown.length} ${shown.length===1?'idea':'idee'}`;
 cards.innerHTML=shown.map(x=>`<article class="card"><div class="card-top"><span class="tag">${x.group}</span>${x.tag?`<span class="tag">${x.tag}</span>`:''}</div><p>${x.text}</p></article>`).join('');
 document.querySelector('#empty').hidden=shown.length>0;
 document.querySelector('#filters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{activeGroup=b.dataset.group;render()}));
}
document.querySelectorAll('.menu-item').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.category;activeGroup='Tutte';search.value='';render();document.querySelector('.results').scrollIntoView({behavior:'smooth',block:'start'})}));
search.addEventListener('input',render);document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus()}});render();
let installEvent;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;const b=document.querySelector('#installBtn');b.hidden=false;b.onclick=async()=>{installEvent.prompt();await installEvent.userChoice;b.hidden=true}});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'));
