// Предложения тренажёра. Одна строка = одно задание:
// номер | тип | что видит ученик | правильный ответ
// Типы: t = перевод, r = перевод вопроса, q = сделай вопрос,
//       n = отрицание, nq = отрицательный вопрос
// Задания n и nq показываются только в режиме зверя.
// Номер не должен повторяться: по нему ищется mp3 и сохраняется прогресс.
// Ответ пишется без точки и знака вопроса. Символ ` внутри списков не используйте.

const L1 = `
l1-01|t|Я занят|I am busy
l1-02|t|Я рад|I am glad
l1-03|t|Я дома|I am home
l1-04|t|Я заблудился|I am lost
l1-05|t|Я голоден|I am hungry
l1-06|t|Я уверен|I am sure
l1-07|t|Я готов|I am ready
l1-08|r|Я опаздываю?|am I late
l1-09|r|Я прав?|am I right
l1-10|q|He is tired|is he tired
l1-11|q|I am safe|am I safe
l1-12|t|Он учитель|he is a teacher
l1-13|t|Он болен|he is sick
l1-14|t|Он дома|he is at home
l1-15|t|Он голоден|he is hungry
l1-16|t|Он храбрый|he is brave
l1-17|q|He is angry|is he angry
l1-18|q|He is a pro|is he a pro
l1-19|r|Он занят?|is he busy
l1-20|r|Он в постели?|is he in bed
l1-21|t|Она рада|she is glad
l1-22|t|Она умная|she is smart
l1-23|t|Она устала|she is tired
l1-24|t|Она врач|she is a doctor
l1-25|t|Она одна|she is alone
l1-26|q|She is late|is she late
l1-27|q|She is famous|is she famous
l1-28|r|Она дома?|is she at home
l1-29|r|Она готова?|is she ready
l1-30|t|Это просто|it is easy
l1-31|t|Холодно|it is cold
l1-32|t|Поздно|it is late
l1-33|t|Это безопасно|it is safe
l1-34|q|It is ready|is it ready
l1-35|q|It is clean|is it clean
l1-36|r|Это далеко?|is it far
l1-37|r|Это правда?|is it true
l1-38|t|Ты прав|you are right
l1-39|t|Ты смелый|you are brave
l1-40|t|Вы опаздываете|you are late
l1-41|t|Ты в безопасности|you are safe
l1-42|t|Ты честный|you are honest
l1-43|q|You are ready|are you ready
l1-44|q|You are tired|are you tired
l1-45|r|Ты жаждущий?|are you thirsty
l1-46|r|Вы дома?|are you at home
l1-47|r|Ты уверен?|are you sure
l1-48|t|Мы друзья|we are friends
l1-49|t|Мы готовы|we are ready
l1-50|t|Мы дома|we are at home
l1-51|t|Мы одни|we are alone
l1-52|t|Мы голодны|we are hungry
l1-53|q|We are late|are we late
l1-54|q|We are lost|are we lost
l1-55|r|Мы в безопасности?|are we safe
l1-56|r|Мы первые?|are we first
l1-57|r|Мы друзья?|are we friends
l1-58|t|Они дома|they are at home
l1-59|t|Они счастливы|they are happy
l1-60|t|Они американцы|they are Americans
l1-61|t|Они в школе|they are at school
l1-62|t|Они вооружены|they are armed
l1-63|q|They are ready|are they ready
l1-64|q|They are lazy|are they lazy
l1-65|r|Они опаздывают?|are they late
l1-66|r|Они братья?|are they brothers
l1-67|r|Они в безопасности?|are they safe
l1-68|t|Мне 19|I am 19
l1-69|r|Она лысая?|is she bald
l1-70|t|Они шокированы|they are shocked
l1-71|t|Том забавный|Tom is droll
// режим зверя: отрицания и отрицательные вопросы
l1-n01|n|I am 20|I am not 20
l1-n02|n|I am busy|I am not busy
l1-n03|n|I am hungry|I am not hungry
l1-n04|n|He is sick|He is not sick
l1-n05|n|He is a teacher|He is not a teacher
l1-n06|n|She is alone|She is not alone
l1-n07|n|She is a doctor|She is not a doctor
l1-n08|n|It is cold|It is not cold
l1-n09|n|It is easy|It is not easy
l1-n10|n|You are late|You are not late
l1-n11|n|You are right|You are not right
l1-n12|n|We are ready|We are not ready
l1-n13|n|We are lost|We are not lost
l1-n14|n|They are armed|They are not armed
l1-n15|n|They are lazy|They are not lazy
l1-n16|nq|You are calm|are you not calm
l1-n17|nq|He is tired|is he not tired
l1-n18|nq|She is ready|is she not ready
l1-n19|nq|It is true|is it not true
l1-n20|nq|You are sure|are you not sure
l1-n21|nq|He is at home|is he not at home
l1-n22|nq|She is happy|is she not happy
l1-n23|nq|It is safe|is it not safe
l1-n24|nq|We are late|are we not late
l1-n25|nq|We are friends|are we not friends
l1-n26|nq|They are hungry|are they not hungry
l1-n27|nq|They are at school|are they not at school
l1-n28|nq|I am right|am I not right
l1-n29|nq|You are busy|are you not busy
l1-n30|nq|He is angry|is he not angry
`;

