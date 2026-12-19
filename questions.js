// База вопросов: 110 вопросов по теории информации.
// Формат: id, q (вопрос), correct (верный ответ), wrong (3 правдоподобных дистрактора), why (пояснение).
const QUESTIONS = [
  {
    id: 1,
    q: "Who is considered the founder of Information Theory?",
    correct: "Claude Shannon",
    wrong: ["Norbert Wiener", "Andrey Kolmogorov", "Harry Nyquist"],
    why: "Клод Шеннон заложил основы теории информации в работе «A Mathematical Theory of Communication» (1948)."
  },
  {
    id: 2,
    q: "What does Information Theory study?",
    correct: "The quantitative laws of information: how it is measured, compressed, stored, and transmitted.",
    wrong: [
      "The meaning and semantic content of messages.",
      "The design of electronic communication hardware.",
      "The social effects of mass communication."
    ],
    why: "Теория информации изучает количественные закономерности информации, а не смысл сообщений или устройство аппаратуры."
  },
  {
    id: 3,
    q: "How is an information source modeled in Information Theory?",
    correct: "As a random process — a sequence of random variables governed by a probability distribution.",
    wrong: [
      "As a deterministic sequence of fixed messages.",
      "As a finite automaton with no probabilistic behavior.",
      "As a continuous signal that has no probabilistic model."
    ],
    why: "Источник описывается вероятностной моделью — последовательностью случайных величин."
  },
  {
    id: 4,
    q: "What are the two fundamental theorems in Shannon's paper?",
    correct: "The source coding theorem and the channel coding theorem.",
    wrong: [
      "The sampling theorem and the Kraft inequality.",
      "Fano's inequality and Pinsker's inequality.",
      "The perfect secrecy theorem and the data processing theorem."
    ],
    why: "Две центральные теоремы статьи Шеннона — о кодировании источника и о кодировании канала."
  },
  {
    id: 5,
    q: "What is the main purpose of the source coding theorem?",
    correct: "To establish the ultimate limit of lossless data compression: the entropy rate of the source.",
    wrong: [
      "To establish the maximum reliable transmission rate over a noisy channel.",
      "To determine the minimum distortion in lossy compression.",
      "To prove that feedback increases channel capacity."
    ],
    why: "Теорема о кодировании источника утверждает, что без потерь источник можно сжать до его энтропийной скорости, но не сильнее."
  },
  {
    id: 6,
    q: "What is channel capacity?",
    correct: "The maximum rate at which information can be transmitted over a channel with arbitrarily small error probability.",
    wrong: [
      "The maximum bandwidth of the physical channel.",
      "The maximum entropy of the channel output.",
      "The maximum number of symbols the channel can carry per second regardless of noise."
    ],
    why: "Пропускная способность — это супремум достижимых скоростей, при которых вероятность ошибки стремится к нулю."
  },
  {
    id: 7,
    q: "Why may the received signal be different from the transmitted signal?",
    correct: "Because of noise and distortion introduced by the channel.",
    wrong: [
      "Because the source entropy always increases during transmission.",
      "Because digital information cannot be transmitted reliably.",
      "Because the receiver always has a larger alphabet than the transmitter."
    ],
    why: "Шум и искажения в канале делают принятый сигнал недетерминированной функцией переданного."
  },
  {
    id: 8,
    q: "What is the main idea of the concept \"information is digital\"?",
    correct: "Any information can be represented by discrete symbols (bits), and analog signals can be converted into digital form.",
    wrong: [
      "Only information stored in computers is truly information.",
      "Digital information has no entropy.",
      "Analog signals cannot carry information."
    ],
    why: "Идея цифрового представления: информация сводится к последовательности дискретных символов, обычно битов."
  },
  {
    id: 9,
    q: "What is a discrete random variable?",
    correct: "A random variable that takes values in a finite or countably infinite set.",
    wrong: [
      "A random variable that can take any real value.",
      "A random variable with a uniform distribution.",
      "A variable whose value is known in advance."
    ],
    why: "Дискретная случайная величина имеет конечный или счётный алфавит значений."
  },
  {
    id: 10,
    q: "What is the alphabet of a random variable X?",
    correct: "The set of all possible values that X can take.",
    wrong: [
      "The set of values of X with positive probability.",
      "The set of probabilities assigned to the values of X.",
      "The set of all possible outcomes of the underlying experiment."
    ],
    why: "Алфавит — все возможные значения. Значения с нулевой вероятностью входят в алфавит, но не в носитель."
  },
  {
    id: 11,
    q: "What does the probability distribution P(X) describe?",
    correct: "A mapping that assigns to each value x the probability that X = x.",
    wrong: [
      "A mapping that assigns to each outcome a numerical value.",
      "The set of values that X can take.",
      "The average value of X over repeated trials."
    ],
    why: "Распределение P(X) сопоставляет каждому значению x вероятность P(X = x)."
  },
  {
    id: 12,
    q: "What is the support of a random variable?",
    correct: "The set of values x for which P(X = x) > 0.",
    wrong: [
      "The entire alphabet of X, including zero-probability values.",
      "The set of values with the largest probability.",
      "The expected value of X."
    ],
    why: "Носитель — это значения, которые действительно могут появиться с положительной вероятностью."
  },
  {
    id: 13,
    q: "When are two random variables independent?",
    correct: "P(X,Y) = P(X)P(Y) for all x and y.",
    wrong: [
      "P(X|Y) = P(Y|X) for all x and y.",
      "H(X) = H(Y).",
      "P(X,Y) = P(X) + P(Y) for all x and y."
    ],
    why: "Независимость означает факторизацию совместного распределения в произведение маргинальных."
  },
  {
    id: 14,
    q: "What does mutual independence mean?",
    correct: "Every variable is independent of every subset of the others; the joint distribution is the product of all marginals.",
    wrong: [
      "Every pair of variables is independent.",
      "The variables have equal entropy.",
      "Each variable is independent of the sum of the others."
    ],
    why: "Взаимная независимость сильнее попарной: независимыми должны быть все подмножества переменных."
  },
  {
    id: 15,
    q: "What is pairwise independence?",
    correct: "Every pair of variables is independent, which does not necessarily imply mutual independence.",
    wrong: [
      "All variables together are mutually independent.",
      "Every variable is independent of all the others jointly.",
      "The variables are independent only after conditioning on a fourth variable."
    ],
    why: "Попарная независимость не гарантирует взаимную независимость для трёх и более переменных."
  },
  {
    id: 16,
    q: "What is conditional independence?",
    correct: "P(X,Z | Y) = P(X | Y)P(Z | Y) for all values.",
    wrong: [
      "P(X,Y,Z) = P(X)P(Y)P(Z).",
      "P(X | Z,Y) = P(X | Z) + P(X | Y).",
      "X and Z are independent in their marginal distributions."
    ],
    why: "Условная независимость означает, что при известном Y совместное распределение X и Z факторизуется."
  },
  {
    id: 17,
    q: "In the Markov chain X → Y → Z, what is the relationship between X and Z?",
    correct: "X and Z are conditionally independent given Y.",
    wrong: [
      "X and Z are independent in their marginals.",
      "Z is a deterministic function of X.",
      "X and Z are independent given every subset of variables."
    ],
    why: "В марковской цепи X → Y → Z выполняется I(X;Z|Y) = 0."
  },
  {
    id: 18,
    q: "What does conditional independence of X and Z given Y mean?",
    correct: "Knowing Y makes X and Z independent: P(X,Z|Y)=P(X|Y)P(Z|Y), equivalently I(X;Z|Y)=0.",
    wrong: [
      "Knowing Y increases the dependence between X and Z.",
      "X and Z are independent, and Y is independent of both.",
      "P(X,Y,Z)=P(X)P(Y)P(Z)."
    ],
    why: "Условная независимость — это независимость после фиксации условия Y."
  },
  {
    id: 19,
    q: "What is a Markov chain?",
    correct: "A sequence in which each variable is conditionally independent of all earlier variables given its immediate predecessor.",
    wrong: [
      "A sequence of mutually independent random variables.",
      "A sequence in which each variable is a deterministic function of the previous one.",
      "A sequence with identical marginal distributions."
    ],
    why: "Марковская цепь: P(x1,...,xn) = P(x1)P(x2|x1)...P(xn|x_{n-1})."
  },
  {
    id: 20,
    q: "What is the key property of three random variables X1, X2, and X3 forming a Markov chain?",
    correct: "Given X2, X1 and X3 are independent: I(X1;X3|X2)=0.",
    wrong: [
      "X1, X2, and X3 are mutually independent.",
      "X1 and X3 are independent without conditioning.",
      "X2 is independent of X1 and X3."
    ],
    why: "Ключевое свойство марковской цепи — условная независимость через соседнюю переменную."
  },
  {
    id: 21,
    q: "What happens when the order of a Markov chain is reversed?",
    correct: "It remains a Markov chain: X1 → X2 → X3 implies X3 → X2 → X1.",
    wrong: [
      "It is no longer a Markov chain in general.",
      "It becomes a sequence of independent variables.",
      "It becomes a Markov chain only if the variables are uniform."
    ],
    why: "Марковское свойство симметрично относительно обращения порядка."
  },
  {
    id: 22,
    q: "What is a Markov subchain?",
    correct: "Any subsequence of a Markov chain is again a Markov chain.",
    wrong: [
      "Only consecutive pairs form a Markov chain.",
      "Only the first and last variables form a Markov chain.",
      "No proper subsequence can be a Markov chain."
    ],
    why: "Любая подцепь марковской цепи снова является марковской цепью."
  },
  {
    id: 23,
    q: "What are the four main Shannon information measures?",
    correct: "Entropy, conditional entropy, mutual information, and conditional mutual information.",
    wrong: [
      "Entropy, variance, covariance, and correlation.",
      "Capacity, redundancy, distortion, and error probability.",
      "Joint entropy, joint probability, marginal probability, and likelihood."
    ],
    why: "Четыре основные меры Шеннона: H(X), H(Y|X), I(X;Y), I(X;Y|Z)."
  },
  {
    id: 24,
    q: "What does entropy measure?",
    correct: "The average uncertainty (or information content) of a random variable.",
    wrong: [
      "The maximum value that a random variable can take.",
      "The spread of a random variable around its mean.",
      "The probability of the most likely outcome."
    ],
    why: "Энтропия — средняя неопределённость исхода случайной величины."
  },
  {
    id: 25,
    q: "What is the unit of entropy when the logarithm has base 2?",
    correct: "Bit.",
    wrong: ["Nat.", "Byte.", "Hartley."],
    why: "При логарифме по основанию 2 единица энтропии — бит."
  },
  {
    id: 26,
    q: "What does the entropy of a random variable depend on?",
    correct: "Only on the probability distribution of X, not on the numerical values of its outcomes.",
    wrong: [
      "On the numerical values of the outcomes and their probabilities.",
      "Only on the size of the alphabet, not on the probabilities.",
      "On the mean and variance of X."
    ],
    why: "Энтропия зависит от вероятностей, но не от того, какими числами обозначены исходы."
  },
  {
    id: 27,
    q: "When does a binary entropy function reach its maximum value?",
    correct: "At p = 1/2, where it equals 1 bit.",
    wrong: [
      "At p = 0, where it equals 0 bits.",
      "At p = 1, where it equals 1 bit.",
      "At p = 1/4, where it equals 0.811 bits."
    ],
    why: "Функция h(p) максимальна при p = 1/2 и равна 1 биту."
  },
  {
    id: 28,
    q: "What does conditional entropy H(Y|X) measure?",
    correct: "The average uncertainty about Y that remains after X is known.",
    wrong: [
      "The uncertainty about X that remains after Y is known.",
      "The uncertainty about the pair (X,Y).",
      "The information that X and Y share."
    ],
    why: "H(Y|X) — сколько в среднем остаётся неизвестного про Y, если X уже известен."
  },
  {
    id: 29,
    q: "What is joint entropy H(X,Y)?",
    correct: "The entropy of the pair (X,Y), equal to H(X) + H(Y|X).",
    wrong: [
      "The sum H(X) + H(Y) always.",
      "The information shared by X and Y.",
      "The entropy of X minus the entropy of Y."
    ],
    why: "Совместная энтропия — неопределённость пары; по цепному правилу H(X,Y)=H(X)+H(Y|X)."
  },
  {
    id: 30,
    q: "What is the main meaning of mutual information between X and Y?",
    correct: "The amount of information that X and Y share, i.e., the reduction in uncertainty about one from knowing the other.",
    wrong: [
      "The total uncertainty of X and Y combined.",
      "The uncertainty about X after Y is known.",
      "The probability that X and Y are equal."
    ],
    why: "Взаимная информация I(X;Y)=H(X)−H(X|Y) показывает, насколько знание одной величины уменьшает неопределённость другой."
  },
  {
    id: 31,
    q: "What is a special property of mutual information I(X;Y)?",
    correct: "It is symmetric: I(X;Y) = I(Y;X).",
    wrong: [
      "It is always equal to H(X) + H(Y).",
      "It is antisymmetric: I(X;Y) = -I(Y;X).",
      "It can be negative when X and Y are dependent."
    ],
    why: "Взаимная информация симметрична и неотрицательна."
  },
  {
    id: 32,
    q: "What does conditional mutual information measure?",
    correct: "The information shared by X and Y given that Z is known.",
    wrong: [
      "The information shared by X and Y without any conditioning.",
      "The information about Z contained in X and Y separately.",
      "The entropy of Z given X and Y."
    ],
    why: "I(X;Y|Z) — сколько информации об X содержит Y после того, как известен Z."
  },
  {
    id: 33,
    q: "What is another name for variational distance?",
    correct: "Total variation distance.",
    wrong: ["Kullback–Leibler divergence.", "Hamming distance.", "Euclidean distance."],
    why: "Вариационное расстояние также называют расстоянием полной вариации."
  },
  {
    id: 34,
    q: "What does variational distance measure?",
    correct: "The largest difference between the probabilities that two distributions assign to the same event (half the L1 distance).",
    wrong: [
      "The average logarithmic ratio of probabilities.",
      "The number of symbols on which two distributions differ.",
      "The squared difference between their means."
    ],
    why: "V(P,Q) = 1/2 Σ|P(x)−Q(x)| — максимальное расхождение вероятностей одного и того же события."
  },
  {
    id: 35,
    q: "What is the main purpose of the chain rule for entropy?",
    correct: "To express the joint entropy of many variables as a sum of conditional entropies.",
    wrong: [
      "To express mutual information as a difference of entropies.",
      "To prove that entropy is always maximized by the uniform distribution.",
      "To compute the capacity of a channel."
    ],
    why: "Цепное правило раскладывает совместную энтропию на последовательность условных энтропий."
  },
  {
    id: 36,
    q: "What does the chain rule for entropy describe?",
    correct: "H(X1,...,Xn) = Σ_{i=1}^n H(Xi | X1,...,X_{i-1}).",
    wrong: [
      "H(X1,...,Xn) = Σ H(Xi) for independent variables only.",
      "I(X;Y) = H(X) − H(X|Y).",
      "H(X,Y) = H(X) + H(Y) + I(X;Y)."
    ],
    why: "Совместная энтропия равна сумме условных энтропий, добавляемых по одной переменной."
  },
  {
    id: 37,
    q: "What does informational divergence measure?",
    correct: "The expected logarithmic ratio log(P(X)/Q(X)); the inefficiency of using Q when the true distribution is P.",
    wrong: [
      "The maximum absolute difference between P and Q.",
      "The amount of information shared by P and Q.",
      "The entropy of the distribution P."
    ],
    why: "Дивергенция Кульбака–Лейблера D(P||Q) показывает, сколько теряется при замене истинного P на Q."
  },
  {
    id: 38,
    q: "Is informational divergence symmetric?",
    correct: "No, in general D(P||Q) ≠ D(Q||P).",
    wrong: [
      "Yes, D(P||Q) = D(Q||P) always.",
      "Only for binary distributions.",
      "Only when P and Q have disjoint supports."
    ],
    why: "Информационная дивергенция направлена: перестановка P и Q меняет результат."
  },
  {
    id: 39,
    q: "When is informational divergence equal to zero?",
    correct: "If and only if P = Q (almost everywhere).",
    wrong: [
      "If and only if P and Q have the same support.",
      "If and only if P and Q have the same mean.",
      "If and only if P and Q are uniform."
    ],
    why: "D(P||Q) = 0 тогда и только тогда, когда распределения совпадают."
  },
  {
    id: 40,
    q: "What is the main idea of the log-sum inequality?",
    correct: "Σ a_i log(a_i/b_i) ≥ (Σ a_i) log(Σ a_i / Σ b_i), with equality when a_i/b_i is constant.",
    wrong: [
      "Σ a_i log(a_i/b_i) ≤ (Σ a_i) log(Σ a_i / Σ b_i).",
      "Σ a_i b_i ≥ (Σ a_i)(Σ b_i).",
      "log(Σ a_i) = Σ log a_i."
    ],
    why: "Неравенство лог-суммы — базовый инструмент для доказательства неравенств теории информации."
  },
  {
    id: 41,
    q: "What does Pinsker's inequality connect?",
    correct: "Informational divergence and variational distance: small divergence implies small variational distance.",
    wrong: [
      "Entropy and mutual information.",
      "Channel capacity and signal-to-noise ratio.",
      "Source coding redundancy and block length."
    ],
    why: "Неравенство Пинскера связывает дивергенцию Кульбака–Лейблера с вариационным расстоянием."
  },
  {
    id: 42,
    q: "When is conditional mutual information equal to zero?",
    correct: "When X and Y are conditionally independent given Z.",
    wrong: [
      "When X and Y are independent in their marginals.",
      "When Z is a deterministic function of X.",
      "When H(X|Z) = H(Y|Z)."
    ],
    why: "I(X;Y|Z)=0 тогда и только тогда, когда X и Y условно независимы при известном Z."
  },
  {
    id: 43,
    q: "What can we say about Shannon's information measures?",
    correct: "They are all nonnegative: entropy, conditional entropy, mutual information, and conditional mutual information.",
    wrong: [
      "They can be negative when the variables are dependent.",
      "Only entropy is guaranteed to be nonnegative.",
      "They are nonnegative only for two variables."
    ],
    why: "Все четыре базовые меры Шеннона неотрицательны."
  },
  {
    id: 44,
    q: "When is the entropy of a random variable equal to zero?",
    correct: "When X is deterministic (one outcome has probability 1).",
    wrong: [
      "When X is uniform over its alphabet.",
      "When X has a large alphabet.",
      "When X is independent of another variable."
    ],
    why: "Энтропия равна нулю, когда исход известен заранее, то есть распределение вырождено."
  },
  {
    id: 45,
    q: "When is conditional entropy H(Y|X) equal to zero?",
    correct: "When Y is a deterministic function of X.",
    wrong: [
      "When X and Y are independent.",
      "When Y is uniform.",
      "When X is a deterministic function of Y."
    ],
    why: "H(Y|X)=0 означает, что по X значение Y определяется однозначно."
  },
  {
    id: 46,
    q: "When is mutual information between X and Y equal to zero?",
    correct: "When X and Y are independent.",
    wrong: [
      "When X and Y are identical.",
      "When one of them is uniform.",
      "When H(X) = H(Y)."
    ],
    why: "I(X;Y)=0 тогда и только тогда, когда X и Y независимы."
  },
  {
    id: 47,
    q: "What does the theorem \"Conditioning does not increase entropy\" mean?",
    correct: "H(Y|X) ≤ H(Y): knowing X cannot increase the uncertainty about Y.",
    wrong: [
      "H(Y|X) ≥ H(Y): conditioning always adds uncertainty.",
      "H(Y|X) = H(Y) for every X.",
      "H(X|Y) ≤ H(Y|X) always."
    ],
    why: "Дополнительное знание не может увеличить неопределённость: H(Y|X) ≤ H(Y)."
  },
  {
    id: 48,
    q: "When is conditional entropy H(Y|X) equal to H(Y)?",
    correct: "When X and Y are independent.",
    wrong: [
      "When Y is a deterministic function of X.",
      "When X is a deterministic function of Y.",
      "When H(X) = 0."
    ],
    why: "Если X и Y независимы, знание X ничего не даёт про Y, поэтому H(Y|X)=H(Y)."
  },
  {
    id: 49,
    q: "What is the Independence Bound for Entropy?",
    correct: "H(X1,...,Xn) ≤ Σ H(Xi), with equality if and only if the variables are mutually independent.",
    wrong: [
      "H(X1,...,Xn) ≥ Σ H(Xi), with equality for independent variables.",
      "H(X1,...,Xn) = Σ H(Xi) for every joint distribution.",
      "H(X1,...,Xn) ≤ max H(Xi)."
    ],
    why: "Совместная энтропия не превосходит суммы энтропий; равенство — ровно для взаимно независимых переменных."
  },
  {
    id: 50,
    q: "When does joint entropy equal the sum of individual entropies?",
    correct: "When the variables are mutually independent.",
    wrong: [
      "When the variables are pairwise independent only.",
      "When all variables are uniform.",
      "When the variables form a Markov chain."
    ],
    why: "H(X1,...,Xn)=ΣH(Xi) достигается тогда и только тогда, когда переменные взаимно независимы."
  },
  {
    id: 51,
    q: "What is the main idea of the data processing theorem?",
    correct: "Deterministic processing of data cannot increase the information it contains: if X→Y→Z, then I(X;Z) ≤ I(X;Y).",
    wrong: [
      "Processing data always increases mutual information.",
      "Mutual information is preserved under any function.",
      "The entropy of the output is always greater than the entropy of the input."
    ],
    why: "Обработка данных не создаёт новую информацию о первоисточнике: взаимная информация может только уменьшаться."
  },
  {
    id: 52,
    q: "According to the data processing theorem, what happens to mutual information after further processing?",
    correct: "It cannot increase; it can only stay the same or decrease.",
    wrong: [
      "It always increases.",
      "It doubles with each processing step.",
      "It becomes zero after any processing."
    ],
    why: "В цепи X→Y→Z выполняется I(X;Z) ≤ I(X;Y): обработка не добавляет информации."
  },
  {
    id: 53,
    q: "What is the maximum entropy of a random variable with a finite alphabet?",
    correct: "log |X| (log2 |X| bits), achieved by the uniform distribution.",
    wrong: [
      "|X| bits, achieved by any distribution.",
      "log(|X|−1) bits, achieved by the uniform distribution.",
      "It is unbounded for a finite alphabet."
    ],
    why: "Максимум энтропии на конечном алфавите равен log |X| и достигается при равномерном распределении."
  },
  {
    id: 54,
    q: "When does a random variable reach its maximum entropy?",
    correct: "When X is uniformly distributed over its alphabet.",
    wrong: [
      "When one outcome has probability 1.",
      "When the distribution is binary with p = 1/4.",
      "When X is independent of another variable."
    ],
    why: "Равномерное распределение максимизирует энтропию при фиксированном алфавите."
  },
  {
    id: 55,
    q: "What is Fano's inequality mainly used for?",
    correct: "To derive lower bounds on the error probability of guessing X from Y, e.g. in converse proofs.",
    wrong: [
      "To compute the exact capacity of a channel.",
      "To construct optimal prefix codes.",
      "To prove that mutual information is symmetric."
    ],
    why: "Неравенство Фано связывает условную энтропию с вероятностью ошибки и используется в доказательствах обратных теорем."
  },
  {
    id: 56,
    q: "What does a deterministic random variable have in terms of entropy?",
    correct: "Zero entropy.",
    wrong: ["One bit of entropy.", "log |X| bits of entropy.", "Entropy equal to its mean."],
    why: "Если значение случайной величины известно заранее, неопределённости нет: H(X)=0."
  },
  {
    id: 57,
    q: "What is the entropy rate of an information source?",
    correct: "The limit of (1/n)H(X1,...,Xn): the average entropy per symbol of the source.",
    wrong: [
      "The entropy of the first symbol H(X1).",
      "The maximum entropy over all symbols.",
      "The number of symbols produced per second."
    ],
    why: "Энтропийная скорость источника — предел средней энтропии на один символ."
  },
  {
    id: 58,
    q: "What does it mean for an information source to be stationary?",
    correct: "Its joint distribution is invariant under time shifts: P(X1,...,Xn)=P(X_{1+k},...,X_{n+k}).",
    wrong: [
      "Its output symbols are independent and identically distributed.",
      "Its entropy rate is zero.",
      "Its alphabet does not change over time."
    ],
    why: "Стационарность — инвариантность вероятностных распределений относительно сдвига по времени."
  },
  {
    id: 59,
    q: "What is the main purpose of an information diagram?",
    correct: "To visualize Shannon's information measures as sets and their intersections in a Venn-like diagram.",
    wrong: [
      "To draw the block diagram of a communication system.",
      "To show the flow of bits through a channel.",
      "To represent the state transition diagram of a Markov chain."
    ],
    why: "Информационная диаграмма представляет меры Шеннона как меры множеств и их пересечений."
  },
  {
    id: 60,
    q: "What set operation corresponds to the comma between random variables in information theory?",
    correct: "Union of sets.",
    wrong: ["Intersection of sets.", "Set difference.", "Complement of a set."],
    why: "В информационных диаграммах запятая соответствует объединению множеств."
  },
  {
    id: 61,
    q: "What set operation corresponds to the semicolon between random variables in information theory?",
    correct: "Intersection of sets.",
    wrong: ["Union of sets.", "Set difference.", "Symmetric difference of sets."],
    why: "В информационных диаграммах точка с запятой соответствует пересечению множеств."
  },
  {
    id: 62,
    q: "How is mutual information between two random variables represented in set theory?",
    correct: "The intersection of the sets representing X and Y: I(X;Y)=μ(X∩Y).",
    wrong: [
      "The union: I(X;Y)=μ(X∪Y).",
      "The difference: I(X;Y)=μ(X\\Y).",
      "The complement: I(X;Y)=μ((X∪Y)^c)."
    ],
    why: "В информационной диаграмме взаимная информация — мера пересечения множеств X и Y."
  },
  {
    id: 63,
    q: "What is the main purpose of introducing the I-measure?",
    correct: "To assign a signed measure to the information diagram so that set expressions correspond exactly to Shannon information measures.",
    wrong: [
      "To measure the physical energy of a signal.",
      "To count the number of codewords in a prefix code.",
      "To estimate the error probability of a channel."
    ],
    why: "I-мера формализует информационные диаграммы: операции над множествами соответствуют выражениям из мер Шеннона."
  },
  {
    id: 64,
    q: "What does the inclusion-exclusion formula calculate?",
    correct: "The measure of a union expressed through sums and differences of intersections, e.g. μ(X∪Y)=μ(X)+μ(Y)−μ(X∩Y).",
    wrong: [
      "The measure of an intersection expressed as a product of measures.",
      "The entropy of a sum of independent variables.",
      "The probability of a union of disjoint events."
    ],
    why: "Формула включений-исключений выражает меру объединения через меры пересечений."
  },
  {
    id: 65,
    q: "What does it mean for the I-measure to be consistent with Shannon's information measures?",
    correct: "Its values on set expressions equal the corresponding Shannon measures, e.g. μ(X)=H(X) and μ(X∩Y)=I(X;Y).",
    wrong: [
      "It assigns equal measure to all atoms.",
      "It is always nonnegative for any number of variables.",
      "It ignores conditional measures."
    ],
    why: "Согласованность означает, что мера каждого множества и пересечения совпадает с нужной информационной мерой."
  },
  {
    id: 66,
    q: "Is the I-measure always non-negative for two random variables?",
    correct: "Yes, for two variables all atoms are nonnegative (entropies and mutual information).",
    wrong: [
      "No, it can be negative even for two variables.",
      "Only when the variables are independent.",
      "Only when both variables are uniform."
    ],
    why: "Для двух переменных атомы равны H(X|Y), I(X;Y) и H(Y|X) и все неотрицательны. Отрицательные атомы появляются начиная с трёх переменных."
  },
  {
    id: 67,
    q: "What is the main purpose of information diagrams?",
    correct: "To derive and check information identities and inequalities visually, using set-theoretic reasoning.",
    wrong: [
      "To compute the Fourier transform of a signal.",
      "To design error-correcting codes.",
      "To prove the sampling theorem."
    ],
    why: "Информационные диаграммы позволяют выводить и проверять тождества и неравенства для мер Шеннона."
  },
  {
    id: 68,
    q: "What happens to the I-measure for random variables forming a Markov chain?",
    correct: "The atom corresponding to I(X;Z|Y) vanishes (X∩Z outside Y has zero measure), simplifying the diagram.",
    wrong: [
      "All atoms of the diagram become zero.",
      "The I-measure becomes negative.",
      "Nothing changes; Markov chains have no effect on the I-measure."
    ],
    why: "Для цепи X→Y→Z выполняется I(X;Z|Y)=0, поэтому соответствующий атом диаграммы равен нулю."
  },
  {
    id: 69,
    q: "What is required to achieve perfect secrecy in a cryptosystem?",
    correct: "The ciphertext must reveal no information about the message: H(M|C)=H(M), equivalently I(M;C)=0.",
    wrong: [
      "The key must be longer than the message.",
      "The ciphertext must be shorter than the message.",
      "The encryption algorithm must be public."
    ],
    why: "Совершенная секретность означает, что шифртекст не уменьшает неопределённость сообщения."
  },
  {
    id: 70,
    q: "What does Shannon's Perfect Secrecy Theorem state about the key?",
    correct: "The key entropy must be at least the message entropy: H(K) ≥ H(M).",
    wrong: [
      "The key entropy must be at most the message entropy: H(K) ≤ H(M).",
      "The key must be as long as the ciphertext.",
      "The key must be independent of the message but may have zero entropy."
    ],
    why: "Для совершенной секретности необходимо H(K) ≥ H(M); одноразовый блокнот достигает равенства."
  },
  {
    id: 71,
    q: "What does the Imperfect Secrecy Theorem describe?",
    correct: "It bounds message equivocation by key entropy: H(K) ≥ H(M|C) = H(M) − I(M;C).",
    wrong: [
      "It states that H(K) ≤ H(M|C) for every cipher.",
      "It states that imperfect secrecy is impossible.",
      "It states that the ciphertext entropy equals the key entropy."
    ],
    why: "Теорема о несовершенной секретности: энтропия ключа не меньше остаточной неопределённости сообщения при известном шифртексте."
  },
  {
    id: 72,
    q: "What are Shannon-type inequalities?",
    correct: "Linear inequalities among Shannon measures implied by the nonnegativity of entropy and conditional mutual information.",
    wrong: [
      "Inequalities that hold only for Gaussian distributions.",
      "Inequalities involving the physical energy of signals.",
      "Inequalities that characterize all error-correcting codes."
    ],
    why: "Шенноновские неравенства следуют из базовых неравенств неотрицательности информационных мер."
  },
  {
    id: 73,
    q: "What is a source code in information theory?",
    correct: "A mapping from source messages (or blocks) to finite strings over a code alphabet.",
    wrong: [
      "A mapping from channel inputs to outputs.",
      "A probability distribution on the source alphabet.",
      "A procedure for encrypting messages."
    ],
    why: "Код источника сопоставляет сообщениям (или блокам) кодовые слова над кодовым алфавитом."
  },
  {
    id: 74,
    q: "What does it mean for a code to be uniquely decodable?",
    correct: "Every finite string over the code alphabet is the encoding of at most one source sequence.",
    wrong: [
      "No codeword is a prefix of another codeword.",
      "Every source message has exactly one codeword.",
      "The code has the minimum possible expected length."
    ],
    why: "Однозначная декодируемость: никакая последовательность кодовых слов не может быть прочитана двумя разными способами."
  },
  {
    id: 75,
    q: "What does the Kraft inequality determine?",
    correct: "A necessary and sufficient condition for the existence of a prefix code with given codeword lengths: Σ D^{−l_i} ≤ 1.",
    wrong: [
      "A necessary and sufficient condition for a code to be uniquely decodable: Σ D^{−l_i} = 1.",
      "An inequality relating entropy to mutual information.",
      "A bound on the error probability of a channel code."
    ],
    why: "Неравенство Крафта характеризует длины кодовых слов префиксных кодов над алфавитом размера D."
  },
  {
    id: 76,
    q: "What is the expected length of a code?",
    correct: "Σ p_i l_i, the average number of code symbols per source symbol.",
    wrong: [
      "Σ l_i, the sum of all codeword lengths.",
      "max l_i, the length of the longest codeword.",
      "Σ p_i / l_i, the average probability per code symbol."
    ],
    why: "Средняя длина кода — взвешенная по вероятностям сумма длин кодовых слов."
  },
  {
    id: 77,
    q: "What does the entropy bound state about a uniquely decodable code?",
    correct: "For any uniquely decodable code, L ≥ H(X) (in bits); entropy is a lower bound on average length.",
    wrong: [
      "L ≤ H(X) for every uniquely decodable code.",
      "L = H(X) for every prefix code.",
      "L ≥ log |X| for every code."
    ],
    why: "Средняя длина любого однозначно декодируемого кода не меньше энтропии источника."
  },
  {
    id: 78,
    q: "What is the redundancy of a uniquely decodable code?",
    correct: "L − H(X), the excess of average code length over entropy.",
    wrong: [
      "H(X) − L, the shortfall of entropy below average length.",
      "L / H(X), the relative code length.",
      "The number of unused codewords."
    ],
    why: "Избыточность кода — разность между средней длиной и энтропией."
  },
  {
    id: 79,
    q: "What is a prefix code?",
    correct: "A code in which no codeword is a prefix of any other codeword.",
    wrong: [
      "A code in which every codeword has the same length.",
      "A code that is merely uniquely decodable.",
      "A code whose codewords are all prefixes of a single string."
    ],
    why: "Префиксный код: ни одно кодовое слово не является началом другого кодового слова."
  },
  {
    id: 80,
    q: "Why can prefix codes be decoded instantaneously?",
    correct: "Because no codeword is a prefix of another, the decoder can recognize the end of each codeword as soon as it is read.",
    wrong: [
      "Because all codewords have equal length.",
      "Because the code is optimal.",
      "Because the source is memoryless."
    ],
    why: "Как только прочитано кодовое слово, его нельзя спутать с началом более длинного, поэтому конец слова определяется сразу."
  },
  {
    id: 81,
    q: "What is the reaching probability of an internal node in a prefix code tree?",
    correct: "The sum of the probabilities of all leaves in the subtree rooted at that node.",
    wrong: [
      "The probability of the most likely leaf below the node.",
      "The number of leaves below the node divided by the alphabet size.",
      "The depth of the node in the tree."
    ],
    why: "Вероятность достижения узла равна сумме вероятностей всех листьев в его поддереве."
  },
  {
    id: 82,
    q: "When is an internal node called balanced?",
    correct: "Its two children have equal reaching probabilities (each equal to half the node's probability).",
    wrong: [
      "Its two children have equal depth.",
      "It has the maximum number of leaves.",
      "Its reaching probability equals 1/2 of the whole tree."
    ],
    why: "Сбалансированный узел делит свою вероятность между двумя потомками поровну."
  },
  {
    id: 83,
    q: "How is the total redundancy of a prefix code related to local redundancies?",
    correct: "The total redundancy is the weighted sum of local redundancies, weighted by the reaching probabilities of the internal nodes.",
    wrong: [
      "It is the maximum of the local redundancies.",
      "It is the sum of local redundancies without weights.",
      "It is always zero if the code is a prefix code."
    ],
    why: "Избыточность префиксного кода раскладывается по внутренним узлам: R = Σ p(v) · r(v)."
  },
  {
    id: 84,
    q: "When does a prefix code achieve the entropy bound?",
    correct: "When every codeword length satisfies l_i = −log_D p_i, i.e. the probabilities are negative powers of D.",
    wrong: [
      "When all codewords have the same length.",
      "When the code is uniquely decodable but not prefix.",
      "When the source alphabet is binary."
    ],
    why: "Равенство L=H достигается, когда длины кодовых слов точно равны −log_D p_i."
  },
  {
    id: 85,
    q: "What does a typical sequence represent in information theory?",
    correct: "A sequence whose empirical distribution is close to the source distribution (or whose per-symbol log-probability is close to −H).",
    wrong: [
      "A sequence that contains every symbol exactly once.",
      "A sequence with the highest probability among all sequences.",
      "A sequence generated by a deterministic source."
    ],
    why: "Типичная последовательность отражает вероятностную структуру источника: её эмпирическое распределение близко к истинному."
  },
  {
    id: 86,
    q: "What is the main purpose of the encoder in a source block code?",
    correct: "To map each source block to a codeword (index) that represents it.",
    wrong: [
      "To add redundancy for error correction.",
      "To modulate the signal for transmission.",
      "To estimate the channel noise."
    ],
    why: "Кодер источника сопоставляет блокам источника кодовые слова; добавление избыточности для защиты от ошибок — задача канального кодера."
  },
  {
    id: 87,
    q: "When does a decoding error occur in a source block code?",
    correct: "When the decoded block differs from the original source block.",
    wrong: [
      "When the encoder uses a codeword longer than the entropy.",
      "When the code is not a prefix code.",
      "When the channel capacity is exceeded."
    ],
    why: "Ошибка декодирования — это несовпадение восстановленного блока с исходным."
  },
  {
    id: 88,
    q: "What is strong typicality based on?",
    correct: "The empirical distribution of the sequence being close to the true distribution in the L∞ (componentwise) sense, with zero-probability symbols excluded.",
    wrong: [
      "Only the probability of the sequence being close to 2^{−nH}.",
      "The sequence having no repeated symbols.",
      "The sequence being generated by a uniform distribution."
    ],
    why: "Сильная типичность требует, чтобы эмпирические частоты всех символов были близки к вероятностям."
  },
  {
    id: 89,
    q: "What is the main difference between weak and strong typicality?",
    correct: "Weak typicality controls the average log-probability; strong typicality controls the empirical distribution itself. Strong implies weak.",
    wrong: [
      "Strong typicality is weaker than weak typicality.",
      "They are equivalent for all sources.",
      "Weak typicality requires a finite alphabet, strong does not."
    ],
    why: "Слабая типичность — про среднее −(1/n)log P(x^n), сильная — про сходимость эмпирического распределения."
  },
  {
    id: 90,
    q: "Which alphabet can be used for strong typicality?",
    correct: "A finite (discrete) alphabet.",
    wrong: [
      "Any continuous alphabet.",
      "Only a binary alphabet.",
      "Only an alphabet with uniform probabilities."
    ],
    why: "Сильная типичность определяется через эмпирические частоты символов, поэтому алфавит должен быть конечным."
  },
  {
    id: 91,
    q: "What is a Discrete Memoryless Channel (DMC)?",
    correct: "A channel with finite input and output alphabets and transition probabilities p(y|x) that are memoryless.",
    wrong: [
      "A channel whose output is a deterministic function of the input.",
      "A channel with feedback and memory.",
      "A channel that can transmit only one symbol."
    ],
    why: "ДКБП задаётся алфавитами входа и выхода и вероятностями перехода p(y|x), не зависящими от предыдущих символов."
  },
  {
    id: 92,
    q: "What does the transition probability p(y|x) describe?",
    correct: "The probability of receiving output y when input x is transmitted.",
    wrong: [
      "The probability of transmitting x when y is received.",
      "The joint probability of x and y.",
      "The probability that the channel is noiseless."
    ],
    why: "p(y|x) — условная вероятность наблюдать на выходе y при переданном символе x."
  },
  {
    id: 93,
    q: "What is the memoryless property of a DMC?",
    correct: "p(y^n|x^n) = ∏_{i=1}^n p(y_i|x_i); each output depends only on the corresponding input.",
    wrong: [
      "The channel output depends on all past inputs.",
      "The channel has no transition probabilities.",
      "The output alphabet equals the input alphabet."
    ],
    why: "В дискретном канале без памяти выход в момент i зависит только от входа в этот момент."
  },
  {
    id: 94,
    q: "What does the direct part of the Channel Coding Theorem state?",
    correct: "For every rate R < C, there exists a sequence of codes whose maximum error probability tends to zero.",
    wrong: [
      "For every rate R > C, reliable transmission is possible.",
      "The capacity is achieved only by linear codes.",
      "Feedback is necessary to achieve capacity."
    ],
    why: "Прямая часть теоремы: любая скорость ниже пропускной способности достижима с исчезающе малой ошибкой."
  },
  {
    id: 95,
    q: "What does the converse part of the Channel Coding Theorem state?",
    correct: "For any rate R > C, the error probability cannot be made arbitrarily small; reliable transmission is impossible.",
    wrong: [
      "For every R < C, the error probability is bounded away from zero.",
      "Capacity cannot be computed for memoryless channels.",
      "The average error equals the maximum error for all codes."
    ],
    why: "Обратная часть: выше пропускной способности надёжная передача невозможна."
  },
  {
    id: 96,
    q: "What is the relationship between average and maximum probability of error?",
    correct: "The maximum error is at least the average; a small average error implies the existence of a code with maximum error at most about twice the average (by expurgation).",
    wrong: [
      "The average error is always greater than the maximum error.",
      "They are always equal.",
      "A small maximum error does not imply a small average error."
    ],
    why: "P_e,max ≥ P_e,avg; выбрасывая худшую половину сообщений (expurgation), получают код с максимальной ошибкой не более 2P_e,avg."
  },
  {
    id: 97,
    q: "What is the main idea of the random coding scheme?",
    correct: "Choose codewords independently at random according to an input distribution, analyze the average error, and deduce the existence of a good code.",
    wrong: [
      "Choose the codebook that minimizes the error by exhaustive search.",
      "Transmit random noise instead of codewords.",
      "Use a random key to encrypt every codeword."
    ],
    why: "Случайное кодирование — вероятностный метод доказательства существования хорошего кода."
  },
  {
    id: 98,
    q: "Why can the random coding theorem guarantee a good code but not necessarily a practical one?",
    correct: "It is an existence proof (probabilistic method); it does not give an explicit, efficiently encodable/decodable code.",
    wrong: [
      "It requires infinite bandwidth.",
      "It only works for channels with feedback.",
      "It proves that no good codes exist."
    ],
    why: "Теорема гарантирует, что хороший код существует, но не предъявляет его явно и не даёт эффективных алгоритмов кодирования и декодирования."
  },
  {
    id: 99,
    q: "What is the main purpose of feedback in a communication system?",
    correct: "It can improve reliability and simplify coding, but it does not increase the capacity of a memoryless channel.",
    wrong: [
      "It doubles the capacity of every channel.",
      "It eliminates all noise from the channel.",
      "It makes the channel memoryless."
    ],
    why: "Для канала без памяти обратная связь не увеличивает пропускную способность, хотя может улучшать показатели ошибок и упрощать схемы."
  },
  {
    id: 100,
    q: "What is the main idea of the source-channel separation theorem?",
    correct: "Source coding and channel coding can be separated without loss: reliable transmission is possible iff the source entropy rate is below the channel capacity.",
    wrong: [
      "Channel coding must always precede source coding.",
      "Separation is optimal only for channels with feedback.",
      "The source entropy rate must exceed the channel capacity."
    ],
    why: "Теорема разделения: для точечной связи оптимальны отдельные кодер источника и кодер канала; нужно H(source) < C."
  },
  {
    id: 101,
    q: "What is Hamming distortion?",
    correct: "d(x,x̂)=0 if x=x̂ and 1 otherwise.",
    wrong: [
      "d(x,x̂)=|x−x̂| for real-valued symbols.",
      "d(x,x̂)=log(1+|x−x̂|).",
      "d(x,x̂)=0 for all x and x̂."
    ],
    why: "Искажение Хэмминга штрафует на 1 каждый неверно воспроизведённый символ и на 0 — верный."
  },
  {
    id: 102,
    q: "What does the expected Hamming distortion represent?",
    correct: "The average fraction of symbols that are reproduced incorrectly.",
    wrong: [
      "The maximum number of errors in a block.",
      "The probability that the whole block is decoded incorrectly.",
      "The squared error between the source and reproduction."
    ],
    why: "Среднее искажение Хэмминга — это средняя доля ошибочных символов."
  },
  {
    id: 103,
    q: "What does it mean for a distortion measure to be normal?",
    correct: "A distortion measure with d(x,x)=0 for every source symbol x.",
    wrong: [
      "A distortion measure that is symmetric.",
      "A distortion measure bounded by 1.",
      "A distortion measure that is convex."
    ],
    why: "Нормальная мера искажения не штрафует за точное воспроизведение символа: d(x,x)=0."
  },
  {
    id: 104,
    q: "What is a single-letter characterization in information theory?",
    correct: "Expressing a quantity such as capacity or rate-distortion as an optimization over single-symbol distributions, without limits over block length.",
    wrong: [
      "Describing a code by its shortest codeword.",
      "A characterization that uses only binary alphabets.",
      "A formula that depends only on the channel's noise variance."
    ],
    why: "Однобуквенная характеристика сводит задачу к оптимизации по распределению на одном символе, например C = max I(X;Y)."
  },
  {
    id: 105,
    q: "Why are Blahut-Arimoto algorithms used?",
    correct: "To compute channel capacity and rate-distortion functions numerically by iterative optimization.",
    wrong: [
      "To construct Huffman codes.",
      "To prove the source coding theorem.",
      "To estimate the entropy of a continuous signal."
    ],
    why: "Алгоритмы Блахута–Аримото итеративно вычисляют пропускную способность канала и функцию скорость-искажение."
  },
  {
    id: 106,
    q: "What is the main idea of the alternating optimization algorithm?",
    correct: "Alternately optimize the objective over two sets of variables; each step improves the objective and the algorithm converges to the optimum.",
    wrong: [
      "Optimize one variable once and stop.",
      "Randomly switch between two unrelated objectives.",
      "Alternate between encoding and decoding messages."
    ],
    why: "Поочерёдная оптимизация по двум группам переменных монотонно улучшает целевую функцию и сходится к оптимуму."
  },
  {
    id: 107,
    q: "Why are continuous-valued channels important in physical communication systems?",
    correct: "Because physical signals such as voltages and radio waves are continuous-valued, and Gaussian models describe many real channels.",
    wrong: [
      "Because discrete channels cannot transmit information.",
      "Because continuous channels have infinite capacity.",
      "Because digital modulation is impossible."
    ],
    why: "Реальные сигналы непрерывны по амплитуде; гауссовский канал — адекватная модель многих физических каналов."
  },
  {
    id: 108,
    q: "What is a Gaussian channel with noise energy N?",
    correct: "A channel Y = X + Z, where Z is Gaussian noise with variance/energy N and the input has a power constraint.",
    wrong: [
      "A channel whose noise is uniform on [0,N].",
      "A channel with no input power constraint.",
      "A channel with a finite input alphabet."
    ],
    why: "Гауссов канал: Y=X+Z, Z ~ N(0,N), при ограничении на мощность входа E[X²] ≤ P."
  },
  {
    id: 109,
    q: "What does the signal-to-noise ratio represent in a Gaussian channel?",
    correct: "The ratio of signal power to noise power; for a Gaussian channel C = ½ log(1 + P/N).",
    wrong: [
      "The ratio of bandwidth to noise power.",
      "The ratio of codeword length to block length.",
      "The ratio of channel capacity to entropy."
    ],
    why: "SNR = P/N — отношение мощности сигнала к мощности шума; пропускная способность гауссовского канала равна ½ log(1+SNR)."
  },
  {
    id: 110,
    q: "What is the main purpose of the Nyquist-Shannon sampling theorem?",
    correct: "A bandlimited signal can be reconstructed exactly from samples taken at a rate of at least twice its bandwidth (2W).",
    wrong: [
      "A signal must be sampled at least at its bandwidth W.",
      "Sampling at any rate preserves all information.",
      "Only digital signals can be sampled."
    ],
    why: "Теорема Котельникова–Шеннона: сигнал с полосой W точно восстанавливается по отсчётам с частотой не менее 2W."
  }
];

if (typeof module !== "undefined") {
  module.exports = QUESTIONS;
}
