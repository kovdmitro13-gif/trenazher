/* ============ ТЕМА (дані) ============ */
/* Джерело — урок 52 10-І «ПР № 8: цикл і розгалуження» (08.12.2026): колода 51-52 (задачі 1-3) і «51-52 урок 10 клас
   профільний Для вчителя — ключ, оцінювання.md». Ті самі ТИПИ завдань (знайди помилку, допиши, напиши сам), але інший сюжет
   (кіоск), інші помилки (найменше замість найхолоднішого), if/elif замість match і середнє лише правильних днів.
   Виводи звірено в CPython і Skulpt (e2e-gen, 06.12.2026). */
const DOCS='https://docs.python.org/3/', W3='https://www.w3schools.com/python/';
const more=(...pairs)=>'<p class="more">Докладніше: '+pairs.map(([t,d,w])=>`<code>${t}</code> — <a href="${DOCS+d}" target="_blank" rel="noopener">docs.python.org</a>`+(w?`, <a href="${W3+w}" target="_blank" rel="noopener">W3Schools</a>`:'')).join('; ')+'</p>';

const LESSON={
  id:'py10i-tsykl-if-pr-v1', klass:'10-І', subject:'Python',
  classes:['10-І'],
  title:'Цикл і розгалуження: знайди помилку, допиши, напиши сам', plot:'Кіоск: найгірший день, рівні днів, середнє', minutes:30,
  submitUrl:'https://script.google.com/macros/s/AKfycbw7F0TWcmUAq3awyHMpRxZqGfgmc5uSc010xL_q2qdSVxOdtRWagi6mNRyWtGdS6Q/exec',
  missText:'Не збігається. Переглянь пояснення вище ще раз.',
  intro:`<p>Це тема до уроку 52 (ПР № 8) — практика для тих, у кого урок пропав. Теорія — тема «Цикл і розгалуження: лічильник, сума, максимум».</p>
<p><b>Урок 52</b> (з презентації):</p>
<ul class="plain"><li>Задача 1 — чотири помилки: одну покаже Python, три — вивід.</li>
<li>Задача 2 — допиши ___: оцінки за рівнями і найвища.</li>
<li>Задача 3 — забіг: переможець, швидкі, середній час.</li>
<li>ШІ не використовуємо: оцінка — за твоє вміння.</li></ul>
<p>Тут задачі інші — про кіоск, а типи ті самі.</p>`,
  sections:['Знайди помилки: мінімум','Пропуски: if і elif','Напиши сам: середнє правильних','Підсумок'],
  steps:[
  {id:'r1',sec:0,kind:'read',title:'Мінімум — як максимум, але навпаки',
   body:`<p>Найгірший день — найменше чашок. Той самий прийом, що й для максимуму: старт — перше справжнє значення, далі <code>&lt;</code> замість <code>&gt;</code>.</p>
<div class="box"><pre class="code">if den == 1 or k &lt; mn:
    mn = k
    dmin = den</pre></div>
<ul class="plain"><li>У <code>mn</code> — число чашок, у <code>dmin</code> — номер дня.</li>
<li>Рівне значення не «менше»: запам’ятовується перший день з ним.</li></ul>`},
  {id:'f1',sec:0,kind:'fix',exact:true,title:'Найгірший день',
   body:`<p>Програма питає кількість днів n, потім чашки за кожен день і друкує найменше й день. Для 4 днів 30, 25, 40, 25 — <code>25 2</code>; для 3 днів 10, 20, 5 — <code>5 3</code>. Тут три логічні помилки. Виправ.</p>`,
   code:`n = int(input("Днів: "))
for den in range(1, n):
    k = int(input("Чашок: "))
    if den == 1 or k > mn:
        mn = k
        dmin = k
print(mn, dmin)`,stdin:'4\n30\n25\n40\n25',
   tests:[{in:['4','30','25','40','25'],out:'25 2'},{in:['3','10','20','5'],out:'5 3'},{in:['1','7'],out:'7 1'}],
   hint:'Скільки днів читає range(1, n)? Найменше — який знак? Що треба запам’ятати в dmin?',
   explain:'<pre class="code">for den in range(1, n + 1):\n    k = int(input("Чашок: "))\n    if den == 1 or k &lt; mn:\n        mn = k\n        dmin = den</pre>'},

  {id:'r2',sec:1,kind:'read',title:'Рівні днів: if, elif, else',
   body:`<p>Кожен день — в один рівень: менше 20 чашок — «тихий», від 20 до 39 — «звичайний», 40 і більше — «добрий». Кожен рівень — свій лічильник.</p>
<p>Порядок умов важить: <code>elif k &lt; 40</code> перевіряється лише тоді, коли <code>k &lt; 20</code> — False, тож туди потрапляють 20…39.</p>`+more(['if, elif, else','tutorial/controlflow.html#if-statements','python_conditions.asp'])},
  {id:'g1',sec:1,kind:'gaps',exact:true,title:'Лічильники рівнів',
   body:`<p>Заповни пропуски. Для 10, 20, 39, 40, 55 — <code>1 2 2</code>.</p>`,
   code:`tyhi = zvych = dobri = 0
for den in range(1, 6):
    k = int(input("Чашок: "))
    if k ____ 20:
        tyhi += 1
    ____ k < 40:
        zvych += 1
    else:
        ____ += 1
print(tyhi, zvych, dobri)`,stdin:'10\n20\n39\n40\n55',
   tests:[{in:['10','20','39','40','55'],out:'1 2 2'},{in:['5','5','5','5','5'],out:'5 0 0'},{in:['19','20','40','41','39'],out:'1 2 2'}],
   hint:'Менше 20; інакше-якщо; третій лічильник.',explain:'<code>&lt;</code>, <code>elif</code>, <code>dobri</code>.'},
  {id:'c1',sec:1,kind:'choice',title:'Рівно 20',
   body:`<p>У який лічильник програма покладе день з 20 чашками?</p>`,
   options:[{t:'zvych — 20 < 20 False, а 20 < 40 True',ok:true,why:'Межа 20 належить «звичайному».'},
            {t:'tyhi',ok:false,why:'20 < 20 — False.'},
            {t:'dobri',ok:false,why:'Друга умова вже спрацювала.'}]},

  {id:'r3',sec:2,kind:'read',title:'continue і ділення на 0',
   body:`<ul class="plain"><li>Неправильне число (від’ємне) — повідомлення і <code>continue</code>: його не рахуємо ні в суму, ні в кількість.</li>
<li>Середнє — сума / кількість <b>правильних</b> днів, а не всіх.</li>
<li>Жодного правильного — ділити на 0 не можна: <code>if kilk &gt; 0</code> … <code>else</code> «Даних немає».</li></ul>`+more(['continue','tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops','python_for_loops.asp'])},
  {id:'k1',sec:2,kind:'code',exact:true,title:'Середнє правильних днів',
   body:`<p>Питає кількість днів n, потім чашки за кожен день. Від’ємне — надрукуй <code>Помилка</code>, continue. Наприкінці — середнє правильних днів до десятих (<code>round(…, 1)</code>) або <code>Даних немає</code>.<br>4 дні 30, -5, 40, 20 → <code>Помилка</code>, <code>30.0</code>. 2 дні -1, -2 → два рази <code>Помилка</code>, <code>Даних немає</code>.</p>`,
   code:`n = int(input("Днів: "))
`,stdin:'4\n30\n-5\n40\n20',
   tests:[{in:['4','30','-5','40','20'],out:'Помилка\n30.0'},{in:['2','-1','-2'],out:'Помилка\nПомилка\nДаних немає'},{in:['3','10','11','13'],out:'11.3'}],
   hint:'suma = 0, kilk = 0; for; від’ємне — print і continue; інакше suma += k, kilk += 1. Після циклу if kilk > 0.',
   explain:'Еталон:<pre class="code">n = int(input("Днів: "))\nsuma = 0\nkilk = 0\nfor den in range(1, n + 1):\n    k = int(input("Чашок: "))\n    if k &lt; 0:\n        print("Помилка")\n        continue\n    suma += k\n    kilk += 1\nif kilk &gt; 0:\n    print(round(suma / kilk, 1))\nelse:\n    print("Даних немає")</pre>'},

  {id:'r4',sec:3,kind:'read',title:'Підсумок',
   body:`<ul class="plain"><li>Лічильник і накопичувач — до циклу; підсумок — після.</li>
<li>Мінімум і максимум — старт з першого значення: <code>den == 1 or …</code>.</li>
<li>Рівні — <code>if / elif / else</code> (або <code>match</code>), кожен рівень — свій лічильник.</li>
<li>Неправильні дані — continue; на 0 не ділимо.</li></ul>`},
  {id:'m1',sec:3,kind:'multi',title:'Де стартові значення',
   body:`<p>Познач, що має стояти ДО циклу.</p>`,
   options:[{t:'suma = 0',ok:true,why:'Накопичувач — один раз, до циклу.'},
            {t:'kilk = 0',ok:true,why:'Лічильник — один раз, до циклу.'},
            {t:'k = int(input(…))',ok:false,why:'У for число читаємо в тілі — кожного дня.'},
            {t:'print(round(suma / kilk, 1))',ok:false,why:'Підсумок — після циклу.'}]}
  ]
};