const L2 = `
l2-01|t|Я был грустным|I was sad
l2-02|t|Я был здесь|I was here
l2-03|t|Я был застенчивым|I was shy
l2-04|t|Я был толстым|I was fat
l2-05|t|Меня ударили|I was hit
l2-06|t|Я был мокрым|I was wet
l2-07|q|I was hot|was I hot
l2-08|q|I was bold|was I bold
l2-09|r|Я был злым?|was I mean
l2-10|r|Я был худым?|was I thin
l2-11|t|Он был там|he was there
l2-12|t|Он был худым|he was thin
l2-13|t|Он был смелым|he was bold
l2-14|t|Он был злым|he was mean
l2-15|t|Его ударили|he was hit
l2-16|q|He was fat|was he fat
l2-17|q|He was shy|was he shy
l2-18|r|Он был здесь?|was he here
l2-19|r|Он был мокрым?|was he wet
l2-20|t|Она была грустной|she was sad
l2-21|t|Она была застенчивой|she was shy
l2-22|t|Она была здесь|she was here
l2-23|t|Она была худой|she was thin
l2-24|t|Она была там|she was there
l2-25|q|She was bold|was she bold
l2-26|q|She was mean|was she mean
l2-27|r|Она была мокрой?|was she wet
l2-28|r|Она была толстой?|was she fat
l2-29|t|Было жарко|it was hot
l2-30|t|Это было жестко|it was tough
l2-31|t|Это было здесь|it was here
l2-32|t|Это было там|it was there
l2-33|q|It was good|was it good
l2-34|q|Cat was fat|was a cat fat
l2-35|r|Это было подло?|was it mean
l2-36|r|Это было грустно?|was it sad
l2-37|t|Ты был смелым|you were bold
l2-38|t|Ты был грустным|you were sad
l2-39|t|Вы были здесь|you were here
l2-40|t|Вы были там|you were there
l2-41|t|Тебя ударили|you were hit
l2-42|q|You were shy|were you shy
l2-43|q|You were mean|were you mean
l2-44|r|Ты был мокрым?|were you wet
l2-45|r|Вы были рано?|were you early
l2-46|r|Ты был толстым?|were you fat
l2-47|t|Мы были здесь|we were here
l2-48|t|Мы были там|we were there
l2-49|t|Мы были мокрыми|we were wet
l2-50|t|Мы были смелыми|we were bold
l2-51|t|Мы были грустными|we were sad
l2-52|q|We were hit|were we hit
l2-53|q|We were bad|were we bad
l2-54|r|Мы были недобрыми?|were we mean
l2-55|r|Мы были ясными?|were we clear
l2-56|r|Мы были толстыми?|were we fat
l2-57|t|Они были здесь|they were here
l2-58|t|Они были там|they were there
l2-59|t|Они были злыми|they were mean
l2-60|t|Они были грустными|they were sad
l2-61|t|Они были мокрыми|they were wet
l2-62|q|They were bold|were they bold
l2-63|q|They were shy|were they shy
l2-64|r|Их ударили?|were they hit
l2-65|r|Они были толстыми?|were they fat
l2-66|r|Они были худыми?|were they thin
// режим зверя: отрицания и отрицательные вопросы
l2-n01|n|I was sad|I was not sad
l2-n02|n|I was mean|I was not mean
l2-n03|n|I was fat|I was not fat
l2-n04|n|He was shy|He was not shy
l2-n05|n|He was hit|He was not hit
l2-n06|n|She was bold|She was not bold
l2-n07|n|She was thin|She was not thin
l2-n08|n|It was hot|It was not hot
l2-n09|n|It was wet|It was not wet
l2-n10|n|You were here|You were not here
l2-n11|n|You were there|You were not there
l2-n12|n|We were sad|We were not sad
l2-n13|n|We were hit|We were not hit
l2-n14|n|They were mean|They were not mean
l2-n15|n|They were bold|They were not bold
l2-n16|nq|You were shy|were you not shy
l2-n17|nq|He was thin|was he not thin
l2-n18|nq|She was sad|was she not sad
l2-n19|nq|It was hot|was it not hot
l2-n20|nq|You were wet|were you not wet
l2-n21|nq|He was there|was he not there
l2-n22|nq|She was here|was she not here
l2-n23|nq|It was cool|was it not cool
l2-n24|nq|We were bold|were we not bold
l2-n25|nq|We were hit|were we not hit
l2-n26|nq|They were mean|were they not mean
l2-n27|nq|They were thin|were they not thin
l2-n28|nq|I was shy|was I not shy
l2-n29|nq|You were fat|were you not fat
l2-n30|nq|He was here|was he not here
`;

