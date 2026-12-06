/* ============ ТЕМА (дані) ============ */
/* Джерело — урок 49 10-І «while і for: шкільний ярмарок» (07.12.2026): колода 49-50 (слайди «Слова уроку: два цикли», розбори
   yarmarok_for.py, velykyi_chek.py, пастка з лічильником) і «49-50 урок 10 клас профільний Для вчителя — ключ, оцінювання.md».
   Інший сюжет, ніж на уроці (ярмарок, квитки) і в ПР уроку 50: бібліотека — видані книжки. Виводи звірено в CPython і Skulpt
   (e2e-gen, 06.12.2026). */
const DOCS='https://docs.python.org/3/', W3='https://www.w3schools.com/python/';
const more=(...pairs)=>'<p class="more">Докладніше: '+pairs.map(([t,d,w])=>`<code>${t}</code> — <a href="${DOCS+d}" target="_blank" rel="noopener">docs.python.org</a>`+(w?`, <a href="${W3+w}" target="_blank" rel="noopener">W3Schools</a>`:'')).join('; ')+'</p>';

const LESSON={
  id:'py10i-for-while-v1', klass:'10-І', subject:'Python',
  classes:['10-І'],
  title:'for чи while: обери цикл', plot:'Бібліотека: видані книжки', minutes:25,
  submitUrl:'https://script.google.com/macros/s/AKfycbw7F0TWcmUAq3awyHMpRxZqGfgmc5uSc010xL_q2qdSVxOdtRWagi6mNRyWtGdS6Q/exec',
  missText:'Не збігається. Переглянь пояснення вище ще раз.',
  intro:`<p>Це тема до уроку 49 — для тих, у кого урок пропав. Практика — тема «for і while: знайди помилку, допиши, напиши сам».</p>
<p><b>Урок 49: що робимо і навіщо</b> (з презентації):</p>
<ul class="plain"><li>Ярмарок: рахуємо виторг і середній чек. Чотири питання:</li>
<li>1. Покупців відомо — як порахувати? (for)</li>
<li>2. Покупців наперед не знаємо? (while до «0»)</li>
<li>3. Чому while з лічильником може не зупинитися?</li>
<li>4. Як зупинитись на першому великому чеку? (break, else)</li></ul>
<p>Тут — інший приклад: бібліотека рахує видані книжки.</p>`,
  sections:['for: кількість відома','while: до нуля','Пастка: лічильник без +1','break і else'],
  steps:[
  {id:'r1',sec:0,kind:'read',title:'for — коли знаємо, скільки разів',
   body:`<p><code>for i in range(1, n + 1):</code> — рівно n повторів, i = 1 … n.</p>
<div class="box"><pre class="code">n = int(input("Днів: "))
razom = 0
for den in range(1, n + 1):
    k = int(input("Видано: "))
    razom += k
print("Разом:", razom)</pre></div>
<ul class="plain"><li><code>razom = 0</code> — до циклу: накопичувач з нуля.</li>
<li><code>razom += k</code> — додаємо до того, що було.</li>
<li><code>print</code> без відступу — після циклу, один раз.</li></ul>`+more(['for','reference/compound_stmts.html#the-for-statement','python_for_loops.asp'],['range()','library/stdtypes.html#range','python_range.asp'])},
  {id:'p1',sec:0,kind:'predict',title:'Що виведе?',
   body:`<p>Що виведе програма?</p>`,
   variants:[{code:`razom = 0
for den in range(1, 4):
    razom += den * 10
print(razom)`,answer:'60'},{code:`razom = 0
for den in range(2, 5):
    razom += den
print(razom)`,answer:'9'}],
   hint:'range(a, b) — від a до b − 1 включно.',
   explain:'range(1, 4) → 1, 2, 3: 10 + 20 + 30 = 60. range(2, 5) → 2, 3, 4: 2 + 3 + 4 = 9.'},
  {id:'c1',sec:0,kind:'choice',title:'Друк у циклі',
   body:`<p>Якщо <code>print("Разом:", razom)</code> поставити з відступом — у тіло for, що зміниться для n = 3?</p>`,
   options:[{t:'«Разом» надрукується 3 рази — після кожного дня',ok:true,why:'Усе з відступом виконується на кожному повторі.'},
            {t:'Нічого',ok:false,why:'Відступ — це належність до тіла циклу.'},
            {t:'Програма впаде з помилкою',ok:false,why:'Помилки не буде — лише зайві рядки.'}]},

  {id:'r2',sec:1,kind:'read',title:'while — до «0»',
   body:`<p>Скільки днів — наперед не знаємо: вводимо, поки не введуть 0.</p>
<div class="box"><pre class="code">razom = 0
k = int(input("Видано: "))
while k != 0:
    razom += k
    k = int(input("Видано: "))
print("Разом:", razom)</pre></div>
<ul class="plain"><li>Перше <code>input()</code> — <b>до</b> циклу: інакше умові нема з чим порівнювати.</li>
<li>Наступне — <b>останнім</b> у тілі: нове число перевіряє умова.</li>
<li>У for цих двох рядків не було — повтори рахував <code>range</code>.</li></ul>`+more(['while','reference/compound_stmts.html#the-while-statement','python_while_loops.asp'])},
  {id:'g1',sec:1,kind:'gaps',exact:true,title:'Допиши while',
   body:`<p>Програма додає видані книжки, поки не введуть 0, і друкує суму. Заповни пропуски.</p>`,
   code:`razom = 0
k = int(input("Видано: "))
while k ____ 0:
    razom += ____
    k = ____(input("Видано: "))
print(razom)`,stdin:'5\n7\n0',
   tests:[{in:['5','7','0'],out:'12'},{in:['0'],out:'0'},{in:['3','0'],out:'3'}],
   hint:'Поки не 0; додаємо k; нове число — int.',explain:'<code>!=</code>, <code>k</code>, <code>int</code>.'},

  {id:'r3',sec:2,kind:'read',title:'Пастка: while з лічильником',
   body:`<p>Лічильник у while треба змінювати <b>самому</b>. Забув — умова назавжди True, цикл питає без кінця.</p>
<div class="box"><pre class="code">i = 1
while i &lt;= 3:
    print("День", i)</pre></div>
<p>Друкує «День 1» знову і знову: i завжди 1. Ліки — рядок <code>i += 1</code> останнім у тілі. У IDLE зупинити — Shell → Interrupt Execution.</p>
<p>У <code>for i in range(…)</code> такої помилки немає: i змінює сам for.</p>`},
  {id:'f1',sec:2,kind:'fix',exact:true,title:'Виправ нескінченний цикл',
   body:`<p>Програма має надрукувати «День 1», «День 2», «День 3». Зараз вона не зупиняється. Виправ.</p>`,
   code:`i = 1
while i <= 3:
    print("День", i)`,stdin:'',
   tests:[{in:[],out:'День 1\nДень 2\nДень 3'}],
   hint:'Чого бракує в тілі, щоб i змінювався?',
   explain:'<pre class="code">i = 1\nwhile i &lt;= 3:\n    print("День", i)\n    i += 1</pre>'},

  {id:'r4',sec:3,kind:'read',title:'break і else у for',
   body:`<p>Шукаємо <b>перший</b> день, коли видали понад 50 книжок, — і далі не питаємо.</p>
<div class="box"><pre class="code">for den in range(1, 4):
    k = int(input("Видано: "))
    if k &gt; 50:
        print("Рекорд, день", den)
        break
else:
    print("Рекордів немає")</pre></div>
<ul class="plain"><li><code>break</code> — вийти з циклу зовсім.</li>
<li><code>else</code> під for — лише коли цикл закінчився сам, <b>без</b> break.</li>
<li>Рівно 50 — не «понад 50»: умова строга.</li></ul>`+more(['break і else','tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops','python_for_loops.asp'])},
  {id:'p2',sec:3,kind:'predict',title:'Що надрукує?',
   body:`<p>Тут книжки не вводяться, а щодня додаються: k росте на крок. Що надрукує програма?</p>`,
   variants:[{code:`k = 20
for den in range(1, 4):
    if k > 50:
        print("Рекорд, день", den)
        break
    k += 25
else:
    print("Рекордів немає")`,answer:'Рекорд, день 3'},{code:`k = 10
for den in range(1, 4):
    if k > 50:
        print("Рекорд, день", den)
        break
    k += 15
else:
    print("Рекордів немає")`,answer:'Рекордів немає'}],
   hint:'Випиши k для дня 1, 2, 3. break зупиняє на першому; else — лише без break.',
   explain:'Перша: 20, 45, 70 — понад 50 лише в день 3. Друга: 10, 25, 40 — жодного break, тому else.'},
  {id:'c2',sec:3,kind:'choice',title:'Скільки разів питає',
   body:`<p>Програма з пояснення (з input), ввели 20, 60, 70. Скільки разів вона спитає «Видано»?</p>`,
   options:[{t:'2 — після 60 спрацював break',ok:true,why:'День 3 уже не питаємо.'},
            {t:'3',ok:false,why:'break вийшов з циклу на дні 2.'},
            {t:'1',ok:false,why:'20 — не рекорд, цикл пішов далі.'}]}
  ]
};
