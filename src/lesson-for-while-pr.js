/* ============ ТЕМА (дані) ============ */
/* Джерело — урок 50 10-І «Задачі на while і for» (07.12.2026): колода 49-50 (задачі 1-3, «Як шукати помилки») і «49-50 урок
   10 клас профільний Для вчителя — ключ, оцінювання.md». Ті самі ТИПИ завдань (знайди помилку, допиши, напиши сам), але інший
   сюжет (бібліотека), інші помилки й інші місця пропусків, ніж у ПР (збір на ярмарок, «Де стоїть Оля?», лотерея).
   Виводи звірено в CPython і Skulpt (e2e-gen, 06.12.2026). */
const DOCS='https://docs.python.org/3/', W3='https://www.w3schools.com/python/';
const more=(...pairs)=>'<p class="more">Докладніше: '+pairs.map(([t,d,w])=>`<code>${t}</code> — <a href="${DOCS+d}" target="_blank" rel="noopener">docs.python.org</a>`+(w?`, <a href="${W3+w}" target="_blank" rel="noopener">W3Schools</a>`:'')).join('; ')+'</p>';

const LESSON={
  id:'py10i-for-while-pr-v1', klass:'10-І', subject:'Python',
  classes:['10-І'],
  title:'for і while: знайди помилку, допиши, напиши сам', plot:'Бібліотека: середнє, вихідний день, підсумок', minutes:30,
  submitUrl:'https://script.google.com/macros/s/AKfycbw7F0TWcmUAq3awyHMpRxZqGfgmc5uSc010xL_q2qdSVxOdtRWagi6mNRyWtGdS6Q/exec',
  missText:'Не збігається. Переглянь пояснення вище ще раз.',
  intro:`<p>Це тема до уроку 50 — практика на for і while для тих, у кого урок пропав. Теорія — тема «for чи while: обери цикл».</p>
<p><b>Урок 50</b> (з презентації):</p>
<ul class="plain"><li>Задача 1 — помилки: одну покаже Python, інші — вивід.</li>
<li>Задача 2 — допиши ___ у пошуку з break і else.</li>
<li>Задача 3 — з нуля: while True, break, continue.</li>
<li>ШІ не використовуємо: оцінка — за твоє вміння.</li></ul>`,
  sections:['Знайди помилки','Пропуски: break і else','Напиши сам: while True','Підсумок'],
  steps:[
  {id:'r1',sec:0,kind:'read',title:'Як шукати помилки',
   body:`<ul class="plain"><li>Спершу — те, що каже Python (рядок і назва помилки).</li>
<li>Потім запусти на числах, де відповідь знаєш наперед, і порівняй.</li>
<li>Типові логічні помилки циклу: <code>range(1, n)</code> замість <code>range(1, n + 1)</code> — на один повтор менше; <code>razom = k</code> замість <code>razom += k</code> — сума «забуває» попередні; <code>//</code> замість <code>/</code> — ціла частина замість дробу.</li></ul>
<div class="box"><pre class="code">print(7 // 2, 7 / 2)</pre></div><p>Вивід: <code>3 3.5</code>.</p>`+more(['range()','library/stdtypes.html#range','python_range.asp'])},
  {id:'f1',sec:0,kind:'fix',exact:true,title:'Середнє за n днів',
   body:`<p>Програма питає кількість днів n, потім видані книжки за кожен день і друкує середнє, округлене до десятих. Для 3 днів 4, 5, 6 — <code>5.0</code>; для 2 днів 3, 4 — <code>3.5</code>. Тут три логічні помилки. Виправ.</p>`,
   code:`n = int(input("Днів: "))
razom = 0
for den in range(1, n):
    k = int(input("Видано: "))
    razom = k
print(round(razom // n, 1))`,stdin:'3\n4\n5\n6',
   tests:[{in:['3','4','5','6'],out:'5.0'},{in:['2','3','4'],out:'3.5'},{in:['4','1','2','3','4'],out:'2.5'}],
   hint:'Скільки повторів дає range(1, n)? Що робить razom = k? Яке ділення дає дріб?',
   explain:'<pre class="code">for den in range(1, n + 1):\n    k = int(input("Видано: "))\n    razom += k\nprint(round(razom / n, 1))</pre>'},

  {id:'r2',sec:1,kind:'read',title:'Пошук з break і else',
   body:`<p>Шукаємо <b>перший</b> день, коли не видали жодної книжки (вихідний). Знайшли — друкуємо й далі не питаємо (<code>break</code>). Не знайшли — <code>else</code> під for друкує «Без вихідних».</p>
<p>else стоїть на одному рівні з <code>for</code>, а не з <code>if</code>: він про цикл, а не про умову.</p>`},
  {id:'g1',sec:1,kind:'gaps',exact:true,title:'Перший вихідний',
   body:`<p>Заповни пропуски. Для 3 днів 5, 0, 2 — <code>Вихідний: 2</code>; для 2 днів 3, 4 — <code>Без вихідних</code>.</p>`,
   code:`n = int(input("Днів: "))
for den in range(1, n + 1):
    k = int(input("Видано: "))
    if k ____ 0:
        print("Вихідний:", den)
        ____
____:
    print("Без вихідних")`,stdin:'3\n5\n0\n2',
   tests:[{in:['3','5','0','2'],out:'Вихідний: 2'},{in:['2','3','4'],out:'Без вихідних'},{in:['3','0','0','1'],out:'Вихідний: 1'},{in:['0'],out:'Без вихідних'}],
   hint:'Порівняння «дорівнює»; вихід з циклу; else під for.',explain:'<code>==</code>, <code>break</code>, <code>else</code>.'},
  {id:'c1',sec:1,kind:'choice',title:'Два вихідні',
   body:`<p>Для 3 днів 0, 0, 1 — скільки рядків «Вихідний» надрукує програма?</p>`,
   options:[{t:'Один — «Вихідний: 1», потім break',ok:true,why:'break зупиняє цикл на першому знайденому.'},
            {t:'Два',ok:false,why:'Після першого break цикл закінчився.'},
            {t:'Жодного, бо надрукує «Без вихідних»',ok:false,why:'else — лише коли break не було.'}]},

  {id:'r3',sec:2,kind:'read',title:'while True, break, continue',
   body:`<p>Коли кінець задає саме число (0), зручно писати <code>while True:</code> і виходити <code>break</code>.</p>
<ul class="plain"><li><code>continue</code> — пропустити решту тіла цього разу й іти на наступний повтор: так відкидаємо неправильне число.</li>
<li>Лічильник і сума — до циклу, підсумок — після.</li></ul>
<div class="box"><pre class="code">while True:
    k = int(input("Видано: "))
    if k == 0:
        break
    if k &lt; 0:
        print("Помилка")
        continue
    ...</pre></div>`+more(['break, continue','tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops','python_while_loops.asp'])},
  {id:'k1',sec:2,kind:'code',exact:true,title:'Підсумок тижня',
   body:`<p>Вводять видані книжки по днях; 0 — кінець. Від’ємне число — надрукуй <code>Помилка</code> і не рахуй його (continue). Наприкінці: <code>Днів: …</code> і <code>Книжок: …</code>.<br>Для 5, -2, 7, 0: <code>Помилка</code>, <code>Днів: 2</code>, <code>Книжок: 12</code>. Для 0: <code>Днів: 0</code>, <code>Книжок: 0</code>.</p>`,
   code:`dni = 0
knyzhok = 0
`,stdin:'5\n-2\n7\n0',
   tests:[{in:['5','-2','7','0'],out:'Помилка\nДнів: 2\nКнижок: 12'},{in:['0'],out:'Днів: 0\nКнижок: 0'},{in:['-1','-1','3','0'],out:'Помилка\nПомилка\nДнів: 1\nКнижок: 3'}],
   hint:'while True; input; 0 → break; < 0 → print і continue; інакше dni += 1, knyzhok += k. Після циклу — два print.',
   explain:'Еталон:<pre class="code">dni = 0\nknyzhok = 0\nwhile True:\n    k = int(input("Видано: "))\n    if k == 0:\n        break\n    if k &lt; 0:\n        print("Помилка")\n        continue\n    dni += 1\n    knyzhok += k\nprint("Днів:", dni)\nprint("Книжок:", knyzhok)</pre>'},

  {id:'r4',sec:3,kind:'read',title:'Підсумок',
   body:`<ul class="plain"><li>for — коли кількість повторів відома; while — коли кінець задає умова.</li>
<li><code>range(1, n + 1)</code> — рівно n повторів.</li>
<li>break — вийти зовсім; continue — пропустити цей раз; else під for — якщо break не було.</li></ul>`},
  {id:'m1',sec:3,kind:'multi',title:'Що Python НЕ покаже сам?',
   body:`<p>Познач помилки, про які Python не повідомить (програма працює, але друкує не те).</p>`,
   options:[{t:'range(1, n) замість range(1, n + 1)',ok:true,why:'На один повтор менше — без повідомлення.'},
            {t:'razom = k замість razom += k',ok:true,why:'Сума «забуває» попередні числа.'},
            {t:'Немає двокрапки після for',ok:false,why:'Це SyntaxError — Python покаже одразу.'},
            {t:'// замість /',ok:true,why:'Ціла частина замість дробу — без помилки.'}]}
  ]
};
