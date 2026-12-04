// The reading list: papers the field of AI is built on, in four groups;
// inside each group the papers are oldest first. Every href
// points at the original publication or its canonical preprint.

export interface Paper {
  title: string;
  authors: string;
  year: number;
  href: string;
  /** One line on why the paper matters. */
  note: string;
  /** One of readingGroups. */
  group: string;
}

export const readingIntro =
  "Papers the field of artificial intelligence is built on, in the order they appeared. Each title links to the original.";

export const readingGroups: string[] = [
  "Before deep learning",
  "Deep learning",
  "Language models and agents",
  "Running machine learning systems",
];

export const papers: Paper[] = [
  // Before deep learning
  {
    title: "A Mathematical Theory of Communication",
    authors: "C. E. Shannon",
    year: 1948,
    href: "https://archive.org/details/bstj27-3-379",
    note: "Defines information and entropy.",
    group: "Before deep learning",
  },
  {
    title: "Computing Machinery and Intelligence",
    authors: "A. M. Turing",
    year: 1950,
    href: "https://doi.org/10.1093/mind/LIX.236.433",
    note: "Asks whether machines can think and proposes the imitation game.",
    group: "Before deep learning",
  },

  // Deep learning
  {
    title: "ImageNet Classification with Deep Convolutional Neural Networks",
    authors: "Krizhevsky, Sutskever, Hinton",
    year: 2012,
    href: "https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html",
    note: "The convolutional network that won ImageNet in 2012.",
    group: "Deep learning",
  },
  {
    title: "Efficient Estimation of Word Representations in Vector Space",
    authors: "Mikolov, Chen, Corrado, Dean",
    year: 2013,
    href: "https://arxiv.org/abs/1301.3781",
    note: "word2vec: words as vectors learned from text.",
    group: "Deep learning",
  },
  {
    title: "Generative Adversarial Networks",
    authors: "Goodfellow et al.",
    year: 2014,
    href: "https://arxiv.org/abs/1406.2661",
    note: "Two networks trained against each other to generate data.",
    group: "Deep learning",
  },
  {
    title: "Adam: A Method for Stochastic Optimization",
    authors: "Kingma, Ba",
    year: 2014,
    href: "https://arxiv.org/abs/1412.6980",
    note: "The optimiser most models are trained with.",
    group: "Deep learning",
  },
  {
    title: "Deep Residual Learning for Image Recognition",
    authors: "He, Zhang, Ren, Sun",
    year: 2015,
    href: "https://arxiv.org/abs/1512.03385",
    note: "Skip connections that made very deep networks trainable.",
    group: "Deep learning",
  },
  {
    title: "Denoising Diffusion Probabilistic Models",
    authors: "Ho, Jain, Abbeel",
    year: 2020,
    href: "https://arxiv.org/abs/2006.11239",
    note: "Image generation by learning to remove noise.",
    group: "Deep learning",
  },

  // Language models and agents
  {
    title:
      "Neural Machine Translation by Jointly Learning to Align and Translate",
    authors: "Bahdanau, Cho, Bengio",
    year: 2014,
    href: "https://arxiv.org/abs/1409.0473",
    note: "Introduces attention for translation.",
    group: "Language models and agents",
  },
  {
    title: "Attention Is All You Need",
    authors: "Vaswani et al.",
    year: 2017,
    href: "https://arxiv.org/abs/1706.03762",
    note: "The transformer architecture.",
    group: "Language models and agents",
  },
  {
    title:
      "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    authors: "Devlin, Chang, Lee, Toutanova",
    year: 2018,
    href: "https://arxiv.org/abs/1810.04805",
    note: "Pre-train once, fine-tune for many language tasks.",
    group: "Language models and agents",
  },
  {
    title: "Language Models are Few-Shot Learners",
    authors: "Brown et al.",
    year: 2020,
    href: "https://arxiv.org/abs/2005.14165",
    note: "GPT-3: one large model does new tasks from a few examples.",
    group: "Language models and agents",
  },
  {
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    authors: "Lewis et al.",
    year: 2020,
    href: "https://arxiv.org/abs/2005.11401",
    note: "Retrieves documents first, then generates the answer from them.",
    group: "Language models and agents",
  },
  {
    title: "ReAct: Synergizing Reasoning and Acting in Language Models",
    authors: "Yao et al.",
    year: 2022,
    href: "https://arxiv.org/abs/2210.03629",
    note: "Language models that reason and call tools in turns.",
    group: "Language models and agents",
  },

  // Running machine learning systems
  {
    title: "Hidden Technical Debt in Machine Learning Systems",
    authors: "Sculley et al.",
    year: 2015,
    href: "https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html",
    note: "Why the model is the small part of a production ML system.",
    group: "Running machine learning systems",
  },
];

/** The papers of one group, in list order. */
export function papersInGroup(group: string): Paper[] {
  return papers.filter((paper) => paper.group === group);
}
