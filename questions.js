// База вопросов: 110 вопросов по теории информации.
// Формат: id, q (вопрос), correct (верный ответ), wrong (3 правдоподобных дистрактора), why (пояснение).
// Формулировки вопросов — исходные; варианты ответа подобраны сопоставимыми по длине.
const QUESTIONS = [
  {
    id: 1,
    q: "Who is considered the founder of Information Theory?",
    correct: "Claude Shannon",
    wrong: [
      "Norbert Wiener",
      "Andrey Kolmogorov",
      "Harry Nyquist"
    ],
    why: "Клод Шеннон заложил основы теории информации в работе «A Mathematical Theory of Communication» (1948)."
  },
  {
    id: 2,
    q: "What does Information Theory study?",
    correct: "How information is measured, compressed, stored, and sent.",
    wrong: [
      "How the meaning of a message affects how fast it can be sent.",
      "How to design and build electronic communication hardware.",
      "How mass media affects society, psychology, and language."
    ],
    why: "Теория информации изучает количественные закономерности представления, сжатия и передачи информации, а не её смысл или аппаратуру."
  },
  {
    id: 3,
    q: "How is an information source modeled in Information Theory?",
    correct: "As a random process whose symbols obey a probability distribution.",
    wrong: [
      "As a deterministic sequence of fixed messages chosen by the sender.",
      "As a finite automaton that behaves without any randomness at all.",
      "As a continuous signal that has no probabilistic model behind it."
    ],
    why: "Источник описывается вероятностной моделью — последовательностью случайных величин с распределением вероятностей."
  },
  {
    id: 4,
    q: "What are the two fundamental theorems in Shannon's paper?",
    correct: "The source coding theorem and the channel coding theorem.",
    wrong: [
      "The sampling theorem and the Kraft inequality for prefix codes.",
      "Fano's inequality and Pinsker's inequality for distributions.",
      "The perfect secrecy theorem and the data processing theorem."
    ],
    why: "Теорема о кодировании источника устанавливает предел сжатия, а теорема о кодировании канала — предел надёжной передачи."
  },
  {
    id: 5,
    q: "What is the main purpose of the source coding theorem?",
    correct: "It shows that the entropy rate is the limit of lossless compression.",
    wrong: [
      "It shows that channel capacity is the limit of reliable transmission.",
      "It shows the smallest distortion possible at a given compression rate.",
      "It shows that feedback can raise the capacity of a memoryless channel."
    ],
    why: "Без потерь источник можно сжать до его энтропийной скорости, но не сильнее — это и утверждает теорема о кодировании источника."
  },
  {
    id: 6,
    q: "What is channel capacity?",
    correct: "The highest rate at which messages can be sent with arbitrarily low error.",
    wrong: [
      "The largest number of channel symbols that can be sent during one second.",
      "The largest entropy of the channel output over all input distributions.",
      "The largest mutual information between two independent uses of the channel."
    ],
    why: "Пропускная способность — это наибольшая скорость, при которой вероятность ошибки можно сделать сколь угодно малой."
  },
  {
    id: 7,
    q: "Why may the received signal be different from the transmitted signal?",
    correct: "Noise and distortion in the channel make the output a random function of the input.",
    wrong: [
      "The entropy of the source always grows while its message travels through the channel.",
      "Digital transmission always loses at least one bit of information per channel use.",
      "The receiver alphabet must always contain more symbols than the transmitter alphabet."
    ],
    why: "Шум и искажения в канале делают принятый сигнал случайной функцией переданного."
  },
  {
    id: 8,
    q: "What is the main idea of the concept \"information is digital\"?",
    correct: "Messages can be written with discrete symbols, and analog signals can be digitized.",
    wrong: [
      "Only data stored in digital computers counts as information that can be transmitted.",
      "Discrete symbols carry information, while analog signals can never carry any information.",
      "Digital information has zero entropy after it has been converted from an analog signal."
    ],
    why: "Идея цифрового представления: информация сводится к последовательности дискретных символов, обычно битов, а аналоговый сигнал можно оцифровать."
  },
  {
    id: 9,
    q: "What is a discrete random variable?",
    correct: "A random variable whose values form a finite or countable set.",
    wrong: [
      "A random variable that can take any real value in some interval.",
      "A random variable that takes only finitely many values, not countably many.",
      "A random variable whose values are equally likely over its alphabet."
    ],
    why: "Дискретная случайная величина имеет конечный или счётный алфавит значений."
  },
  {
    id: 10,
    q: "What is the alphabet of a random variable X?",
    correct: "The set of all values that the random variable X can take.",
    wrong: [
      "The set of values that X takes with positive probability.",
      "The set of probabilities assigned to the values of X.",
      "The set of all outcomes of the underlying random experiment."
    ],
    why: "Алфавит — все возможные значения переменной. Значения с нулевой вероятностью входят в алфавит, но не в носитель."
  },
  {
    id: 11,
    q: "What does the probability distribution P(X) describe?",
    correct: "The probability P(X = x) for every possible value x.",
    wrong: [
      "A number assigned to every outcome of the random experiment.",
      "The complete list of values that the variable X can possibly take.",
      "The average of X over many independent repetitions."
    ],
    why: "Распределение P(X) сопоставляет каждому значению x вероятность P(X = x)."
  },
  {
    id: 12,
    q: "What is the support of a random variable?",
    correct: "The set of all values x of X for which P(X = x) > 0.",
    wrong: [
      "The full alphabet of X, including values of probability zero.",
      "The set of values of X that have the largest probability.",
      "The average of all values of X, weighted by probabilities."
    ],
    why: "Носитель — значения, которые действительно могут появиться с положительной вероятностью; он уже алфавита."
  },
  {
    id: 13,
    q: "When are two random variables independent?",
    correct: "When P(X, Y) = P(X) · P(Y) for all x and y.",
    wrong: [
      "When P(X | Y) = P(Y | X) for all x and y.",
      "When H(X) = H(Y) and H(X | Y) = 0 for all x and y.",
      "When P(X, Y) = P(X) + P(Y) for all x and y."
    ],
    why: "Независимость означает факторизацию совместного распределения в произведение маргинальных: P(X,Y) = P(X)P(Y)."
  },
  {
    id: 14,
    q: "What does mutual independence mean?",
    correct: "Every variable is independent of any subset of the others.",
    wrong: [
      "Every pair of variables is independent, but larger groups may not be.",
      "All variables have the same entropy and zero pairwise correlation.",
      "Each variable is independent of the sum of the other variables."
    ],
    why: "Взаимная независимость сильнее попарной: совместное распределение должно распадаться в произведение всех маргинальных для любых подмножеств."
  },
  {
    id: 15,
    q: "What is pairwise independence?",
    correct: "Every pair of variables in the set is independent of each other.",
    wrong: [
      "Every variable is independent of all the others taken together.",
      "All variables have equal entropy and zero correlation with each other.",
      "The joint distribution factors into the product of all the marginals."
    ],
    why: "Попарная независимость означает, что независима каждая пара переменных; для трёх и более переменных она не гарантирует взаимную независимость (пример: Z = X ⊕ Y)."
  },
  {
    id: 16,
    q: "What is conditional independence?",
    correct: "P(X, Z | Y) = P(X | Y) · P(Z | Y) for all values.",
    wrong: [
      "P(X, Z | Y) = P(X | Y) · P(Z) for all possible values.",
      "P(X, Y | Z) = P(X | Z) · P(Y | Z) for all values.",
      "P(X, Z) = P(X) · P(Z) for all values, with no condition on Y."
    ],
    why: "Условная независимость означает, что при известном Y совместное распределение X и Z факторизуется в произведение условных."
  },
  {
    id: 17,
    q: "In the Markov chain X → Y → Z, what is the relationship between X and Z?",
    correct: "I(X; Z | Y) = 0",
    wrong: [
      "I(X; Y | Z) = 0",
      "I(Y; Z | X) = 0",
      "I(X; Z | Y) = I(X; Z)"
    ],
    why: "В марковской цепи X → Y → Z выполняется условная независимость X и Z при известном Y, то есть I(X; Z | Y) = 0."
  },
  {
    id: 18,
    q: "What does conditional independence of X and Z given Y mean?",
    correct: "Once Y is known, X and Z share no information: I(X; Z | Y) = 0.",
    wrong: [
      "Knowing Y adds new dependence between X and Z: I(X; Z | Y) > I(X; Z).",
      "X and Z are independent, and Y is independent of both of them as well.",
      "X, Y, and Z are all independent: P(X, Y, Z) = P(X)P(Y)P(Z)."
    ],
    why: "Условная независимость — это независимость после фиксации условия Y: I(X; Z | Y) = 0."
  },
  {
    id: 19,
    q: "What is a Markov chain?",
    correct: "A sequence where each variable depends only on the variable just before it.",
    wrong: [
      "A sequence of random variables that are all mutually independent of each other.",
      "A sequence where each variable is a deterministic function of the previous one.",
      "A sequence whose variables all have exactly the same marginal distribution."
    ],
    why: "Марковская цепь: каждый символ зависит только от непосредственного предшественника, поэтому P(x1,…,xn) = P(x1) P(x2|x1) … P(xn|x_{n−1})."
  },
  {
    id: 20,
    q: "What is the key property of three random variables X1, X2, and X3 forming a Markov chain?",
    correct: "If the present is known, the future does not depend on the past.",
    wrong: [
      "If the past is known, the future does not depend on the present.",
      "If the present is known, the future still depends on the whole past.",
      "If the past is known, the present is a fixed function of the past."
    ],
    why: "Марковское свойство: P(x_{n+1} | x1,…,xn) = P(x_{n+1} | xn) — при известном настоящем будущее не зависит от прошлого."
  },
  {
    id: 21,
    q: "What happens when the order of a Markov chain is reversed?",
    correct: "It is also a Markov chain with the same joint distribution.",
    wrong: [
      "It is no longer a Markov chain for any non-uniform distribution.",
      "It becomes a sequence of mutually independent random variables.",
      "It is a Markov chain only when all three variables have equal entropy."
    ],
    why: "Марковское свойство симметрично относительно обращения порядка: X1 → X2 → X3 влечёт X3 → X2 → X1."
  },
  {
    id: 22,
    q: "What is a Markov subchain?",
    correct: "Every subsequence of a Markov chain is again a Markov chain.",
    wrong: [
      "Only subsequences of consecutive variables are again Markov chains.",
      "Only the first and last variables of a Markov chain form a Markov chain.",
      "No proper subsequence of a Markov chain can be a Markov chain."
    ],
    why: "Любая подцепь марковской цепи (в том числе по не подряд идущим индексам) снова является марковской цепью."
  },
  {
    id: 23,
    q: "What are the four main Shannon information measures?",
    correct: "Entropy, conditional entropy, mutual information, and conditional mutual information.",
    wrong: [
      "Entropy, variance, covariance, and the standard linear Pearson correlation coefficient.",
      "Channel capacity, redundancy, distortion, and the average probability of decoding error.",
      "Joint entropy, joint probability, marginal probability, and the likelihood ratio."
    ],
    why: "Четыре основные меры Шеннона: H(X), H(Y|X), I(X;Y) и I(X;Y|Z)."
  },
  {
    id: 24,
    q: "What does entropy measure?",
    correct: "The average uncertainty about the outcome of X.",
    wrong: [
      "The largest value that X can take in a trial.",
      "How far X spreads around its expected value on average.",
      "The probability that the most likely outcome of X occurs."
    ],
    why: "Энтропия — средняя неопределённость исхода случайной величины."
  },
  {
    id: 25,
    q: "What is the unit of entropy when the logarithm has base 2?",
    correct: "Bit",
    wrong: [
      "Nat",
      "Byte",
      "Hartley"
    ],
    why: "При логарифме по основанию 2 энтропия измеряется в битах; при натуральном логарифме — в натах."
  },
  {
    id: 26,
    q: "What does the entropy of a random variable depend on?",
    correct: "Only on the probabilities of its outcomes, not on their values.",
    wrong: [
      "On the probabilities of the outcomes and the numbers used to label them.",
      "Only on the number of symbols in the alphabet, not on probabilities.",
      "On the mean and variance of the variable and the size of its alphabet."
    ],
    why: "Энтропия зависит от вероятностей, но не от того, какими числами обозначены исходы."
  },
  {
    id: 27,
    q: "When does a binary entropy function reach its maximum value?",
    correct: "At p = 1/2, where h(p) = 1 bit.",
    wrong: [
      "At p = 1/4, where h(p) = 0.811 bits.",
      "At p = 1, where h(p) = 1 bit.",
      "At p = 1/3, where h(p) = 0.918 bits."
    ],
    why: "Функция h(p) = −p log2 p − (1−p) log2(1−p) максимальна при p = 1/2 и равна 1 биту."
  },
  {
    id: 28,
    q: "What does conditional entropy H(Y|X) measure?",
    correct: "The average uncertainty about Y that remains after X is known.",
    wrong: [
      "The average uncertainty about X that remains after Y is known.",
      "The total uncertainty about the pair of variables (X, Y) together.",
      "The amount of information that X and Y have in common."
    ],
    why: "H(Y|X) — сколько в среднем остаётся неизвестного про Y, если X уже известен."
  },
  {
    id: 29,
    q: "What is joint entropy H(X,Y)?",
    correct: "The uncertainty of the pair (X, Y), equal to H(X) + H(Y | X).",
    wrong: [
      "The sum H(X) + H(Y) of the two entropies for any X and Y.",
      "The amount of information that X and Y share with each other.",
      "The entropy of X minus the entropy of Y for the pair (X, Y)."
    ],
    why: "Совместная энтропия — неопределённость пары; по цепному правилу H(X,Y) = H(X) + H(Y|X)."
  },
  {
    id: 30,
    q: "What is the main meaning of mutual information between X and Y?",
    correct: "How much knowing one variable reduces uncertainty about the other.",
    wrong: [
      "The total uncertainty of the two variables X and Y taken together.",
      "The uncertainty about X that remains after the value of Y is known.",
      "The probability that the observed values of X and Y are equal."
    ],
    why: "I(X;Y) = H(X) − H(X|Y) показывает, насколько знание одной величины уменьшает неопределённость другой."
  },
  {
    id: 31,
    q: "What is a special property of mutual information I(X;Y)?",
    correct: "It is symmetric: I(X; Y) = I(Y; X) for any X and Y.",
    wrong: [
      "It is antisymmetric: I(X; Y) = −I(Y; X) for any X and Y.",
      "It can be negative when the variables X and Y are dependent.",
      "It always equals the sum of the two entropies: H(X) + H(Y)."
    ],
    why: "Взаимная информация симметрична: I(X;Y) = I(Y;X), и всегда неотрицательна."
  },
  {
    id: 32,
    q: "What does conditional mutual information measure?",
    correct: "The information that X and Y share when Z is already known.",
    wrong: [
      "The information X and Y share when no variable is conditioned on.",
      "The information about Z that is contained in X and Y separately.",
      "The uncertainty of Z that remains after X and Y are both known."
    ],
    why: "I(X;Y|Z) — сколько информации об X содержит Y после того, как значение Z уже известно."
  },
  {
    id: 33,
    q: "What is another name for variational distance?",
    correct: "Total variation distance",
    wrong: [
      "Kullback–Leibler divergence",
      "Kolmogorov–Smirnov distance",
      "Cramér–von Mises distance"
    ],
    why: "Вариационное расстояние также называют расстоянием полной вариации (total variation)."
  },
  {
    id: 34,
    q: "What does variational distance measure?",
    correct: "The largest gap between probabilities that P and Q give to the same event.",
    wrong: [
      "The average logarithmic ratio between the probabilities given by P and Q.",
      "The number of symbols on which the two distributions P and Q differ.",
      "The squared difference between the means of the two distributions P and Q."
    ],
    why: "Вариационное расстояние V(P,Q) = ½ Σ|P(x)−Q(x)| равно максимальному расхождению вероятностей одного и того же события."
  },
  {
    id: 35,
    q: "What is the main purpose of the chain rule for entropy?",
    correct: "To split a joint entropy into a sum of conditional entropies.",
    wrong: [
      "To split mutual information into a sum of marginal entropies.",
      "To show that the uniform distribution has the largest entropy.",
      "To express channel capacity using the decoding error probability."
    ],
    why: "Цепное правило раскладывает совместную энтропию на последовательность условных энтропий."
  },
  {
    id: 36,
    q: "What does the chain rule for entropy describe?",
    correct: "H(X1,…,Xn) = Σ_{i=1}^n H(Xi | X1,…,X_{i−1})",
    wrong: [
      "H(X1,…,Xn) = Σ_{i=1}^n H(Xi | X1,…,Xi)",
      "H(X1,…,Xn) = Σ_{i=1}^n H(Xi | X1,…,Xn)",
      "H(X1,…,Xn) = Σ_{i=1}^n H(Xi | X_{i+1},…,Xn)"
    ],
    why: "Совместная энтропия равна сумме условных энтропий, добавляемых по одной переменной."
  },
  {
    id: 37,
    q: "What does informational divergence measure?",
    correct: "The inefficiency of using Q when the true distribution is P.",
    wrong: [
      "The largest absolute difference between the probabilities P and Q.",
      "The amount of information that the distributions P and Q share.",
      "The entropy of the true distribution P, taken without Q."
    ],
    why: "Дивергенция Кульбака–Лейблера D(P||Q) = Σ P(x) log(P(x)/Q(x)) показывает потери при замене истинного P на Q."
  },
  {
    id: 38,
    q: "Is informational divergence symmetric?",
    correct: "In general D(P || Q) ≠ D(Q || P); it is not symmetric.",
    wrong: [
      "Always D(P || Q) = D(Q || P), so it is a true metric.",
      "D(P || Q) = D(Q || P) holds only when P and Q are binary.",
      "D(P || Q) = D(Q || P) holds only when both are uniform."
    ],
    why: "Информационная дивергенция направлена: перестановка P и Q в общем случае меняет результат."
  },
  {
    id: 39,
    q: "When is informational divergence equal to zero?",
    correct: "If and only if P(x) = Q(x) for every value of x.",
    wrong: [
      "If and only if P and Q have exactly the same support.",
      "If and only if P and Q have the same mean and variance.",
      "If and only if P and Q are uniform on the same alphabet."
    ],
    why: "D(P||Q) = 0 тогда и только тогда, когда распределения совпадают (P = Q почти всюду)."
  },
  {
    id: 40,
    q: "What is the main idea of the log-sum inequality?",
    correct: "Σ a_i log(a_i/b_i) ≥ (Σ a_i) log(Σ a_i / Σ b_i)",
    wrong: [
      "Σ a_i log(a_i/b_i) ≤ (Σ a_i) log(Σ a_i / Σ b_i)",
      "Σ a_i log(a_i/b_i) ≥ (Σ a_i) log(Σ b_i / Σ a_i)",
      "Σ a_i log(a_i/b_i) ≤ (Σ b_i) log(Σ a_i / Σ b_i)"
    ],
    why: "Неравенство лог-суммы: Σ a_i log(a_i/b_i) ≥ (Σ a_i) log((Σ a_i)/(Σ b_i)), равенство при постоянном отношении a_i/b_i."
  },
  {
    id: 41,
    q: "What does Pinsker's inequality connect?",
    correct: "Informational divergence and variational distance.",
    wrong: [
      "Differential entropy and mutual information of X and Y.",
      "Channel capacity and the signal-to-noise ratio.",
      "Coding redundancy and the source block length."
    ],
    why: "Неравенство Пинскера связывает дивергенцию Кульбака–Лейблера с вариационным расстоянием: малость дивергенции гарантирует малость вариационного расстояния."
  },
  {
    id: 42,
    q: "When is conditional mutual information equal to zero?",
    correct: "When X and Y are conditionally independent given Z.",
    wrong: [
      "When X and Y are independent in their marginal distributions.",
      "When Z is a deterministic function of both X and Y.",
      "When the entropies H(X | Z) and H(Y | Z) are equal."
    ],
    why: "I(X;Y|Z) = 0 тогда и только тогда, когда X и Y условно независимы при известном Z."
  },
  {
    id: 43,
    q: "What can we say about Shannon's information measures?",
    correct: "All four basic Shannon measures are always nonnegative for any joint distribution.",
    wrong: [
      "All four are nonnegative except entropy, which can be negative for discrete variables.",
      "Entropy and conditional entropy are nonnegative, but mutual information can be negative.",
      "All four are nonnegative only when the random variables are mutually independent."
    ],
    why: "Все четыре базовые меры Шеннона — H(X), H(Y|X), I(X;Y), I(X;Y|Z) — всегда неотрицательны."
  },
  {
    id: 44,
    q: "When is the entropy of a random variable equal to zero?",
    correct: "When the distribution is deterministic, e.g. (1, 0, 0).",
    wrong: [
      "When the distribution is uniform, e.g. (1/3, 1/3, 1/3).",
      "When the distribution is binary, e.g. (1/2, 1/2, 0).",
      "When the distribution is skewed, e.g. (1/2, 1/4, 1/4)."
    ],
    why: "Энтропия равна нулю только у вырожденного распределения, когда один исход имеет вероятность 1."
  },
  {
    id: 45,
    q: "When is conditional entropy H(Y|X) equal to zero?",
    correct: "When Y is a deterministic function of X.",
    wrong: [
      "When X is a deterministic function of Y.",
      "When X and Y are independent random variables.",
      "When the marginal distribution of Y is uniform."
    ],
    why: "H(Y|X) = 0 означает, что по значению X значение Y определяется однозначно; обратное включение не обязательно."
  },
  {
    id: 46,
    q: "When is mutual information between X and Y equal to zero?",
    correct: "When X and Y are independent random variables.",
    wrong: [
      "When X and Y are identical random variables.",
      "When the marginal distribution of X is uniform.",
      "When X and Y have exactly the same entropy value."
    ],
    why: "I(X;Y) = 0 тогда и только тогда, когда X и Y независимы."
  },
  {
    id: 47,
    q: "What does the theorem \"Conditioning does not increase entropy\" mean?",
    correct: "H(Y | X) ≤ H(Y)",
    wrong: [
      "H(Y | X) ≥ H(Y)",
      "H(Y | X, Z) ≥ H(Y | X)",
      "H(X | Y) ≤ H(Y | X)"
    ],
    why: "Дополнительное знание не может увеличить неопределённость: H(Y|X) ≤ H(Y), а H(Y|X,Z) ≤ H(Y|X)."
  },
  {
    id: 48,
    q: "When is conditional entropy H(Y|X) equal to H(Y)?",
    correct: "When X and Y are independent variables.",
    wrong: [
      "When Y is a deterministic function of X.",
      "When X is a deterministic function of Y.",
      "When X and Y have the same entropy value."
    ],
    why: "Если X и Y независимы, знание X ничего не даёт про Y, поэтому H(Y|X) = H(Y)."
  },
  {
    id: 49,
    q: "What is the Independence Bound for Entropy?",
    correct: "H(X1,…,Xn) ≤ Σ_i H(Xi)",
    wrong: [
      "H(X1,…,Xn) ≥ Σ_i H(Xi)",
      "H(X1,…,Xn) ≤ max_i H(Xi)",
      "H(X1,…,Xn) ≤ min_i H(Xi)"
    ],
    why: "Совместная энтропия не превосходит суммы энтропий: H(X1,…,Xn) ≤ Σ H(Xi), равенство — ровно для взаимно независимых переменных."
  },
  {
    id: 50,
    q: "When does joint entropy equal the sum of individual entropies?",
    correct: "When the variables are mutually independent.",
    wrong: [
      "When the variables are pairwise independent only.",
      "When each variable is uniform on a binary alphabet.",
      "When the variables form a Markov chain in order."
    ],
    why: "Равенство в независимостной границе достигается тогда и только тогда, когда переменные взаимно независимы."
  },
  {
    id: 51,
    q: "What is the main idea of the data processing theorem?",
    correct: "Fixed processing of data cannot increase the information it carries about the source.",
    wrong: [
      "Processing data in a fixed way always keeps all the information about the source.",
      "Processing data can create new information about the source and raise mutual information.",
      "Processing data raises mutual information, but only when random steps are used."
    ],
    why: "Обработка данных не создаёт новую информацию об источнике: в цепи X → Y → Z выполняется I(X; Z) ≤ I(X; Y)."
  },
  {
    id: 52,
    q: "According to the data processing theorem, what happens to mutual information after further processing?",
    correct: "It cannot increase; it can only stay the same or decrease.",
    wrong: [
      "It always increases with every additional processing step.",
      "It doubles with each processing step applied to the data.",
      "It becomes zero after any deterministic processing step."
    ],
    why: "Обработка данных не увеличивает взаимную информацию: I(X; Z) ≤ I(X; Y), равенство возможно, только если Z сохраняет всю информацию об X, содержащуюся в Y."
  },
  {
    id: 53,
    q: "What is the maximum entropy of a random variable with a finite alphabet?",
    correct: "log2 |X| bits, reached by the uniform distribution on the alphabet.",
    wrong: [
      "|X| bits, reached by the uniform distribution on all alphabet symbols.",
      "log2(|X| − 1) bits, reached by the uniform distribution.",
      "log2 |X| bits, reached by every distribution over the alphabet."
    ],
    why: "Максимум энтропии на конечном алфавите равен log2 |X| и достигается только при равномерном распределении."
  },
  {
    id: 54,
    q: "When does a random variable reach its maximum entropy?",
    correct: "When it is uniform over its alphabet, giving each symbol equal probability.",
    wrong: [
      "When the distribution places all of its probability on the single most likely symbol.",
      "When the binary distribution has success probability equal to p = 1/4.",
      "When a geometric distribution gives decreasing probabilities to symbols."
    ],
    why: "Равномерное распределение максимизирует энтропию при фиксированном алфавите."
  },
  {
    id: 55,
    q: "What is Fano's inequality mainly used for?",
    correct: "To bound the error probability of guessing X from Y in proofs.",
    wrong: [
      "To compute the exact capacity of a noisy channel in closed form.",
      "To construct optimal prefix codes for a given source distribution.",
      "To prove that mutual information is symmetric and nonnegative."
    ],
    why: "Неравенство Фано связывает условную энтропию H(X|Y) с вероятностью ошибки и используется в доказательствах обратных теорем."
  },
  {
    id: 56,
    q: "What does a deterministic random variable have in terms of entropy?",
    correct: "Zero entropy, since its value is always known in advance.",
    wrong: [
      "One bit of entropy, since it takes only one fixed value.",
      "log2 |X| bits of entropy, where |X| is its alphabet size.",
      "Entropy equal to its mean value over many repeated trials."
    ],
    why: "Если значение случайной величины известно заранее, неопределённости нет: H(X) = 0."
  },
  {
    id: 57,
    q: "What is the entropy rate of an information source?",
    correct: "The limit of (1/n) H(X1, …, Xn) as n → ∞, i.e. the entropy per symbol.",
    wrong: [
      "The limit of H(X1, …, Xn) as the block length n → ∞, i.e. the total entropy.",
      "The largest value of (1/n) H(X1, …, Xn) over all block lengths n ≥ 1.",
      "The entropy H(X1) of the first symbol of the source, repeated for all symbols."
    ],
    why: "Энтропийная скорость источника — предел средней энтропии на один символ: lim (1/n) H(X1,…,Xn)."
  },
  {
    id: 58,
    q: "What does it mean for an information source to be stationary?",
    correct: "Its distributions do not change when the time origin is shifted.",
    wrong: [
      "Its consecutive symbols are independent and identically distributed.",
      "Its entropy rate is zero and its alphabet never changes over time.",
      "Its output becomes deterministic after some finite number of symbols."
    ],
    why: "Стационарность означает, что распределения вероятностей не меняются при сдвиге по времени; независимые одинаково распределённые символы — лишь частный случай."
  },
  {
    id: 59,
    q: "What is the main purpose of an information diagram?",
    correct: "Showing Shannon measures as an additive signed measure on sets and intersections.",
    wrong: [
      "Showing the block diagram of a communication system, its main components and signals.",
      "Showing the state transitions of a Markov chain as a labeled directed graph.",
      "Showing the flow of bits through a source encoder, a channel, and a decoder."
    ],
    why: "Информационная диаграмма представляет меры Шеннона как аддитивную знаковую меру на множествах и их пересечениях (аналог диаграмм Венна)."
  },
  {
    id: 60,
    q: "What set operation corresponds to the comma between random variables in information theory?",
    correct: "Union of sets",
    wrong: [
      "Intersection of sets",
      "Set difference",
      "Complement of a set"
    ],
    why: "В информационных диаграммах запятая соответствует объединению множеств: μ(X ∪ Y) = H(X, Y)."
  },
  {
    id: 61,
    q: "What set operation corresponds to the semicolon between random variables in information theory?",
    correct: "Intersection of sets X and Y.",
    wrong: [
      "Union of the sets X and Y.",
      "Set difference X minus Y.",
      "Symmetric difference of X and Y."
    ],
    why: "В информационных диаграммах запятая соответствует объединению множеств, а точка с запятой — пересечению."
  },
  {
    id: 62,
    q: "How is mutual information between two random variables represented in set theory?",
    correct: "As the measure of the intersection: I(X; Y) = μ(X ∩ Y).",
    wrong: [
      "As the measure of the union: I(X; Y) = μ(X ∪ Y).",
      "As the measure of the difference: I(X; Y) = μ(X \\ Y).",
      "As the measure of the symmetric difference: I(X; Y) = μ(X △ Y)."
    ],
    why: "В информационной диаграмме взаимная информация — мера пересечения множеств X и Y."
  },
  {
    id: 63,
    q: "What is the main purpose of introducing the I-measure?",
    correct: "To make set expressions on an information diagram equal the right Shannon measures.",
    wrong: [
      "To measure the physical energy a signal carries while it passes through a channel.",
      "To count how many codewords are available at each depth of a prefix code tree.",
      "To estimate the error probability of a channel code from its block length and rate."
    ],
    why: "I-мера формализует информационные диаграммы: операции над множествами соответствуют выражениям из мер Шеннона."
  },
  {
    id: 64,
    q: "What does the inclusion-exclusion formula calculate?",
    correct: "μ(X ∪ Y) = μ(X) + μ(Y) − μ(X ∩ Y)",
    wrong: [
      "μ(X ∪ Y) = μ(X) + μ(Y) + μ(X ∩ Y)",
      "μ(X ∪ Y) = μ(X) − μ(Y) + μ(X ∩ Y)",
      "μ(X ∪ Y) = μ(X) · μ(Y) − μ(X ∩ Y)"
    ],
    why: "Мера объединения равна сумме мер минус мера пересечения; на этом основаны вычисления по информационным диаграммам."
  },
  {
    id: 65,
    q: "What does it mean for the I-measure to be consistent with Shannon's information measures?",
    correct: "μ(X) = H(X), μ(X ∩ Y) = I(X; Y), and μ(X ∪ Y) = H(X, Y)",
    wrong: [
      "μ(X) = H(X), μ(X ∩ Y) = H(X, Y), and μ(X ∪ Y) = I(X; Y)",
      "μ(X) = I(X; Y), μ(X ∩ Y) = H(X), and μ(X ∪ Y) = H(X | Y)",
      "μ(X) = H(X | Y), μ(X ∩ Y) = I(X; Y), and μ(X ∪ Y) = H(X) + H(Y)"
    ],
    why: "Согласованность означает, что мера каждого множества и пересечения совпадает с нужной информационной мерой: μ(X)=H(X), μ(X∩Y)=I(X;Y), μ(X∪Y)=H(X,Y)."
  },
  {
    id: 66,
    q: "Is the I-measure always non-negative for two random variables?",
    correct: "Yes, all its atoms are nonnegative for any two variables.",
    wrong: [
      "No, some atoms can already be negative for two variables.",
      "Only when the two random variables are statistically independent.",
      "Only when both variables are uniform over their alphabets."
    ],
    why: "Для двух переменных атомы равны H(X|Y), I(X;Y) и H(Y|X) и все неотрицательны. Отрицательные атомы появляются начиная с трёх переменных."
  },
  {
    id: 67,
    q: "What is the main purpose of information diagrams?",
    correct: "Derive and check information identities and inequalities using set theory.",
    wrong: [
      "Compute the Fourier transform and exact bandwidth of a continuous-time signal.",
      "Build optimal error-correcting channel codes with a given minimum distance.",
      "Prove the Nyquist–Shannon sampling theorem for arbitrary bandlimited signals."
    ],
    why: "Информационные диаграммы позволяют выводить и проверять тождества и неравенства для мер Шеннона средствами теории множеств."
  },
  {
    id: 68,
    q: "What happens to the I-measure for random variables forming a Markov chain?",
    correct: "The atom μ(X ∩ Z \\ Y) = I(X; Z | Y) becomes zero.",
    wrong: [
      "The atom μ(X ∩ Y \\ Z) = I(X; Y | Z) becomes zero.",
      "Every atom involving X, Y, and Z vanishes simultaneously.",
      "The I-measure becomes negative on the region X ∩ Z."
    ],
    why: "Для цепи X → Y → Z выполняется I(X; Z | Y) = 0, поэтому соответствующий атом диаграммы (X ∩ Z вне Y) равен нулю."
  },
  {
    id: 69,
    q: "What is required to achieve perfect secrecy in a cryptosystem?",
    correct: "I(M; C) = 0",
    wrong: [
      "H(C) = H(M)",
      "H(K) = H(M)",
      "H(M | C) = 0"
    ],
    why: "Совершенная секретность означает, что шифртекст не даёт информации о сообщении: I(M;C) = 0, то есть H(M|C) = H(M)."
  },
  {
    id: 70,
    q: "What does Shannon's Perfect Secrecy Theorem state about the key?",
    correct: "H(K) ≥ H(M)",
    wrong: [
      "H(K) ≤ H(M)",
      "H(K) = H(C)",
      "H(K) ≥ H(C)"
    ],
    why: "Для совершенной секретности необходимо H(K) ≥ H(M); одноразовый блокнот достигает равенства."
  },
  {
    id: 71,
    q: "What does the Imperfect Secrecy Theorem describe?",
    correct: "H(K) ≥ H(M | C)",
    wrong: [
      "H(K) ≤ H(M | C)",
      "H(K) ≥ I(M; C)",
      "H(K) ≤ H(M) − H(C)"
    ],
    why: "Теорема о несовершенной секретности: энтропия ключа не меньше остаточной неопределённости сообщения при известном шифртексте, H(K) ≥ H(M|C)."
  },
  {
    id: 72,
    q: "What are Shannon-type inequalities?",
    correct: "Linear inequalities that follow from nonnegativity of basic Shannon measures.",
    wrong: [
      "Inequalities that hold only for Gaussian random variables and Gaussian channels.",
      "Inequalities about the physical energy and the bandwidth of continuous signals.",
      "Inequalities that describe the minimum distance of error-correcting codes."
    ],
    why: "Шенноновские неравенства следуют из базовых неравенств неотрицательности информационных мер (энтропии, условной энтропии, взаимной информации)."
  },
  {
    id: 73,
    q: "What is a source code in information theory?",
    correct: "A mapping from source messages or blocks to finite codewords.",
    wrong: [
      "A mapping from channel inputs to the corresponding channel outputs.",
      "A probability distribution defined over the source alphabet.",
      "A procedure for encrypting source messages with a secret key."
    ],
    why: "Код источника сопоставляет сообщениям (или блокам) источника кодовые слова над кодовым алфавитом."
  },
  {
    id: 74,
    q: "What does it mean for a code to be uniquely decodable?",
    correct: "Every finite string of codewords corresponds to at most one source sequence.",
    wrong: [
      "No codeword in the code may be a prefix of any other codeword in the codebook.",
      "Every source message is assigned exactly one codeword of the same fixed length.",
      "The code minimizes the expected codeword length among all possible source codes."
    ],
    why: "Однозначная декодируемость: никакая последовательность кодовых слов не может быть прочитана двумя разными способами."
  },
  {
    id: 75,
    q: "What does the Kraft inequality determine?",
    correct: "Σ D^(−l_i) ≤ 1 is necessary and sufficient for a prefix code to exist.",
    wrong: [
      "Σ D^(−l_i) = 1 is necessary and sufficient for a code to be uniquely decodable.",
      "Σ D^(−l_i) ≥ 1 is necessary and sufficient for a prefix code to exist.",
      "Σ D^(l_i) ≤ 1 is necessary and sufficient for a prefix code to exist."
    ],
    why: "Неравенство Крафта даёт необходимое и достаточное условие существования префиксного кода с заданными длинами: Σ D^(−l_i) ≤ 1."
  },
  {
    id: 76,
    q: "What is the expected length of a code?",
    correct: "L = Σ_i p_i l_i",
    wrong: [
      "L = Σ_i l_i",
      "L = Σ_i p_i / l_i",
      "L = max_i l_i"
    ],
    why: "Средняя длина кода — взвешенная по вероятностям сумма длин кодовых слов: L = Σ p_i l_i."
  },
  {
    id: 77,
    q: "What does the entropy bound state about a uniquely decodable code?",
    correct: "Its expected length satisfies L ≥ H_D(X) in D-ary symbols.",
    wrong: [
      "Its expected length satisfies L ≤ H_D(X) in D-ary symbols.",
      "Its expected length always equals H_D(X) for every source.",
      "Its expected length satisfies L ≥ log_D |X| for every source."
    ],
    why: "Средняя длина любого однозначно декодируемого кода не меньше энтропии источника: L ≥ H_D(X)."
  },
  {
    id: 78,
    q: "What is the redundancy of a uniquely decodable code?",
    correct: "The difference L − H_D(X) between average length and entropy.",
    wrong: [
      "The difference H_D(X) − L between entropy and average length.",
      "The ratio L / H_D(X) of average length to source entropy.",
      "The number of codewords whose lengths exceed the entropy bound."
    ],
    why: "Избыточность кода — превышение средней длины над энтропией: L − H_D(X) ≥ 0."
  },
  {
    id: 79,
    q: "What is a prefix code?",
    correct: "A code in which no codeword is a prefix of any other codeword.",
    wrong: [
      "A code in which all codewords have exactly the same length in symbols.",
      "A code that is uniquely decodable but not necessarily instantaneous.",
      "A code in which every codeword is a prefix of one fixed infinite string."
    ],
    why: "Префиксный код: ни одно кодовое слово не является началом другого кодового слова."
  },
  {
    id: 80,
    q: "Why can prefix codes be decoded instantaneously?",
    correct: "No codeword is a prefix of another, so the end of each codeword is clear at once.",
    wrong: [
      "All codewords have equal length, so the decoder knows where each codeword ends.",
      "The code is optimal, so the decoder can restore every symbol without delay.",
      "The source is memoryless, so the decoder can guess each codeword without waiting."
    ],
    why: "Как только прочитано кодовое слово, его нельзя спутать с началом более длинного, поэтому конец слова определяется сразу."
  },
  {
    id: 81,
    q: "What is the reaching probability of an internal node in a prefix code tree?",
    correct: "The sum of probabilities of all leaves in the subtree rooted at that node.",
    wrong: [
      "The probability of the single most likely leaf below that internal node.",
      "The number of leaves below the node divided by the total number of leaves.",
      "The depth of the node in the tree divided by the maximum leaf depth."
    ],
    why: "Вероятность достижения узла равна сумме вероятностей всех листьев в его поддереве."
  },
  {
    id: 82,
    q: "When is an internal node called balanced?",
    correct: "When its two children have equal reaching probabilities.",
    wrong: [
      "When the two subtrees below it have the same number of leaves.",
      "When its reaching probability is exactly half of the whole tree.",
      "When all leaves below it have equal probabilities and depths."
    ],
    why: "Сбалансированный узел делит свою вероятность между двумя потомками поровну."
  },
  {
    id: 83,
    q: "How is the total redundancy of a prefix code related to local redundancies?",
    correct: "As a weighted sum of local redundancies, weighted by reaching probabilities.",
    wrong: [
      "As the largest local redundancy among all internal nodes of the code tree.",
      "As the unweighted sum of local redundancies over all internal nodes of the tree.",
      "As the product of local redundancies over all internal nodes of the tree."
    ],
    why: "Избыточность префиксного кода раскладывается по внутренним узлам: R = Σ_v p(v) · r(v)."
  },
  {
    id: 84,
    q: "When does a prefix code achieve the entropy bound?",
    correct: "When p_i = D^{−l_i} for every symbol i, i.e. l_i = −log_D p_i.",
    wrong: [
      "When p_i = 2^{−l_i} for every symbol i, even if D ≠ 2.",
      "When l_i = −log_D p_i holds only for the most probable symbol.",
      "When all codewords have equal length, whatever the probabilities are."
    ],
    why: "Равенство L = H_D(X) достигается, когда вероятности являются целыми неотрицательными степенями D и длины точно равны −log_D p_i."
  },
  {
    id: 85,
    q: "What does a typical sequence represent in information theory?",
    correct: "Its symbol frequencies match the source well, so −(1/n) log P(x^n) is close to H.",
    wrong: [
      "It contains every alphabet symbol exactly once, so it is the most probable sequence.",
      "It is the single most probable sequence among all sequences of length n.",
      "It can only come from a deterministic source whose entropy rate is zero."
    ],
    why: "Типичная последовательность отражает вероятностную структуру источника: её эмпирическое распределение близко к истинному, а −(1/n) log P(x^n) близко к H."
  },
  {
    id: 86,
    q: "What is the main purpose of the encoder in a source block code?",
    correct: "It maps each source block to a codeword (index) standing for that block.",
    wrong: [
      "It adds extra bits to each block so that channel errors can be corrected.",
      "It turns each source block into a waveform suitable for the channel.",
      "It measures the noise level of the channel before each block is sent."
    ],
    why: "Кодер источника сопоставляет блокам источника кодовые слова; добавление избыточности для защиты от ошибок — задача канального кодера."
  },
  {
    id: 87,
    q: "When does a decoding error occur in a source block code?",
    correct: "The decoded block differs from the original source block.",
    wrong: [
      "The encoder uses a codeword longer than the source entropy.",
      "The code is not a prefix code, so decoding is not instantaneous.",
      "The transmission rate exceeds the capacity of the channel used."
    ],
    why: "Ошибка декодирования — несовпадение восстановленного блока с исходным блоком источника."
  },
  {
    id: 88,
    q: "What is strong typicality based on?",
    correct: "Symbol frequencies close to true probabilities, omitting zero-probability symbols.",
    wrong: [
      "The probability of the sequence being close to 2^{−nH} on a logarithmic scale.",
      "It contains no repeated symbols and all symbol frequencies are perfectly uniform.",
      "It can come only from a source whose alphabet is continuous instead of being finite."
    ],
    why: "Сильная типичность требует, чтобы эмпирические частоты всех символов с P(a) > 0 были близки к P(a), а символы с P(a) = 0 не встречались."
  },
  {
    id: 89,
    q: "What is the main difference between weak and strong typicality?",
    correct: "Weak typicality limits the average log-probability; strong typicality limits symbol frequencies.",
    wrong: [
      "Strong typicality limits the average log-probability; weak typicality limits symbol frequencies.",
      "Weak typicality needs a finite alphabet, while strong typicality allows a continuous one.",
      "They are the same for every source and differ only in the name of the typical set."
    ],
    why: "Слабая типичность — про среднее −(1/n) log P(x^n), сильная — про сходимость эмпирических частот; для конечного алфавита сильная типичность влечёт слабую."
  },
  {
    id: 90,
    q: "Which alphabet can be used for strong typicality?",
    correct: "A finite alphabet with a fixed probability distribution.",
    wrong: [
      "Any continuous alphabet with a probability density function.",
      "Only a binary alphabet with equal symbol probabilities.",
      "An alphabet whose symbols all have distinct probabilities."
    ],
    why: "Сильная типичность определяется через эмпирические частоты символов, поэтому алфавит должен быть конечным."
  },
  {
    id: 91,
    q: "What is a Discrete Memoryless Channel (DMC)?",
    correct: "A channel with finite input and output alphabets, where p(y|x) does not depend on the past.",
    wrong: [
      "A channel with continuous input and output alphabets, where symbols are sent without memory.",
      "A channel with feedback and memory, where the current output depends on all past inputs.",
      "A channel with finite alphabets that can send only one fixed symbol during its lifetime."
    ],
    why: "ДКБП задаётся конечными алфавитами входа и выхода и вероятностями перехода p(y|x), не зависящими от предыдущих символов."
  },
  {
    id: 92,
    q: "What does the transition probability p(y|x) describe?",
    correct: "The probability of observing output y when input symbol x is transmitted.",
    wrong: [
      "The probability of transmitting input x when output symbol y is observed.",
      "The joint probability that input x and output y occur at the same time.",
      "The probability that the channel is noiseless whenever symbol x is sent."
    ],
    why: "p(y|x) — условная вероятность наблюдать на выходе y при переданном символе x."
  },
  {
    id: 93,
    q: "What is the memoryless property of a DMC?",
    correct: "p(y^n | x^n) = ∏_{i=1}^n p(y_i | x_i)",
    wrong: [
      "p(y^n | x^n) = Σ_{i=1}^n p(y_i | x_i)",
      "p(y^n | x^n) = ∏_{i=1}^n p(x_i | y_i)",
      "p(y^n | x^n) = p(y_1 | x_1) for every n ≥ 1"
    ],
    why: "В дискретном канале без памяти выход в момент i зависит только от входа в этот момент: p(y^n|x^n) = ∏ p(y_i|x_i)."
  },
  {
    id: 94,
    q: "What does the direct part of the Channel Coding Theorem state?",
    correct: "Every rate R < C can be sent with maximum error probability going to zero.",
    wrong: [
      "Every rate R > C can be sent with maximum error probability going to zero.",
      "Every rate R < C can be sent only by linear codes, and with zero error.",
      "Every rate R < C can be sent only when noiseless feedback is available."
    ],
    why: "Прямая часть теоремы: любая скорость ниже пропускной способности достижима с исчезающе малой максимальной вероятностью ошибки."
  },
  {
    id: 95,
    q: "What does the converse part of the Channel Coding Theorem state?",
    correct: "For any rate R > C, the error probability cannot be made arbitrarily small.",
    wrong: [
      "For any rate R < C, the error probability cannot be made arbitrarily small.",
      "For any rate R > C, the error probability can be made arbitrarily small.",
      "For any rate R > C, feedback makes the channel capacity infinite."
    ],
    why: "Обратная часть: выше пропускной способности надёжная передача невозможна — вероятность ошибки не может быть сделана сколь угодно малой."
  },
  {
    id: 96,
    q: "What is the relationship between average and maximum probability of error?",
    correct: "P_e,max ≥ P_e,avg, and throwing away the worst half of messages gives P_e,max ≤ 2 P_e,avg.",
    wrong: [
      "P_e,max ≤ P_e,avg, and throwing away the worst half of messages gives P_e,max ≤ 2 P_e,avg.",
      "P_e,max ≥ P_e,avg, and throwing away the worst half of messages gives P_e,max > 2 P_e,avg.",
      "P_e,max = P_e,avg for every code, so throwing messages away never changes the error."
    ],
    why: "P_e,max ≥ P_e,avg. По неравенству Маркова сообщений с ошибкой ≥ 2P_e,avg не больше половины; отбросив их (expurgation), получаем код с P_e,max ≤ 2P_e,avg."
  },
  {
    id: 97,
    q: "What is the main idea of the random coding scheme?",
    correct: "Pick codewords independently at random; then the average error goes to zero.",
    wrong: [
      "Check all possible codebooks one by one and keep the one with the smallest error.",
      "Send random noise instead of codewords so that an eavesdropper cannot decode.",
      "Encrypt every codeword with an independent random secret key before sending it."
    ],
    why: "Случайное кодирование — вероятностный метод доказательства существования хорошего кода: код выбирается случайно, и оценивается средняя по кодовым словам ошибка."
  },
  {
    id: 98,
    q: "Why can the random coding theorem guarantee a good code but not necessarily a practical one?",
    correct: "It only averages the error over random codebooks, giving no efficient encoder or decoder.",
    wrong: [
      "It assumes unlimited bandwidth, so it cannot be used on any real physical channel.",
      "It needs noiseless feedback, which is never available in practical communication systems.",
      "It shows that good codes exist only for channels whose input alphabet is binary."
    ],
    why: "Теорема гарантирует, что хороший код существует, но не предъявляет его явно и не даёт эффективных алгоритмов кодирования и декодирования."
  },
  {
    id: 99,
    q: "What is the main purpose of feedback in a communication system?",
    correct: "It improves reliability and simplifies coding, but does not raise capacity.",
    wrong: [
      "It doubles the capacity of every memoryless channel, regardless of its noise level.",
      "It removes all noise from the channel, making the output equal to the input.",
      "It makes the channel memoryless, so past inputs no longer affect outputs."
    ],
    why: "Для канала без памяти обратная связь не увеличивает пропускную способность, хотя может улучшать показатели ошибок и упрощать схемы кодирования."
  },
  {
    id: 100,
    q: "What is the main idea of the source-channel separation theorem?",
    correct: "Separate source and channel codes are optimal when the entropy rate is below capacity.",
    wrong: [
      "Separate source and channel codes are optimal only when the channel has noiseless feedback.",
      "Channel coding must come before source coding, and the entropy rate must exceed capacity.",
      "Joint source–channel coding is always better than separate coding at every rate."
    ],
    why: "Теорема разделения: для точечной связи асимптотически оптимальны отдельные кодер источника и кодер канала при условии H(source) < C."
  },
  {
    id: 101,
    q: "What is Hamming distortion?",
    correct: "d(x, x̂) = 0 if x = x̂, and d(x, x̂) = 1 if x ≠ x̂",
    wrong: [
      "d(x, x̂) = |x − x̂| for all real-valued symbols x and x̂",
      "d(x, x̂) = (x − x̂)² for all real-valued symbols x and x̂",
      "d(x, x̂) = log(1 + |x − x̂|) for all real symbols x and x̂"
    ],
    why: "Искажение Хэмминга штрафует на 1 каждый неверно воспроизведённый символ и на 0 — верный."
  },
  {
    id: 102,
    q: "What does the expected Hamming distortion represent?",
    correct: "The average fraction of symbols that are reproduced incorrectly.",
    wrong: [
      "The probability that the entire source block is decoded incorrectly.",
      "The maximum number of symbol errors allowed in any single block.",
      "The mean squared difference between source and reproduction symbols."
    ],
    why: "Среднее искажение Хэмминга — это средняя доля ошибочных символов в блоке."
  },
  {
    id: 103,
    q: "What does it mean for a distortion measure to be normal?",
    correct: "It satisfies d(x, x) = 0 for every source symbol x.",
    wrong: [
      "It satisfies d(x, x̂) = d(x̂, x) for any pair of symbols.",
      "It satisfies 0 ≤ d(x, x̂) ≤ 1 for any pair of symbols.",
      "It satisfies the triangle inequality for any triple of symbols."
    ],
    why: "Нормальная мера искажения не штрафует за точное воспроизведение символа: d(x,x) = 0; симметричность и ограниченность не требуются."
  },
  {
    id: 104,
    q: "What is a single-letter characterization in information theory?",
    correct: "Writing a limit quantity as an optimization over single-symbol distributions.",
    wrong: [
      "Describing a source code by the length of its shortest codeword and its rate.",
      "A characterization that works only for sources and channels with binary alphabets.",
      "A formula that depends only on the noise variance and the bandwidth of the channel."
    ],
    why: "Однобуквенная характеристика сводит задачу к оптимизации по распределению на одном символе, например C = max I(X;Y), без пределов по длине блока."
  },
  {
    id: 105,
    q: "Why are Blahut-Arimoto algorithms used?",
    correct: "Computing channel capacity and rate–distortion functions numerically by iteration.",
    wrong: [
      "Building optimal Huffman prefix codes for a given source probability distribution.",
      "Proving the source coding theorem for sources that have memory and noiseless feedback.",
      "Estimating the differential entropy of a noisy continuous-valued random signal."
    ],
    why: "Алгоритмы Блахута–Аримото итеративно вычисляют пропускную способность канала и функцию скорость–искажение."
  },
  {
    id: 106,
    q: "What is the main idea of the alternating optimization algorithm?",
    correct: "Optimize over two groups of variables in turn; each step improves the objective.",
    wrong: [
      "Optimize one group once and stop, because the first step already gives the optimum.",
      "Switch at random between two unrelated objectives until the values stop changing.",
      "Alternate between source encoding and channel decoding at every transmitted symbol."
    ],
    why: "Поочерёдная оптимизация по двум группам переменных монотонно улучшает целевую функцию и сходится к оптимуму."
  },
  {
    id: 107,
    q: "Why are continuous-valued channels important in physical communication systems?",
    correct: "Real signals like voltages and radio waves are continuous, and Gaussian models fit many channels.",
    wrong: [
      "Discrete channels cannot send any information over a real physical medium such as a wire or radio.",
      "Continuous channels can carry an unlimited number of bits in one use without any errors at all.",
      "Digital modulation schemes can only be built for communication channels with a continuous output."
    ],
    why: "Реальные сигналы непрерывны по амплитуде, а гауссовский канал — адекватная модель многих физических каналов."
  },
  {
    id: 108,
    q: "What is a Gaussian channel with noise energy N?",
    correct: "Y = X + Z, where Z ~ N(0, N) and the input satisfies E[X²] ≤ P.",
    wrong: [
      "Y = X + Z, where Z is uniform on [0, N] and the input satisfies E[X²] ≤ P.",
      "Y = X + Z, where Z ~ N(0, N) and the input has no power limit on E[X²].",
      "Y = X + Z, where Z ~ N(0, P) and the input satisfies E[X²] ≤ N."
    ],
    why: "Гауссов канал: Y = X + Z, Z ~ N(0,N), при ограничении на мощность входа E[X²] ≤ P."
  },
  {
    id: 109,
    q: "What does the signal-to-noise ratio represent in a Gaussian channel?",
    correct: "The ratio of signal power to noise power, P/N, which determines capacity.",
    wrong: [
      "The ratio of channel bandwidth to noise power, W/N, used in the formula.",
      "The ratio of codeword length to block length, n/N, used in the formula.",
      "The ratio of channel capacity to source entropy, C/H, used in the formula."
    ],
    why: "SNR = P/N — отношение мощности сигнала к мощности шума; для гауссовского канала C = ½ log2(1 + P/N)."
  },
  {
    id: 110,
    q: "What is the main purpose of the Nyquist-Shannon sampling theorem?",
    correct: "A bandlimited signal is fully determined by samples taken at a rate of at least 2W.",
    wrong: [
      "A bandlimited signal is fully determined by samples taken at a rate of at least W.",
      "A bandlimited signal is fully determined by samples taken at any rate above zero.",
      "A bandlimited signal is fully determined by samples taken at a rate of at least 4W."
    ],
    why: "Теорема Котельникова–Шеннона: сигнал с полосой W точно восстанавливается по отсчётам с частотой не менее 2W."
  }
];

if (typeof module !== "undefined") {
  module.exports = QUESTIONS;
}
