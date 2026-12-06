/* ============ ТЕМА (дані) ============ */
/* Джерело — урок 51 10-І «Цикл і розгалуження: погода тижня» (08.12.2026): колода 51-52 («Слова уроку: три прийоми в циклі»,
   розбори moroz.py, serednia.py, maks_pastka.py / maks.py, pohoda_kody.py) і «51-52 урок 10 клас профільний Для вчителя — ключ,
   оцінювання.md». Інший сюжет, ніж на уроці (температура, коди погоди, крокомір) і в ПР № 8: кіоск, кількість кави за день.
   match у циклі — лише читання (Skulpt не знає match), виводи звірено в CPython. Решту — CPython і Skulpt (e2e-gen, 06.12.2026). */
const DOCS='https://docs.python.org/3/', W3='https://www.w3schools.com/python/';
const more=(...pairs)=>'<p class="more">Докладніше: '+pairs.map(([t,d,w])=>`<code>${t}</code> — <a href="${DOCS+d}" target="_blank" rel="noopener">docs.python.org</a>`+(w?`, <a href="${W3+w}" target="_blank" rel="noopener">W3Schools</a>`:'')).join('; ')+'</p>';

const LESSON={
  id:'py10i-tsykl-if-v1', klass:'10-І', subject:'Python',
  classes:['10-І'],
  title:'Цикл і розгалуження: лічильник, сума, максимум', plot:'Кіоск: скільки кави продано за день', minutes:25,
  submitUrl:'https://script.google.com/macros/s/AKfycbw7F0TWcmUAq3awyHMpRxZqGfgmc5uSc010xL_q2qdSVxOdtRWagi6mNRyWtGdS6Q/exec',
  missText:'Не збігається. Переглянь пояснення вище ще раз.',
  intro:`<p>Це тема до уроку 51 — для тих, у кого урок пропав. Практика — тема «Цикл і розгалуження: знайди помилку, допиши, напиши сам».</p>
<p><b>Урок 51: що робимо і навіщо</b> (з презентації):</p>
<ul class="plain"><li>Сім температур — for den in range(1, 8). Три питання:</li>
<li>1. Скільки днів було морозних? — лічильник з if.</li>
<li>2. Яка середня температура? — накопичувач і ділення на 7.</li>
<li>3. Який день найтепліший? — максимум з номером дня.</li>
<li>Навіщо: так рахують оцінки, кроки, ціни — будь-які дані.</li></ul>
<p>Тут — інший приклад: кіоск рахує, скільки чашок кави продав за день.</p>`,
  sections:['Лічильник з if','Накопичувач і середнє','Максимум з номером','match у циклі'],
  steps:[
  {id:'r1',sec:0,kind:'read',title:'Лічильник з if усередині for',
   body:`<p>Рахуємо не всі дні, а лише ті, де виконується умова: <b>лічильник</b> з нуля до циклу, <code>+= 1</code> — лише під if.</p>
<div class="box"><pre class="code">dobri = 0
for den in range(1, 6):
    k = int(input("Чашок: "))
    if k &gt;= 40:
        dobri += 1
print("Добрих днів:", dobri)</pre></div>
<p>«Добрий день» — 40 чашок <b>і більше</b>: тому <code>&gt;=</code>. З <code>&gt;</code> рівно 40 не порахувалося б.</p>`+more(['if','tutorial/controlflow.html#if-statements','python_conditions.asp'])},
  {id:'p1',sec:0,kind:'predict',title:'Скільки добрих днів?',
   body:`<p>Тут чашки не вводяться — k щодня змінюється на крок. Що виведе програма?</p>`,
   variants:[{code:`dobri = 0
k = 30
for den in range(1, 6):
    if k >= 40:
        dobri += 1
    k += 5
print(dobri)`,answer:'3'},{code:`dobri = 0
k = 45
for den in range(1, 6):
    if k >= 40:
        dobri += 1
    k -= 4
print(dobri)`,answer:'2'}],
   hint:'Випиши k для кожного дня і познач, де k ≥ 40.',
   explain:'Перша: 30, 35, 40, 45, 50 — три дні ≥ 40. Друга: 45, 41, 37, 33, 29 — два.'},
  {id:'c1',sec:0,kind:'choice',title:'Лічильник у тілі',
   body:`<p>Що буде, якщо <code>dobri = 0</code> перенести в тіло for (перед input)?</p>`,
   options:[{t:'Лічильник щодня скидається — у кінці 0 або 1',ok:true,why:'Старт лічильника — до циклу, один раз.'},
            {t:'Нічого не зміниться',ok:false,why:'Кожен повтор знову ставить 0.'},
            {t:'Помилка NameError',ok:false,why:'Змінна є, просто щоразу нульова.'}]},

  {id:'r2',sec:1,kind:'read',title:'Накопичувач і середнє',
   body:`<p><b>Накопичувач</b>: <code>suma = 0</code> до циклу; <code>suma += k</code> — кожного разу, без if. Середнє — після циклу: <code>suma / 5</code>.</p>
<div class="box"><pre class="code">suma = 0
for den in range(1, 6):
    k = int(input("Чашок: "))
    suma += k
ser = round(suma / 5, 1)
print("Середнє:", ser)</pre></div>
<p>Для 30, 42, 38, 51, 40: сума 201, середнє 40.2.</p>`+more(['round()','library/functions.html#round','ref_func_round.asp'])},
  {id:'g1',sec:1,kind:'gaps',exact:true,title:'Допиши середнє',
   body:`<p>Програма питає чашки за 4 дні й друкує суму і середнє до десятих. Для 10, 20, 30, 42 — <code>102</code> і <code>25.5</code>.</p>`,
   code:`suma = ____
for den in range(1, 5):
    k = int(input("Чашок: "))
    suma ____ k
print(suma)
print(round(suma / ____, 1))`,stdin:'10\n20\n30\n42',
   tests:[{in:['10','20','30','42'],out:'102\n25.5'},{in:['1','2','3','4'],out:'10\n2.5'}],
   hint:'Старт суми; «додати до того, що було»; ділимо на кількість днів.',explain:'<code>0</code>, <code>+=</code>, <code>4</code>.'},

  {id:'r3',sec:2,kind:'read',title:'Максимум і пастка maks = 0',
   body:`<p>Найкращий день: якщо нове число більше за <code>maks</code> — запам’ятати і число, і день.</p>
<p><b>Пастка:</b> <code>maks = 0</code> до циклу бреше, коли всі числа від’ємні або нульові: жодне не більше за 0, і день лишається 0. Тому старт — <b>перше справжнє значення</b>:</p>
<div class="box"><pre class="code">for den in range(1, 6):
    k = int(input("Чашок: "))
    if den == 1 or k &gt; maks:
        maks = k
        kraschyi = den
print(maks, kraschyi)</pre></div>
<p><code>or</code>: у день 1 <code>den == 1</code> — True, і праву частину Python не перевіряє — тому помилки, що <code>maks</code> ще немає, не буде.</p>`+more(['or','reference/expressions.html#boolean-operations','python_operators_logical.asp'])},
  {id:'p2',sec:2,kind:'predict',title:'Який день кращий?',
   body:`<p>Що виведе програма? (Два числа через пробіл.)</p>`,
   variants:[{code:`k = 40
for den in range(1, 5):
    if den == 1 or k > maks:
        maks = k
        kr = den
    k = k + 10 - den * 5
print(maks, kr)`,answer:'45 2'},{code:`k = 20
for den in range(1, 5):
    if den == 1 or k > maks:
        maks = k
        kr = den
    k = k + 9 - den * 3
print(maks, kr)`,answer:'29 3'}],
   hint:'Випиши k для днів 1-4, тоді знайди найбільше і перший день з ним.',
   explain:'Перша: 40, 45, 45, 40 — максимум 45, перший раз у день 2 (рівне 45 у день 3 не «більше»). Друга: 20, 26, 29, 29 — максимум 29, перший раз у день 3.'},
  {id:'c2',sec:2,kind:'choice',title:'Рівні значення',
   body:`<p>Чашки: 50, 60, 60, 40. Який день запам’ятає програма з пояснення як кращий?</p>`,
   options:[{t:'День 2 — перший з 60',ok:true,why:'У день 3: 60 > 60 — False, тож kraschyi не змінюється.'},
            {t:'День 3 — останній з 60',ok:false,why:'Для цього треба >=, а не >.'},
            {t:'Обидва',ok:false,why:'Змінна зберігає одне значення.'}]},

  {id:'r4',sec:3,kind:'read',title:'match у циклі — свій лічильник у кожному case',
   body:`<p>Кіоск щодня ставить позначку: 1 — кава, 2 — чай, 3 або 4 — какао (мале чи велике). Кожен case збільшує свій лічильник; <code>case _</code> — код, якого немає.</p>
<div class="box"><pre class="code">kava = chai = kakao = 0
for den in range(1, 6):
    kod = int(input("Код: "))
    match kod:
        case 1:
            kava += 1
        case 2:
            chai += 1
        case 3 | 4:
            kakao += 1
        case _:
            print("Код?", kod)
print(kava, chai, kakao)</pre></div>
<p>Для 1, 3, 9, 1, 2: «Код? 9» і <code>2 1 1</code> — разом 4, а не 5: день з кодом 9 не потрапив у жоден лічильник.</p>`+more(['match','tutorial/controlflow.html#match-statements','python_match.asp'])},
  {id:'c3',sec:3,kind:'choice',title:'case 3 | 4',
   body:`<p>Що означає <code>case 3 | 4:</code>?</p>`,
   options:[{t:'Код 3 або код 4',ok:true,why:'| у case — «або».'},
            {t:'Код від 3 до 4 включно, з дробами',ok:false,why:'Це перелік значень, а не діапазон.'},
            {t:'Код 34',ok:false,why:'| — не склеювання цифр.'}]},
  {id:'t1',sec:3,kind:'text',title:'Скільки потрапило',
   body:`<p>Програма з пояснення, коди 2, 2, 7, 4, 8. Скільки днів разом потрапили в лічильники kava, chai й kakao?</p>`,
   answers:['3'],field:'Днів',norm:'code',
   hint:'Коди 7 і 8 — case _.',explain:'2, 2, 4 — три дні; 7 і 8 потрапили в case _.'}
  ]
};