const L3 = `
l3-01|t|Я буду там|I will be there
l3-02|t|Я буду в офисе|I will be at the office
l3-03|t|Я буду сыт|I will be full
l3-04|t|Я буду не спящим|I will be awake
l3-05|t|Я буду один|I will be alone
l3-06|t|Я буду спокоен|I will be calm
l3-07|q|I will be late|will I be late
l3-08|q|I will be tired|will I be tired
l3-09|r|Я буду следующим?|will I be next
l3-10|r|Я буду в безопасности?|will I be safe
l3-11|t|Он будет полицейским|he will be a cop
l3-12|t|Он будет дома|he will be at home
l3-13|t|Он будет аккуратен|he will be tidy
l3-14|t|Он будет в школе|he will be at school
l3-15|t|Он будет спокоен|he will be calm
l3-16|q|He will be late|will he be late
l3-17|q|He will be angry|will he be angry
l3-18|r|Он будет спокоен?|will he be calm
l3-19|r|Он будет там?|will he be there
l3-20|t|Она будет врачом|she will be a doctor
l3-21|t|Она будет дома|she will be at home
l3-22|t|Она будет обеспокоена|she will be worried
l3-23|t|Она будет в школе|she will be at school
l3-24|t|Она будет обеспокоена|she will be worried
l3-25|q|She will be awake|will she be awake
l3-26|q|She will be late|will she be late
l3-27|r|Она будет одна?|will she be alone
l3-28|r|Она будет там?|will she be there
l3-29|t|Будет холодно|it will be cold
l3-30|t|Будет легко|it will be easy
l3-31|t|Будет поздно|it will be late
l3-32|t|Это будет весело|it will be fun
l3-33|q|It will be hot|will it be hot
l3-34|q|It will be full|will it be full
l3-35|r|Это будет легко?|will it be easy
l3-36|r|Будет дождливо?|will it be rainy
l3-37|t|Ты будешь прав|you will be right
l3-38|t|Вы будете дома|you will be at home
l3-39|t|Ты будешь мудр|you will be wise
l3-40|t|Ты будешь аккуратен|you will be tidy
l3-41|t|Вы будете полны решимости|you will be determined
l3-42|q|You will be late|will you be late
l3-43|q|You will be awake|will you be awake
l3-44|r|Ты будешь дома?|will you be at home
l3-45|r|Вы будете в порядке?|will you be fine
l3-46|r|Ты будешь там?|will you be there
l3-47|t|Мы будем друзьями|we will be friends
l3-48|t|Мы будем полны решимости|we will be determined
l3-49|t|Мы будем дома|we will be at home
l3-50|t|Мы будем там|we will be there
l3-51|t|Мы будем спокойны|we will be calm
l3-52|q|We will be late|will we be late
l3-53|q|We will be next|will we be next
l3-54|r|Мы будем в безопасности?|will we be safe
l3-55|r|Мы будем одни?|will we be alone
l3-56|r|Мы будем в порядке?|will we be fine
l3-57|t|Они будут дома|they will be at home
l3-58|t|Они будут мудры|they will be wise
l3-59|t|Они будут там|they will be there
l3-60|t|Они будут в школе|they will be at school
l3-61|t|Они будут полны решимости|they will be determined
l3-62|q|They will be late|will they be late
l3-63|q|They will be worried|will they be worried
l3-64|r|Они будут обеспокоены?|will they be worried
l3-65|r|Они будут друзьями?|will they be friends
l3-66|r|Они будут в безопасности?|will they be safe
l3-67|t|Будет темно|It will be dark
// режим зверя: отрицания и отрицательные вопросы
l3-n01|n|I will be late|I will not be late
l3-n02|n|I will be awake|I will not be awake
l3-n03|n|I will be alone|I will not be alone
l3-n04|n|He will be angry|He will not be angry
l3-n05|n|He will be a cop|He will not be a cop
l3-n06|n|She will be at home|She will not be at home
l3-n07|n|She will be a doctor|She will not be a doctor
l3-n08|n|It will be cold|It will not be cold
l3-n09|n|It will be rainy|It will not be rainy
l3-n10|n|You will be late|You will not be late
l3-n11|n|You will be tidy|You will not be tidy
l3-n12|n|We will be determined|We will not be determined
l3-n13|n|We will be there|We will not be there
l3-n14|n|They will be at school|They will not be at school
l3-n15|n|They will be awake|They will not be awake
l3-n16|nq|You will be there|will you not be there
l3-n17|nq|He will be calm|will he not be calm
l3-n18|nq|She will be late|will she not be late
l3-n19|nq|It will be hot|will it not be hot
l3-n20|nq|You will be tidy|will you not be tidy
l3-n21|nq|He will be at school|will he not be at school
l3-n22|nq|She will be worried|will she not be worried
l3-n23|nq|It will be easy|will it not be easy
l3-n24|nq|We will be late|will we not be late
l3-n25|nq|We will be there|will we not be there
l3-n26|nq|They will be worried|will they not be worried
l3-n27|nq|They will be at home|will they not be at home
l3-n28|nq|I will be next|will I not be next
l3-n29|nq|You will be at home|will you not be at home
l3-n30|nq|He will be there|will he not be there`;
