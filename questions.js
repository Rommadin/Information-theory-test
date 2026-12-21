// База вопросов: 110 вопросов по теории информации.
// Формат: id, q (вопрос), correct (верный ответ), wrong (3 правдоподобных дистрактора), why (пояснение).
// Формулировки вопросов — исходные; варианты ответа подобраны сопоставимыми по длине.
const QUESTIONS = [
  {
    id: 1,
    q: "Who is considered the founder of Information Theory?",
    correct: "Claude Shannon",
    wrong: [
      "Alan Turing",
      "Charles Babbage",
      "John von Neumann"
    ],
    why: "Клод Шеннон заложил основы теории информации в работе «A Mathematical Theory of Communication» (1948)."
  },
  {
    id: 2,
    q: "What does Information Theory study?",
    correct: "The fundamental limits of communication and information storage",
    wrong: [
      "The structure and operation of computer networks and the Internet",
      "The design and architecture of computer processors and chips",
      "The development and syntax of modern programming languages and compilers"
    ],
    why: "Теория информации изучает фундаментальные пределы передачи и хранения информации, а не устройство сетей, процессоров или языков программирования."
  },
  {
    id: 3,
    q: "How is an information source modeled in Information Theory?",
    correct: "As a random variable",
    wrong: [
      "As a computer program",
      "As a database",
      "As a fixed constant"
    ],
    why: "Источник моделируется случайной величиной (или последовательностью случайных величин) с вероятностным распределением."
  },
  {
    id: 4,
    q: "What are the two fundamental theorems in Shannon's paper?",
    correct: "The source coding theorem and the channel coding theorem",
    wrong: [
      "The compression theorem and the data storage theorem",
      "The signal processing theorem and the receiver decoding theorem",
      "The digital transmission theorem and the channel noise theorem"
    ],
    why: "Теорема о кодировании источника устанавливает предел сжатия, а теорема о кодировании канала — предел надёжной передачи."
  },
  {
    id: 5,
    q: "What is the main purpose of the source coding theorem?",
    correct: "To establish the fundamental limit of data compression",
    wrong: [
      "To define the structure and protocols of a communication network",
      "To establish the maximum clock speed of a computer processor",
      "To remove all noise from a communication channel completely"
    ],
    why: "Без потерь источник можно сжать до его энтропийной скорости, но не сильнее — это и утверждает теорема о кодировании источника."
  },
  {
    id: 6,
    q: "What is channel capacity?",
    correct: "The maximum rate of reliable transmission through a channel",
    wrong: [
      "The minimum possible size of a compressed data file",
      "The number of devices that can be connected to a local network",
      "The total storage space available on a computer hard disk"
    ],
    why: "Пропускная способность — это наибольшая скорость, при которой вероятность ошибки можно сделать сколь угодно малой."
  },
  {
    id: 7,
    q: "Why may the received signal be different from the transmitted signal?",
    correct: "Because noise may affect the signal",
    wrong: [
      "Because the source changes the message",
      "Because the transmitter deletes the message",
      "Because the receiver adds new data"
    ],
    why: "Шум и искажения в канале делают принятый сигнал случайной функцией переданного."
  },
  {
    id: 8,
    q: "What is the main idea of the concept \"information is digital\"?",
    correct: "Information transmission can be represented by 0s and 1s",
    wrong: [
      "Information must be transmitted using analog signals",
      "Information can only contain numerical data and nothing else",
      "Information must be stored and processed only as images"
    ],
    why: "Идея цифрового представления: информация сводится к последовательности дискретных символов, обычно битов, а аналоговый сигнал можно оцифровать."
  },
  {
    id: 9,
    q: "What is a discrete random variable?",
    correct: "A variable that takes values from a defined set of outcomes",
    wrong: [
      "A variable that always has the same fixed value in every trial",
      "A variable that cannot have probabilities attached to its outcomes",
      "A variable that stores and processes text characters only"
    ],
    why: "Дискретная случайная величина имеет конечный или счётный алфавит значений."
  },
  {
    id: 10,
    q: "What is the alphabet of a random variable X?",
    correct: "The set of all possible values of X",
    wrong: [
      "The number of experiments performed to observe X",
      "The set of all random variables related to X",
      "The probability of each outcome of X"
    ],
    why: "Алфавит — все возможные значения переменной. Значения с нулевой вероятностью входят в алфавит, но не в носитель."
  },
  {
    id: 11,
    q: "What does the probability distribution P(X) describe?",
    correct: "The probabilities of the possible values of X",
    wrong: [
      "The order in which independent random events occur",
      "The number of possible variables in a model",
      "The relationship between two computers on a network"
    ],
    why: "Распределение P(X) сопоставляет каждому значению x вероятность P(X = x)."
  },
  {
    id: 12,
    q: "What is the support of a random variable?",
    correct: "The set of outcomes with non-zero probability",
    wrong: [
      "The set of all outcomes with zero probability",
      "The set of all possible random variables in a model",
      "The average value of the variable over repeated trials"
    ],
    why: "Носитель — значения, которые действительно могут появиться с положительной вероятностью; он уже алфавита."
  },
  {
    id: 13,
    q: "When are two random variables independent?",
    correct: "When joint probability equals the product of individual probabilities",
    wrong: [
      "When one variable completely determines the value of the other one",
      "When both variables always have probability equal to exactly zero",
      "When both of them always take exactly the same value in every single trial"
    ],
    why: "Независимость означает факторизацию совместного распределения в произведение маргинальных: P(X,Y) = P(X)P(Y)."
  },
  {
    id: 14,
    q: "What does mutual independence mean?",
    correct: "All random variables are independent of each other as a group",
    wrong: [
      "At least one random variable depends on all the others in the group",
      "Only the first two variables are independent of each other",
      "All random variables have the same probability distribution and entropy"
    ],
    why: "Взаимная независимость сильнее попарной: совместное распределение должно распадаться в произведение всех маргинальных для любых подмножеств."
  },
  {
    id: 15,
    q: "What is pairwise independence?",
    correct: "Every pair of random variables is independent",
    wrong: [
      "All variables have the same values",
      "All variables are mutually independent",
      "Only the first and last variables are independent"
    ],
    why: "Попарная независимость означает, что независима каждая пара переменных; для трёх и более переменных она не гарантирует взаимную независимость (пример: Z = X ⊕ Y)."
  },
  {
    id: 16,
    q: "What is conditional independence?",
    correct: "When two random variables are independent given a third variable",
    wrong: [
      "When one of the random variables has no possible outcomes at all",
      "When two random variables always take exactly the same value",
      "When all random variables have equal probabilities and equal entropy"
    ],
    why: "Условная независимость означает, что при известном Y совместное распределение X и Z факторизуется в произведение условных."
  },
  {
    id: 17,
    q: "In the Markov chain X → Y → Z, what is the relationship between X and Z?",
    correct: "X and Z are conditionally independent given Y",
    wrong: [
      "The variable Z does not depend on Y in any way",
      "X and Y are always independent of each other",
      "X and Z always take the same value in the chain"
    ],
    why: "В марковской цепи X → Y → Z выполняется условная независимость X и Z при известном Y, то есть I(X; Z | Y) = 0."
  },
  {
    id: 18,
    q: "What does conditional independence of X and Z given Y mean?",
    correct: "X and Z are independent when the value of Y is known",
    wrong: [
      "X and Z are always independent without any conditions",
      "The variable Y is independent of both X and Z in every case",
      "X and Z always have exactly the same values in every case"
    ],
    why: "Условная независимость — это независимость после фиксации условия Y: I(X; Z | Y) = 0."
  },
  {
    id: 19,
    q: "What is a Markov chain?",
    correct: "A sequence where each random variable depends on the previous one",
    wrong: [
      "A group of random variables that all have exactly the same values",
      "A set of random variables that all have exactly equal probabilities",
      "A sequence of random variables that are all mutually independent"
    ],
    why: "Марковская цепь: каждый символ зависит только от непосредственного предшественника, поэтому P(x1,…,xn) = P(x1) P(x2|x1) … P(xn|x_{n−1})."
  },
  {
    id: 20,
    q: "What is the key property of three random variables X1, X2, and X3 forming a Markov chain?",
    correct: "X1 and X3 are conditionally independent when X2 is known",
    wrong: [
      "All three random variables are mutually independent of each other",
      "X1 and X2 are independent of each other in the chain",
      "X2 and X3 are always independent of each other in the chain"
    ],
    why: "Для марковской цепи X1 → X2 → X3 выполняется условная независимость X1 и X3 при известном X2: I(X1; X3 | X2) = 0."
  },
  {
    id: 21,
    q: "What happens when the order of a Markov chain is reversed?",
    correct: "It remains a Markov chain with the same joint distribution",
    wrong: [
      "It is no longer a Markov chain for any non-uniform distribution",
      "All of the random variables become equal to each other",
      "It becomes a set of mutually independent random variables"
    ],
    why: "Марковское свойство симметрично относительно обращения порядка: X1 → X2 → X3 влечёт X3 → X2 → X1."
  },
  {
    id: 22,
    q: "What is a Markov subchain?",
    correct: "A subsequence of a Markov chain that is also a Markov chain",
    wrong: [
      "A sequence of random variables that all have equal probabilities",
      "A sequence of random variables that are all independent",
      "A Markov chain that consists of only a single random variable"
    ],
    why: "Любая подцепь марковской цепи (в том числе по не подряд идущим индексам) снова является марковской цепью."
  },
  {
    id: 23,
    q: "What are the four main Shannon information measures?",
    correct: "Entropy, conditional entropy, mutual information, and conditional mutual information",
    wrong: [
      "Probability, mathematical expectation, variance, and standard deviation of random variables",
      "Information, noise, signal power, and channel capacity of a communication link",
      "Source coding, channel coding, compression, and reliable transmission of data"
    ],
    why: "Четыре основные меры Шеннона: H(X), H(Y|X), I(X;Y) и I(X;Y|Z)."
  },
  {
    id: 24,
    q: "What does entropy measure?",
    correct: "The uncertainty of a random variable",
    wrong: [
      "The number of possible random variables",
      "The size of a computer file",
      "The speed of information transmission"
    ],
    why: "Энтропия — средняя неопределённость исхода случайной величины."
  },
  {
    id: 25,
    q: "What is the unit of entropy when the logarithm has base 2?",
    correct: "Bit",
    wrong: [
      "Byte",
      "Second",
      "Hertz"
    ],
    why: "При логарифме по основанию 2 энтропия измеряется в битах; при натуральном логарифме — в натах."
  },
  {
    id: 26,
    q: "What does the entropy of a random variable depend on?",
    correct: "Its probability distribution",
    wrong: [
      "The size of the memory where it is stored",
      "The number of computers using it",
      "The actual values of its outcomes"
    ],
    why: "Энтропия зависит от вероятностей, но не от того, какими числами обозначены исходы."
  },
  {
    id: 27,
    q: "When does a binary entropy function reach its maximum value?",
    correct: "When both outcomes have equal probability",
    wrong: [
      "When the first outcome is certain to happen",
      "When both outcomes have probability equal to zero",
      "When the second outcome is impossible to observe"
    ],
    why: "Функция h(p) = −p log2 p − (1−p) log2(1−p) максимальна при p = 1/2 и равна 1 биту."
  },
  {
    id: 28,
    q: "What does conditional entropy H(Y|X) measure?",
    correct: "The uncertainty of Y when X is known",
    wrong: [
      "The uncertainty of X when Y is unknown",
      "The number of values of X and Y",
      "The probability that X and Y are independent"
    ],
    why: "H(Y|X) — сколько в среднем остаётся неизвестного про Y, если X уже известен."
  },
  {
    id: 29,
    q: "What is joint entropy H(X,Y)?",
    correct: "The total uncertainty of the two variables X and Y",
    wrong: [
      "The probability that the two variables X and Y are equal",
      "The uncertainty of the variable X considered on its own",
      "The uncertainty of the variable Y considered on its own"
    ],
    why: "Совместная энтропия — неопределённость пары; по цепному правилу H(X,Y) = H(X) + H(Y|X)."
  },
  {
    id: 30,
    q: "What is the main meaning of mutual information between X and Y?",
    correct: "The amount of information about X obtained by knowing Y",
    wrong: [
      "The probability that the two variables X and Y are equal",
      "The total number of possible values of X and Y",
      "The uncertainty that remains when neither variable is known"
    ],
    why: "I(X;Y) = H(X) − H(X|Y) показывает, насколько знание одной величины уменьшает неопределённость другой."
  },
  {
    id: 31,
    q: "What is a special property of mutual information I(X;Y)?",
    correct: "It is symmetric in the variables X and Y",
    wrong: [
      "It is always equal to zero for any X and Y",
      "It is always greater than the entropy of the variable X",
      "It depends only on the single variable X"
    ],
    why: "Взаимная информация симметрична: I(X;Y) = I(Y;X), и всегда неотрицательна."
  },
  {
    id: 32,
    q: "What does conditional mutual information measure?",
    correct: "The information shared by X and Y when Z is already known",
    wrong: [
      "The total uncertainty of three independent random variables",
      "The probability that three random variables are all equal",
      "The information stored in a computer memory or on a disk"
    ],
    why: "I(X;Y|Z) — сколько информации об X содержит Y после того, как значение Z уже известно."
  },
  {
    id: 33,
    q: "What is another name for variational distance?",
    correct: "L1 distance, or total variation distance",
    wrong: [
      "Hamming distance between two binary strings",
      "Euclidean distance between probability vectors",
      "Squared Manhattan distance between distributions"
    ],
    why: "Вариационное расстояние также называют расстоянием L1 (или полной вариации): V(P,Q) = ½ Σ |P(x) − Q(x)|."
  },
  {
    id: 34,
    q: "What does variational distance measure?",
    correct: "The difference between two probability distributions",
    wrong: [
      "The number of random variables in a probabilistic system",
      "The number of possible outcomes of a random experiment",
      "The entropy of a single discrete random variable in bits"
    ],
    why: "Вариационное расстояние V(P,Q) = ½ Σ|P(x)−Q(x)| равно максимальному расхождению вероятностей одного и того же события."
  },
  {
    id: 35,
    q: "What is the main purpose of the chain rule for entropy?",
    correct: "To express joint entropy as a sum of conditional entropies",
    wrong: [
      "To measure the distance between two probability distributions",
      "To calculate the probability of a particular random event",
      "To determine whether two random variables are independent"
    ],
    why: "Цепное правило раскладывает совместную энтропию на последовательность условных энтропий."
  },
  {
    id: 36,
    q: "What does the chain rule for entropy describe?",
    correct: "The joint entropy expressed as a sum of conditional entropies",
    wrong: [
      "The relationship between two or more independent events",
      "The maximum amount of information that can be stored in a variable",
      "The total probability of all possible outcomes of an experiment"
    ],
    why: "Совместная энтропия равна сумме условных энтропий, добавляемых по одной переменной."
  },
  {
    id: 37,
    q: "What does informational divergence measure?",
    correct: "The difference between two probability distributions",
    wrong: [
      "The number of possible outcomes of an experiment",
      "The uncertainty of a single random variable in bits",
      "The amount of information stored in a computer memory device"
    ],
    why: "Дивергенция Кульбака–Лейблера D(P||Q) = Σ P(x) log(P(x)/Q(x)) показывает потери при замене истинного P на Q."
  },
  {
    id: 38,
    q: "Is informational divergence symmetric?",
    correct: "No, D(p||q) is not equal to D(q||p) in general",
    wrong: [
      "Yes, it is always symmetric for every pair of distributions",
      "Yes, but only for independent random variables",
      "No, because informational divergence is always zero"
    ],
    why: "Информационная дивергенция направлена: перестановка P и Q в общем случае меняет результат."
  },
  {
    id: 39,
    q: "When is informational divergence equal to zero?",
    correct: "When the two probability distributions are equal",
    wrong: [
      "When the two distributions have completely different supports",
      "When both probability distributions are deterministic",
      "When all of the probabilities are equal to zero"
    ],
    why: "D(P||Q) = 0 тогда и только тогда, когда распределения совпадают (P = Q почти всюду)."
  },
  {
    id: 40,
    q: "What is the main idea of the log-sum inequality?",
    correct: "It provides a lower bound for a sum of logarithmic terms",
    wrong: [
      "It measures the distance between two random variables",
      "It determines whether two random variables are independent",
      "It calculates the entropy of a binary random variable in bits"
    ],
    why: "Неравенство лог-суммы: Σ a_i log(a_i/b_i) ≥ (Σ a_i) log((Σ a_i)/(Σ b_i)), равенство при постоянном отношении a_i/b_i."
  },
  {
    id: 41,
    q: "What does Pinsker's inequality connect?",
    correct: "Informational divergence and variational distance",
    wrong: [
      "Entropy and conditional entropy of random variables",
      "Probability and mathematical expectation of random events",
      "Mutual information and channel capacity of a link"
    ],
    why: "Неравенство Пинскера связывает дивергенцию Кульбака–Лейблера с вариационным расстоянием: малость дивергенции гарантирует малость вариационного расстояния."
  },
  {
    id: 42,
    q: "When is conditional mutual information equal to zero?",
    correct: "When X and Y are conditionally independent given Z",
    wrong: [
      "When X and Y are mutually dependent on each other",
      "When X and Y always take exactly the same value",
      "When the variable Z is deterministic and completely known"
    ],
    why: "I(X;Y|Z) = 0 тогда и только тогда, когда X и Y условно независимы при известном Z."
  },
  {
    id: 43,
    q: "What can we say about Shannon's information measures?",
    correct: "All Shannon's information measures are non-negative",
    wrong: [
      "All Shannon's information measures are always equal",
      "All Shannon's information measures are negative",
      "All Shannon's information measures are infinite"
    ],
    why: "Все четыре базовые меры Шеннона — H(X), H(Y|X), I(X;Y), I(X;Y|Z) — всегда неотрицательны."
  },
  {
    id: 44,
    q: "When is the entropy of a random variable equal to zero?",
    correct: "When the random variable is deterministic",
    wrong: [
      "When the variable is independent of another variable",
      "When all outcomes have equal probabilities",
      "When the variable has many possible values"
    ],
    why: "Энтропия равна нулю только у вырожденного распределения, когда один исход имеет вероятность 1."
  },
  {
    id: 45,
    q: "When is conditional entropy H(Y|X) equal to zero?",
    correct: "When Y is a function of X",
    wrong: [
      "When X is deterministic",
      "When X and Y are independent",
      "When Y has many possible values"
    ],
    why: "H(Y|X) = 0 означает, что по значению X значение Y определяется однозначно; обратное включение не обязательно."
  },
  {
    id: 46,
    q: "When is mutual information between X and Y equal to zero?",
    correct: "When X and Y are independent random variables",
    wrong: [
      "When X and Y always take exactly the same value",
      "When X completely determines the value of Y",
      "When X and Y have the same probability distribution"
    ],
    why: "I(X;Y) = 0 тогда и только тогда, когда X и Y независимы."
  },
  {
    id: 47,
    q: "What does the theorem \"Conditioning does not increase entropy\" mean?",
    correct: "Extra information can only reduce or maintain uncertainty",
    wrong: [
      "Knowing additional information makes all variables independent",
      "Knowing more information always increases uncertainty",
      "Conditional entropy is always equal to zero for any variables"
    ],
    why: "Дополнительное знание не может увеличить неопределённость: H(Y|X) ≤ H(Y), а H(Y|X,Z) ≤ H(Y|X)."
  },
  {
    id: 48,
    q: "When is conditional entropy H(Y|X) equal to H(Y)?",
    correct: "When X and Y are independent random variables",
    wrong: [
      "When Y has a uniform probability distribution",
      "When X completely determines the value of Y",
      "When X and Y always take exactly the same value"
    ],
    why: "Если X и Y независимы, знание X ничего не даёт про Y, поэтому H(Y|X) = H(Y)."
  },
  {
    id: 49,
    q: "What is the Independence Bound for Entropy?",
    correct: "Joint entropy is less than or equal to the sum of individual entropies",
    wrong: [
      "Joint entropy is always equal to zero for any pair of random variables",
      "Joint entropy is always equal to the product of individual entropies",
      "Joint entropy is always strictly greater than individual entropies"
    ],
    why: "Совместная энтропия не превосходит суммы энтропий: H(X1,…,Xn) ≤ Σ H(Xi), равенство — ровно для взаимно независимых переменных."
  },
  {
    id: 50,
    q: "When does joint entropy equal the sum of individual entropies?",
    correct: "When all random variables are mutually independent",
    wrong: [
      "When all random variables have exactly the same values",
      "When all random variables have the same distribution",
      "When all random variables are dependent on each other"
    ],
    why: "Равенство в независимостной границе достигается тогда и только тогда, когда переменные взаимно независимы."
  },
  {
    id: 51,
    q: "What is the main idea of the data processing theorem?",
    correct: "Processing data cannot increase the information about the source",
    wrong: [
      "Processing data makes all the random variables independent",
      "Processing data always increases the amount of information",
      "Processing data always reduces the entropy of the original data to zero"
    ],
    why: "Обработка данных не создаёт новую информацию об источнике: в цепи X → Y → Z выполняется I(X; Z) ≤ I(X; Y)."
  },
  {
    id: 52,
    q: "According to the data processing theorem, what happens to mutual information after further processing?",
    correct: "It cannot increase",
    wrong: [
      "It becomes equal to one",
      "It always increases",
      "It remains infinite"
    ],
    why: "Обработка данных не увеличивает взаимную информацию: I(X; Z) ≤ I(X; Y), равенство возможно, только если Z сохраняет всю информацию об X, содержащуюся в Y."
  },
  {
    id: 53,
    q: "What is the maximum entropy of a random variable with a finite alphabet?",
    correct: "The logarithm of the alphabet size",
    wrong: [
      "The square of the alphabet size",
      "The number of probability distributions",
      "Zero, regardless of the alphabet size"
    ],
    why: "Максимум энтропии на конечном алфавите равен log2 |X| и достигается только при равномерном распределении."
  },
  {
    id: 54,
    q: "When does a random variable reach its maximum entropy?",
    correct: "When it has a uniform probability distribution",
    wrong: [
      "When all outcomes have different probabilities",
      "When it is deterministic and has only one outcome",
      "When only one outcome is possible in every trial"
    ],
    why: "Равномерное распределение максимизирует энтропию при фиксированном алфавите."
  },
  {
    id: 55,
    q: "What is Fano's inequality mainly used for?",
    correct: "To upper-bound conditional entropy using the error probability",
    wrong: [
      "To determine whether two random variables are independent",
      "To calculate the probability distribution of a random variable",
      "To measure the distance between two probability distributions"
    ],
    why: "Неравенство Фано связывает условную энтропию H(X|Y) с вероятностью ошибки и используется в доказательствах обратных теорем."
  },
  {
    id: 56,
    q: "What does a deterministic random variable have in terms of entropy?",
    correct: "Zero entropy",
    wrong: [
      "Maximum entropy",
      "Infinite entropy",
      "Negative entropy"
    ],
    why: "Если значение случайной величины известно заранее, неопределённости нет: H(X) = 0."
  },
  {
    id: 57,
    q: "What is the entropy rate of an information source?",
    correct: "The average entropy per letter of the source over time",
    wrong: [
      "The total number of different letters in the source alphabet",
      "The probability of transmitting an incorrect letter",
      "The total entropy of all the letters in the source"
    ],
    why: "Энтропийная скорость источника — предел средней энтропии на один символ: lim (1/n) H(X1,…,Xn)."
  },
  {
    id: 58,
    q: "What does it mean for an information source to be stationary?",
    correct: "Time-shifted blocks have the same joint distribution",
    wrong: [
      "All random variables are independent of one another",
      "All random variables always have the same value over time",
      "The entropy of every individual letter of the source is zero"
    ],
    why: "Стационарность означает, что распределения вероятностей не меняются при сдвиге по времени; независимые одинаково распределённые символы — лишь частный случай."
  },
  {
    id: 59,
    q: "What is the main purpose of an information diagram?",
    correct: "To represent Shannon's information measures using set theory",
    wrong: [
      "To calculate the probability of every possible random event",
      "To show how the values of random variables change over time",
      "To represent communication channels and their noise as directed graphs"
    ],
    why: "Информационная диаграмма представляет меры Шеннона как аддитивную знаковую меру на множествах и их пересечениях (аналог диаграмм Венна)."
  },
  {
    id: 60,
    q: "What set operation corresponds to the comma between random variables in information theory?",
    correct: "Union",
    wrong: [
      "Intersection",
      "Set difference",
      "Complement"
    ],
    why: "В информационных диаграммах запятая соответствует объединению множеств: μ(X ∪ Y) = H(X, Y)."
  },
  {
    id: 61,
    q: "What set operation corresponds to the semicolon between random variables in information theory?",
    correct: "Intersection",
    wrong: [
      "Union",
      "Set difference",
      "Complement"
    ],
    why: "В информационных диаграммах запятая соответствует объединению множеств, а точка с запятой — пересечению."
  },
  {
    id: 62,
    q: "How is mutual information between two random variables represented in set theory?",
    correct: "As the intersection of their corresponding sets",
    wrong: [
      "As the difference between their corresponding sets",
      "As the complement of their corresponding sets",
      "As the union of their corresponding sets"
    ],
    why: "В информационной диаграмме взаимная информация — мера пересечения множеств X и Y."
  },
  {
    id: 63,
    q: "What is the main purpose of introducing the I-measure?",
    correct: "To establish a formal link between information theory and set theory",
    wrong: [
      "To calculate the probability of errors occurring in a communication system",
      "To determine how many random variables are needed to model a source",
      "To measure how fast information can be transmitted through a channel"
    ],
    why: "I-мера формализует информационные диаграммы: операции над множествами соответствуют выражениям из мер Шеннона."
  },
  {
    id: 64,
    q: "What does the inclusion-exclusion formula calculate?",
    correct: "The measure of a union using measures of sets and their intersections",
    wrong: [
      "The measure of an empty set calculated using the measure of its complement",
      "The total number of non-empty atoms contained in a finite set field",
      "The joint probability of two mutually independent random variables"
    ],
    why: "Мера объединения равна сумме мер минус мера пересечения; на этом основаны вычисления по информационным диаграммам."
  },
  {
    id: 65,
    q: "What does it mean for the I-measure to be consistent with Shannon's information measures?",
    correct: "It represents entropy, mutual information, and their conditional versions correctly",
    wrong: [
      "It assigns only strictly positive values to all non-empty sets and intersections",
      "It gives exactly the same numerical value to every information measure and every set",
      "It represents only joint entropy of sets and ignores all other Shannon measures"
    ],
    why: "Согласованность означает, что мера каждого множества и пересечения совпадает с соответствующей мерой Шеннона: H(X), H(Y|X), I(X;Y), I(X;Y|Z) и т. д."
  },
  {
    id: 66,
    q: "Is the I-measure always non-negative for two random variables?",
    correct: "Yes, all its values are non-negative",
    wrong: [
      "Only when the variables are independent",
      "Only when the variables have uniform distributions",
      "No, it can always take negative values"
    ],
    why: "Для двух переменных атомы равны H(X|Y), I(X;Y) и H(Y|X) и все неотрицательны. Отрицательные атомы появляются начиная с трёх переменных."
  },
  {
    id: 67,
    q: "What is the main purpose of information diagrams?",
    correct: "To visually represent and analyze relationships between information measures",
    wrong: [
      "To calculate the maximum speed of information transmission over a noisy channel",
      "To represent the physical structure and topology of a communication network",
      "To show the probability distribution of a single random variable over time"
    ],
    why: "Информационные диаграммы позволяют выводить и проверять тождества и неравенства для мер Шеннона средствами теории множеств."
  },
  {
    id: 68,
    q: "What happens to the I-measure for random variables forming a Markov chain?",
    correct: "It becomes non-negative and can be treated as a measure",
    wrong: [
      "It is always equal to zero for every atom and intersection",
      "It becomes negative for every atom and intersection",
      "It no longer represents any Shannon information measures at all"
    ],
    why: "Для переменных, образующих марковскую цепь, I-мера неотрицательна на всех атомах и потому может рассматриваться как обычная мера; например, в цепи X → Y → Z атом I(X; Z | Y) равен нулю."
  },
  {
    id: 69,
    q: "What is required to achieve perfect secrecy in a cryptosystem?",
    correct: "The plaintext and ciphertext must be statistically independent",
    wrong: [
      "The plaintext and the secret key must be exactly identical to each other",
      "The secret key must always be shorter than the plaintext message",
      "The ciphertext must have zero entropy for every possible plaintext"
    ],
    why: "Совершенная секретность означает, что шифртекст не даёт информации о сообщении: I(M;C) = 0, то есть H(M|C) = H(M)."
  },
  {
    id: 70,
    q: "What does Shannon's Perfect Secrecy Theorem state about the key?",
    correct: "The entropy of the key must be at least the entropy of the plaintext",
    wrong: [
      "The entropy of the key must be zero for every possible plaintext message",
      "The entropy of the key must be less than the entropy of the plaintext",
      "The key and plaintext must have the same probability distribution"
    ],
    why: "Для совершенной секретности необходимо H(K) ≥ H(M); одноразовый блокнот достигает равенства."
  },
  {
    id: 71,
    q: "What does the Imperfect Secrecy Theorem describe?",
    correct: "The minimum information leakage when the key has insufficient entropy",
    wrong: [
      "The exact conditions for plaintext and key to be statistically independent",
      "The maximum possible entropy of the ciphertext for a given key and message",
      "The probability that the random key generator produces an incorrect key"
    ],
    why: "Теорема о несовершенной секретности: при недостаточной энтропии ключа утечка информации I(M;C) = H(M) − H(M|C) не меньше H(M) − H(K), то есть H(K) ≥ H(M|C)."
  },
  {
    id: 72,
    q: "What are Shannon-type inequalities?",
    correct: "Information inequalities implied by the basic information inequalities",
    wrong: [
      "Inequalities that apply only to mutually independent random variables",
      "Inequalities that in fact always hold as exact equalities for all variables",
      "Inequalities that can be proved only by computer numerical experiments"
    ],
    why: "Шенноновские неравенства следуют из базовых неравенств неотрицательности информационных мер (энтропии, условной энтропии, взаимной информации)."
  },
  {
    id: 73,
    q: "What is a source code in information theory?",
    correct: "A mapping from source symbols to finite sequences of code symbols",
    wrong: [
      "A mapping from source probabilities to arbitrary random variables",
      "A mapping from code symbols to probability distributions of messages",
      "A method for calculating the entropy rate of an information source"
    ],
    why: "Код источника сопоставляет сообщениям (или блокам) источника кодовые слова над кодовым алфавитом."
  },
  {
    id: 74,
    q: "What does it mean for a code to be uniquely decodable?",
    correct: "Every encoded sequence can be decoded into exactly one source sequence",
    wrong: [
      "Every source symbol must have a unique probability assigned to it",
      "No codeword in the code can contain the binary symbol 0 anywhere",
      "Every source symbol must have a codeword of exactly the same fixed length"
    ],
    why: "Однозначная декодируемость: никакая последовательность кодовых слов не может быть прочитана двумя разными способами."
  },
  {
    id: 75,
    q: "What does the Kraft inequality determine?",
    correct: "A necessary condition for a uniquely decodable code of given lengths",
    wrong: [
      "The minimum number of source symbols needed to represent all the data",
      "The maximum possible entropy of a discrete information source",
      "The probability of decoding an incorrect message at the receiver"
    ],
    why: "Неравенство Крафта–Макмиллана Σ D^(−l_i) ≤ 1 необходимо для существования однозначно декодируемого кода с заданными длинами (и достаточно для префиксного кода)."
  },
  {
    id: 76,
    q: "What is the expected length of a code?",
    correct: "The average codeword length weighted by the source probabilities",
    wrong: [
      "The total number of symbols contained in the source alphabet",
      "The total number of different codewords available in the complete codebook",
      "The length of the longest codeword in the entire prefix code"
    ],
    why: "Средняя длина кода — взвешенная по вероятностям сумма длин кодовых слов: L = Σ p_i l_i."
  },
  {
    id: 77,
    q: "What does the entropy bound state about a uniquely decodable code?",
    correct: "Its expected codeword length cannot be less than the source entropy",
    wrong: [
      "Its expected codeword length must be equal to zero for every source",
      "Its expected codeword length is always less than the source entropy",
      "Its expected codeword length must equal the longest codeword"
    ],
    why: "Средняя длина любого однозначно декодируемого кода не меньше энтропии источника: L ≥ H_D(X)."
  },
  {
    id: 78,
    q: "What is the redundancy of a uniquely decodable code?",
    correct: "The difference between its expected length and the source entropy",
    wrong: [
      "The total number of unused codewords in the complete codebook",
      "The difference between the lengths of the longest and shortest codewords",
      "The probability of decoding errors for a typical long source block"
    ],
    why: "Избыточность кода — превышение средней длины над энтропией: L − H_D(X) ≥ 0."
  },
  {
    id: 79,
    q: "What is a prefix code?",
    correct: "A code in which no codeword is a prefix of another codeword",
    wrong: [
      "A code that cannot be decoded unambiguously by any receiver",
      "A code in which every codeword starts with the binary symbol zero",
      "A code in which all of the codewords have exactly equal lengths"
    ],
    why: "Префиксный код: ни одно кодовое слово не является началом другого кодового слова."
  },
  {
    id: 80,
    q: "Why can prefix codes be decoded instantaneously?",
    correct: "The end of each codeword can be identified as soon as it is read",
    wrong: [
      "All of the codewords in the code have exactly the same fixed length",
      "The receiver already knows the entire source sequence before decoding",
      "Each codeword contains a special ending symbol or delimiter"
    ],
    why: "Как только прочитано кодовое слово, его нельзя спутать с началом более длинного, поэтому конец слова определяется сразу."
  },
  {
    id: 81,
    q: "What is the reaching probability of an internal node in a prefix code tree?",
    correct: "The sum of the probabilities of all leaves descending from that node",
    wrong: [
      "The total sum of the codeword lengths of all leaves in the code tree",
      "The probability of reaching the root of the code tree from any leaf",
      "The probability of selecting a specific branch at random from the node"
    ],
    why: "Вероятность достижения узла равна сумме вероятностей всех листьев в его поддереве."
  },
  {
    id: 82,
    q: "When is an internal node called balanced?",
    correct: "When all of its branches have equal probabilities",
    wrong: [
      "When its reaching probability is equal to zero in the tree",
      "When all its descendant leaves have equal codeword lengths",
      "When it has only one child node in the code tree"
    ],
    why: "Сбалансированный узел — тот, у которого все исходящие ветви имеют равные вероятности (в бинарном дереве — по половине вероятности узла)."
  },
  {
    id: 83,
    q: "How is the total redundancy of a prefix code related to local redundancies?",
    correct: "It is the sum of the local redundancies of all internal nodes",
    wrong: [
      "It is the average value of the local redundancy over all leaves",
      "It is equal to the total number of internal nodes in the code tree",
      "It is the product of the local redundancies of all internal nodes"
    ],
    why: "Избыточность префиксного кода равна сумме локальных избыточностей всех его внутренних узлов: R = Σ_v p(v) · r(v)."
  },
  {
    id: 84,
    q: "When does a prefix code achieve the entropy bound?",
    correct: "When all internal nodes in its code tree are balanced",
    wrong: [
      "When all of the source probabilities are exactly equal to each other",
      "When the code tree contains no internal nodes except the root",
      "When all of the codewords have exactly the same length"
    ],
    why: "Равенство L = H_D(X) достигается, когда все внутренние узлы кодового дерева сбалансированы (ветви равновероятны); тогда p_i = D^(−l_i) и длина кода точно равна энтропии."
  },
  {
    id: 85,
    q: "What does a typical sequence represent in information theory?",
    correct: "A sequence whose probability is consistent with the source entropy",
    wrong: [
      "A sequence in which all symbols must appear equally often in every block",
      "A sequence containing only the single most likely symbol of the source",
      "A sequence that has the highest probability among all possible sequences"
    ],
    why: "Типичная последовательность отражает вероятностную структуру источника: её эмпирическое распределение близко к истинному, а −(1/n) log P(x^n) близко к H."
  },
  {
    id: 86,
    q: "What is the main purpose of the encoder in a source block code?",
    correct: "To map a source sequence to an index",
    wrong: [
      "To calculate the channel capacity",
      "To estimate the original sequence from an index",
      "To add noise to the source sequence"
    ],
    why: "Кодер сопоставляет блок источника (последовательность символов) с индексом кодового слова; восстановление последовательности по индексу — задача декодера."
  },
  {
    id: 87,
    q: "When does a decoding error occur in a source block code?",
    correct: "When the reproduction differs from the original source sequence",
    wrong: [
      "When the entropy rate of the information source is strictly positive",
      "When the block length of the source code is greater than one",
      "When the encoder uses only a finite set of possible indices"
    ],
    why: "Ошибка декодирования — несовпадение восстановленного блока с исходным блоком источника."
  },
  {
    id: 88,
    q: "What is strong typicality based on?",
    correct: "The empirical distribution being close to the true distribution",
    wrong: [
      "The empirical entropy of the observed sequence being exactly equal to zero",
      "The probability of the observed sequence being equal to exactly one",
      "The sequence containing every possible symbol in the alphabet"
    ],
    why: "Сильная типичность требует, чтобы эмпирические частоты всех символов с P(a) > 0 были близки к P(a), а символы с P(a) = 0 не встречались."
  },
  {
    id: 89,
    q: "What is the main difference between weak and strong typicality?",
    correct: "Weak typicality uses empirical entropy, while strong typicality uses empirical distribution",
    wrong: [
      "Weak typicality considers joint distributions, while strong typicality considers only channel noise",
      "Weak typicality requires all symbol frequencies to be equal, while strong typicality does not",
      "Weak typicality applies to finite alphabets, while strong typicality applies to infinite ones"
    ],
    why: "Слабая типичность — про среднее −(1/n) log P(x^n), сильная — про сходимость эмпирических частот; для конечного алфавита сильная типичность влечёт слабую."
  },
  {
    id: 90,
    q: "Which alphabet can be used for strong typicality?",
    correct: "A finite alphabet with a probability distribution",
    wrong: [
      "Any countably infinite alphabet with probabilities",
      "Only a binary alphabet with two possible symbols",
      "Only a finite alphabet with equally likely symbols"
    ],
    why: "Сильная типичность определяется через эмпирические частоты символов, поэтому алфавит должен быть конечным."
  },
  {
    id: 91,
    q: "What is a Discrete Memoryless Channel (DMC)?",
    correct: "A channel where the output at each time depends only on the current input",
    wrong: [
      "A channel that does not introduce any noise into the transmitted signal",
      "A channel where the output at any time depends on all of the previous inputs",
      "A channel that can transmit only binary symbols at any time or rate"
    ],
    why: "ДКБП задаётся конечными алфавитами входа и выхода и вероятностями перехода p(y|x), не зависящими от предыдущих символов."
  },
  {
    id: 92,
    q: "What does the transition probability p(y|x) describe?",
    correct: "The probability of receiving output y when input x is transmitted",
    wrong: [
      "The probability of receiving any possible output symbol from the channel",
      "The probability that the communication channel has no noise at all",
      "The probability of transmitting the input symbol x into the channel"
    ],
    why: "p(y|x) — условная вероятность наблюдать на выходе y при переданном символе x."
  },
  {
    id: 93,
    q: "What is the memoryless property of a DMC?",
    correct: "Given the current input, the current output is independent of the past",
    wrong: [
      "The channel always produces the same output for every input symbol",
      "The current output is statistically independent of the current input symbol",
      "The channel remembers all previous transmission errors and inputs"
    ],
    why: "В дискретном канале без памяти выход в момент i зависит только от входа в этот момент: p(y^n|x^n) = ∏ p(y_i|x_i)."
  },
  {
    id: 94,
    q: "What does the direct part of the Channel Coding Theorem state?",
    correct: "Reliable communication with arbitrarily small error probability is possible below capacity",
    wrong: [
      "Every transmission through a noisy channel has zero error probability at any possible data rate",
      "Reliable communication is possible only at transmission rates above the channel capacity",
      "The error probability always increases significantly when the block length increases"
    ],
    why: "Прямая часть теоремы: любая скорость ниже пропускной способности достижима с исчезающе малой максимальной вероятностью ошибки."
  },
  {
    id: 95,
    q: "What does the converse part of the Channel Coding Theorem state?",
    correct: "At rates above channel capacity, the error probability cannot approach zero",
    wrong: [
      "At rates below channel capacity, the error probability approaches one",
      "The channel capacity increases with the total number of possible messages",
      "Any coding rate can be achieved with sufficiently long codewords and blocks"
    ],
    why: "Обратная часть: выше пропускной способности надёжная передача невозможна — вероятность ошибки не может быть сделана сколь угодно малой."
  },
  {
    id: 96,
    q: "What is the relationship between average and maximum probability of error?",
    correct: "The average error probability is less than or equal to the maximum error probability",
    wrong: [
      "Both the average and maximum error probabilities are always zero for every code",
      "The average probability of error is always greater than the maximum probability of error",
      "The maximum probability of error is always equal to the channel capacity of the link"
    ],
    why: "Средняя вероятность ошибки — это усреднение по всем сообщениям, поэтому она не превосходит максимальную: P_e,avg ≤ P_e,max."
  },
  {
    id: 97,
    q: "What is the main idea of the random coding scheme?",
    correct: "Generate many codewords independently according to an input distribution",
    wrong: [
      "Choose the codewords only after receiving the entire channel output sequence",
      "Transmit the messages directly without any encoding or modulation",
      "Use exactly the same codeword for every possible source message"
    ],
    why: "При случайном кодировании кодовые слова генерируются независимо по выбранному входному распределению, после чего оценивается средняя вероятность ошибки по ансамблю кодов."
  },
  {
    id: 98,
    q: "Why can the random coding theorem guarantee a good code but not necessarily a practical one?",
    correct: "Randomly constructed codes may require too much computation and storage",
    wrong: [
      "Randomly constructed codes always have a very high average error probability",
      "Randomly constructed codes cannot transmit binary messages reliably at any rate",
      "Randomly constructed codes require instantaneous feedback from the receiver"
    ],
    why: "Теорема гарантирует, что хороший код существует, но не предъявляет его явно и не даёт эффективных алгоритмов кодирования и декодирования."
  },
  {
    id: 99,
    q: "What is the main purpose of feedback in a communication system?",
    correct: "To let the transmitter use information about previously received symbols",
    wrong: [
      "To remove the need for any channel decoder at the receiver side",
      "To make the communication channel completely deterministic and noiseless",
      "To increase the size of the input and output symbol alphabets"
    ],
    why: "Обратная связь позволяет передатчику учитывать ранее принятые символы (например, повторять или уточнять передачу); для канала без памяти она не увеличивает пропускную способность, но может снижать вероятность ошибки."
  },
  {
    id: 100,
    q: "What is the main idea of the source-channel separation theorem?",
    correct: "Source and channel coding can be designed separately with no asymptotic loss",
    wrong: [
      "Channel coding can be completely omitted when the source entropy is very low",
      "Source coding and channel coding must always use exactly the same algorithm",
      "Source coding must always be performed only after the channel is decoded"
    ],
    why: "Теорема разделения: для точечной связи асимптотически оптимальны отдельные кодер источника и кодер канала при условии H(source) < C."
  },
  {
    id: 101,
    q: "What is Hamming distortion?",
    correct: "It is zero for a correct reproduction and one for an incorrect one",
    wrong: [
      "It measures the length of a binary codeword used in the source encoder",
      "It is the squared difference between two numerical values of a signal",
      "It is the entropy rate of the source sequence per transmitted symbol"
    ],
    why: "Искажение Хэмминга штрафует на 1 каждый неверно воспроизведённый символ и на 0 — верный."
  },
  {
    id: 102,
    q: "What does the expected Hamming distortion represent?",
    correct: "The probability that a source symbol is reproduced incorrectly",
    wrong: [
      "The total number of possible reproduction sequences for a block",
      "The probability that a source symbol is reproduced correctly",
      "The entropy of the information source in bits per symbol"
    ],
    why: "Среднее искажение Хэмминга — это средняя доля ошибочных символов в блоке."
  },
  {
    id: 103,
    q: "What does it mean for a distortion measure to be normal?",
    correct: "Every source symbol can be reproduced with zero distortion",
    wrong: [
      "The distortion must always be exactly equal to one for all inputs",
      "All reproduction symbols must be identical to each other",
      "Every source symbol must have the same reproduction probability"
    ],
    why: "Нормальная мера искажения не штрафует за точное воспроизведение символа: d(x,x) = 0; симметричность и ограниченность не требуются."
  },
  {
    id: 104,
    q: "What is a single-letter characterization in information theory?",
    correct: "An optimization over probabilities for one channel use or one source symbol",
    wrong: [
      "A formula that describes only binary symmetric channels and their capacities",
      "An optimization problem whose size depends on the entire block length",
      "A method for encoding an entire sequence using only one bit per block"
    ],
    why: "Однобуквенная характеристика сводит задачу к оптимизации по распределению на одном символе, например C = max I(X;Y), без пределов по длине блока."
  },
  {
    id: 105,
    q: "Why are Blahut-Arimoto algorithms used?",
    correct: "To compute channel capacity and the rate-distortion function numerically",
    wrong: [
      "To convert continuous analog signals into discrete digital binary signals",
      "To increase the size of the source and channel input symbol alphabets",
      "To remove all the noise from a noisy communication channel completely"
    ],
    why: "Алгоритмы Блахута–Аримото итеративно вычисляют пропускную способность канала и функцию скорость–искажение."
  },
  {
    id: 106,
    q: "What is the main idea of the alternating optimization algorithm?",
    correct: "It maximizes a function by updating one variable at a time while others stay fixed",
    wrong: [
      "It calculates the exact maximum value of the objective function in a single step",
      "It changes all of the variables randomly at every iteration of the algorithm",
      "It minimizes two different objective functions at exactly the same time in one step"
    ],
    why: "Алгоритм поочерёдно максимизирует функцию по одной переменной (или группе переменных), фиксируя остальные; каждый шаг не уменьшает целевую функцию, и процесс сходится к оптимуму."
  },
  {
    id: 107,
    q: "Why are continuous-valued channels important in physical communication systems?",
    correct: "Input and output signals often take continuous real values",
    wrong: [
      "They do not require a physical communication channel to operate",
      "They can transmit only binary symbols with zero and one values",
      "They always use discrete-time signals with finitely many values"
    ],
    why: "Реальные сигналы непрерывны по амплитуде, а гауссовский канал — адекватная модель многих физических каналов."
  },
  {
    id: 108,
    q: "What is a Gaussian channel with noise energy N?",
    correct: "A channel whose output is the sum of the input and independent Gaussian noise",
    wrong: [
      "A channel in which the output is always exactly equal to zero for every possible input",
      "A channel whose input and output signals are always discrete in both time and value",
      "A channel without any noise, distortion, or interference at all in the signal path"
    ],
    why: "Гауссов канал: Y = X + Z, Z ~ N(0,N), при ограничении на мощность входа E[X²] ≤ P."
  },
  {
    id: 109,
    q: "What does the signal-to-noise ratio represent in a Gaussian channel?",
    correct: "The ratio of input power P to noise power N",
    wrong: [
      "The difference between input power and noise power",
      "The ratio of noise power N to input power P",
      "The sum of input power and noise power"
    ],
    why: "SNR = P/N — отношение мощности сигнала к мощности шума; для гауссовского канала C = ½ log2(1 + P/N)."
  },
  {
    id: 110,
    q: "What is the main purpose of the Nyquist-Shannon sampling theorem?",
    correct: "To reconstruct a continuous band-limited signal from its samples",
    wrong: [
      "To convert a continuous signal into a discrete probability distribution",
      "To calculate the channel capacity of a band-limited channel directly",
      "To remove all Gaussian noise from a sampled communication signal"
    ],
    why: "Теорема Котельникова–Шеннона: сигнал с полосой W точно восстанавливается по отсчётам с частотой не менее 2W."
  }
];

if (typeof module !== "undefined") {
  module.exports = QUESTIONS;
}
