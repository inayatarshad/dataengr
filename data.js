// All site text lives here. Every number comes from the CV.
window.PORTFOLIO = {
  name: "INAYAT ARSHAD",
  lab: "DATA LAB",
  subtitle: "DATA SYSTEMS FOR LANGUAGES AI LEAVES BEHIND",
  blurb: "I build datasets and data systems for languages that AI tends to leave behind: annotated corpora, linked-data models and search pipelines over 16,000+ research papers.",
  email: "enayyat156@gmail.com",
  links: [
    ["EMAIL", "mailto:enayyat156@gmail.com"],
    ["LINKEDIN", "https://www.linkedin.com/in/inayat-arshad/"],
    ["RESEARCHGATE", "https://www.researchgate.net/profile/Inayat-Arshad"],
    ["GITHUB", "https://github.com/inayatarshad"],
    ["NLP PORTFOLIO", "https://inayatarshad.github.io"]
  ],
  urdu: "عنایت ارشد",
  quote: ["In God we trust; all others must ", "bring data", ".", "W. Edwards Deming"],
  // the numbers from the NLP portfolio: [value, label]
  keyData: [
    [14337, "Urdu samples hand-annotated for toxic span detection"],
    [674866, "UniMorph triples benchmarked across five languages"],
    [16612, "papers indexed across 79 languages to find research gaps"],
    [30, "people in the applied AI department I lead at TechGIS"]
  ],
  // [label, value, decimals]
  stats: [["DATASET SAMPLES", 14337], ["PAPERS INDEXED", 16612], ["LANGUAGES TAGGED", 79], ["PUBLICATIONS", 4], ["GPA / 4.00", 3.72, 2]],

  // hero layers, bottom → top; `to` scrolls to a project card
  layers: [
    { n: "01", t: "SOURCES", s: "social media · news · YouTube · OpenAlex · Sentinel", to: "p-eo" },
    { n: "02", t: "DATA LAKE", s: "LACUNA · 130,930 → 16,612 papers", to: "p-lacuna" },
    { n: "03", t: "TRANSFORM", s: "URTOX · 14,337 samples · κ = 0.82", to: "p-urtox" },
    { n: "04", t: "KNOWLEDGE", s: "MorphoLens · 147,558 RDF triples", to: "p-morpholens" },
    { n: "05", t: "MODEL", s: "MUTEX · XLM-RoBERTa + CRF", to: "p-urtox" }
  ],

  projects: [
    {
      id: "p-lacuna", title: "LACUNA", sub: "Research Gap & Discovery Engine", tag: "INGESTION · RETRIEVAL",
      metric: "16,612", metricLabel: "relevant papers kept from 130,930 ACL Anthology + OpenAlex records",
      viz: { type: "bars", unit: "", items: [["records in", 130930], ["kept", 16612, 1]] },
      facts: ["79 languages × 26 tasks tagged", "BM25 index · 57,730 terms", "~250 ms query latency", "5-part gap-scoring model"],
      desc: "Automated ingestion that filters scholarly metadata to the papers that matter, tags each with language and task, and ranks the most under-researched language–task pairs, from Urdu and Sindhi to Welsh, Occitan and Somali. All metadata is reproducible and traceable to its source.",
      stack: ["Python", "OpenAlex", "ACL Anthology", "BM25"],
      links: [["CODE", "https://github.com/inayatarshad/research-gap_engine"], ["LIVE DEMO", "https://research-gap-engine.vercel.app"]]
    },
    {
      id: "p-urtox", title: "URTOX + MUTEX", sub: "Urdu toxic-span corpus and model", tag: "DATASET · NLP",
      metric: "14,337", metricLabel: "Urdu samples annotated at three levels: sentence, token span (BIO), subcategory",
      viz: { type: "bars", unit: "", max: 1, decimals: 2, items: [["Cohen's κ", 0.82, 1], ["Krippendorff's α", 0.81]] },
      facts: ["custom annotation protocol", "XLM-RoBERTa + CRF tagger", "explainability layer", "MUTEX-M speech: 77.1% F1"],
      desc: "Built from scratch: collected from social media, news and YouTube, with guidelines written to resolve disputes caused by code-switching, context and Urdu morphology. Extended into two speech datasets (URTOX-MM and 2,000 real recorded clips) and a text+speech model.",
      stack: ["XLM-RoBERTa", "CRF", "MMS-300M", "PyTorch"],
      links: [["CODE", "https://github.com/inayatarshad/toxic_span_detection_urdu"], ["LIVE DEMO", "https://toxic-span-detection-urdu.vercel.app"], ["MUTEX · ARXIV", "https://arxiv.org/abs/2603.05057"]]
    },
    {
      id: "p-linguaparity", title: "LinguaParity", sub: "Do multilingual LLMs give equal access to information?", tag: "EVALUATION PIPELINE",
      metric: "95% → 5%", metricLabel: "key facts found in native-language Wikipedia evidence, English vs Yoruba and Amharic",
      viz: { type: "bars", unit: "%", max: 100, items: [["English", 95], ["Spanish", 61], ["Dutch", 61], ["Yoruba", 5, 1], ["Amharic", 5, 1]] },
      facts: ["32 parallel information needs", "8 languages", "NLLB-200 + LaBSE alignment", "up to 4× more tokens"],
      desc: "A reproducible pipeline that retrieves live Wikipedia evidence and aligns it across languages, showing the gap starts in data availability before any model answers. Presented at ICAAD 2026 in Konya, Türkiye.",
      stack: ["Wikipedia API", "NLLB-200", "LaBSE", "LLMs"],
      links: [["PAPER", "https://www.researchgate.net/publication/415532766_LinguaParity_Do_Multilingual_LLMs_Provide_Equal_Access_to_Information_Across_Languages"]]
    },
    {
      id: "p-morpholens", title: "MorphoLens", sub: "Does morphology help on unseen lemmas?", tag: "DATA AUDIT · LINKED DATA",
      metric: "97%", metricLabel: "of test lemmas leaked into training under random splits",
      viz: { type: "bars", unit: "%", max: 100, items: [["random split", 43.6], ["lemma-disjoint", 27.4, 1]], caption: "same model, accuracy" },
      facts: ["674,866 UniMorph triples", "Urdu, Turkish, Romanian, Evenki, Chukchi", "147,558 RDF triples (OntoLex-Lemon)", "SHACL validation · SPARQL"],
      desc: "An audit showing how leaky splits inflate results for low-resource and endangered languages, then a clean republication of the Urdu paradigms as a validated, queryable linked-data lexicon.",
      stack: ["RDF", "OntoLex-Lemon", "SHACL", "SPARQL"],
      links: [["CODE", "https://github.com/inayatarshad/morpholens_app"], ["LIVE DEMO", "https://morpholens-app.vercel.app"]]
    },
    {
      id: "p-eo", title: "Earth Observation", sub: "Satellite pipelines · Space Systems Ltd", tag: "GEOSPATIAL · EDGE ML",
      metric: "0.81", metricLabel: "burn-scar IoU, against 0.45 for classic index methods",
      viz: { type: "bars", unit: "", max: 1, decimals: 2, items: [["burn-scar IoU", 0.81, 1], ["index method", 0.45]] },
      facts: ["Sentinel-1/2, Landsat-8, HLS", "60 sites across UK + Spain", "37,000+ images, leakage-free splits", "Jetson via ONNX + TensorRT"],
      desc: "Reproducible pipelines pulling multi-sensor imagery, curated into leakage-free splits. Land-use accuracy: 99.2%.",
      stack: ["Sentinel", "ConvNeXt", "ONNX", "TensorRT"],
      links: [["SPACE SYSTEMS", "https://spacesystems.uk"]]
    },
    {
      id: "p-emotion", title: "Multimodal Robustness", sub: "Emotion models under corrupted inputs", tag: "BENCHMARK",
      metric: "35–40%", metricLabel: "of model skill left when text is removed (vs 96% without speech + vision)",
      viz: { type: "bars", unit: "%", max: 100, items: [["drop speech + vision", 96], ["drop text", 37.5, 1]], caption: "skill above chance retained" },
      facts: ["14 corruption operators", "6 architectures + 4 fusion models", "CMU-MOSEI · 23K+ segments", "simulated ASR errors"],
      desc: "A reproducible corruption pipeline across speech, text and vision, showing that popular multimodal emotion models rely almost entirely on text.",
      stack: ["PyTorch", "TFN", "LMF", "MulT"],
      links: [["CODE", "https://github.com/inayatarshad/Multimodal-Emotion-Recognition"], ["LIVE DEMO", "https://multimodal-emotion-recognition-five.vercel.app"]]
    },
    {
      id: "p-almeria", title: "Illegal-Dump Detection", sub: "Almería, Spain · PNOA aerial imagery", tag: "GEOSPATIAL · COMPUTER VISION",
      metric: "0.51 → 0.86", metricLabel: "ranking accuracy (AP) on 2 km land blocks the model had never seen",
      viz: { type: "bars", unit: "", max: 1, decimals: 2, items: [["AP before", 0.51], ["AP after retraining", 0.86, 1]], caption: "tested once, on unseen land blocks" },
      facts: ["world's largest area of plastic greenhouses", "1,300 local image squares labelled by hand", "tile-by-tile scan of PNOA imagery", "greenhouse false alarms: 10 → 3"],
      desc: "Built an illegal-dump detection pipeline for Almería, Spain. It scans Spanish PNOA aerial imagery tile by tile, and I labelled 1,300 local image squares to retrain a ConvNeXt-Tiny classifier that tells dumps apart from the region's plastic greenhouses.",
      stack: ["PNOA", "ConvNeXt-Tiny", "Aerial imagery"],
      links: null
    },
    {
      id: "p-dermiere", title: "Dermiére Clinic OS", sub: "Multi-tenant clinic data platform", tag: "DATA MODEL · PLATFORM",
      metric: "11", metricLabel: "table PostgreSQL model with role-based access and analytics",
      viz: { type: "tables", items: ["patients", "consents", "consultations", "treatment_plans", "appointments", "invoices", "+5 more"] },
      facts: ["multi-location, multi-tenant", "role-based access control", "VYBERO voice agent writes bookings", "face data stays on-device"],
      desc: "A clinic platform whose voice agent writes bookings and call logs into the same records, while face-analysis data never leaves the patient's browser.",
      stack: ["PostgreSQL", "FastAPI", "RBAC"],
      links: [["CODE", "https://github.com/inayatarshad/dermiere_asthetics"], ["VYBERO DEMO", "https://dermiere-asthetics.vercel.app/vybero"]]
    }
  ],

  publications: [
    { id: "C1", status: "PUBLISHED", venue: "IEEE", link: "https://ieeexplore.ieee.org/document/11321422/", code: "https://github.com/inayatarshad/DRL-trust_x-drones", title: "TRUST-X: Real-Time Explainable Decision-Making Framework for Reinforcement Learning Based UAV Control", authors: "H. Akbar, I. Arshad, et al." },
    { id: "C2", status: "PRESENTED", venue: "ICAAD 2026 · Konya, Türkiye", link: "https://www.researchgate.net/publication/415532766_LinguaParity_Do_Multilingual_LLMs_Provide_Equal_Access_to_Information_Across_Languages", title: "LinguaParity: Do Multilingual LLMs Provide Equal Access to Information Across Languages?", authors: "I. Arshad" },
    { id: "J1", status: "UNDER REVIEW", venue: "Language Resources and Evaluation", link: "https://arxiv.org/abs/2603.05057", title: "MUTEX: Multilingual Transformers and CRF for Urdu Toxic Span Detection", authors: "I. Arshad, et al." },
    { id: "J2", status: "UNDER REVIEW", venue: "Computer Speech & Language", link: "https://www.researchgate.net/publication/414885823_Advancing_Urdu_Toxicity_Detection_Improved_Span_Models_and_a_Multimodal_Audio_Extension", title: "Advancing Urdu Toxicity Detection: Span Models and a Multimodal Audio Extension", authors: "F. Saleem, I. Arshad, et al." }
  ],

  experience: [
    { when: "2026 —", role: "AI/ML Engineer, Earth Observation & Geoinformatics", org: "Space Systems Ltd · Manchester, UK (remote)", url: "https://spacesystems.uk", pts: ["Satellite imagery pipelines for 60 sites; 37,000+ labelled images in leakage-free splits", "Edge deployment on Jetson Nano / AGX Orin"] },
    { when: "2025 —", role: "Head of Applied AI (promoted April 2026)", org: "TechGIS · Islamabad", url: "https://www.tech-gis.com/about", pts: ["Lead a 30-person applied AI department", "Built VYBERO, a real-time voice agent writing into PostgreSQL", "LLM usage analysis: Urdu calls cost more tokens than English"] },
    { when: "2025 — 26", role: "AI & ML Research Assistant", org: "PIEAS AI Center, Data Science Lab", url: "https://www.pieas.edu.pk", pts: ["Led data collection and annotation for URTOX", "Reproducible multimodal NLP workflows (MUTEX-M)"] },
    { when: "2025", role: "AI/ML Engineering Intern", org: "SIBER KOZA, NASTP · AI & Big Data Analytics", url: "https://nastp.gov.pk", pts: ["Anomaly detection on aircraft engine sensors: 92% accuracy", "FFT-based Transformers: 40% less compute"] },
    { when: "2025 — 26", role: "Teaching Assistant & Lab Engineer", org: "PIEAS", url: "https://www.pieas.edu.pk", pts: ["Information Storage and Retrieval; Intro to AI; Signal & Image Processing"] },
    { when: "2023", role: "AI Data Engineer Intern", org: "Naeco Blue GmbH · Germany (remote)", url: "https://www.naeco.blue", pts: ["Prophet forecasting over Copernicus ERA5 rasters + air-quality series", "LangChain document extraction: ~60% less manual work"] }
  ],

  education: {
    degree: "BS Computer and Information Sciences", school: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)", url: "https://www.pieas.edu.pk", when: "2022 — 2026",
    grade: "3.72 / 4.00 (93%) · Certificate of Merit",
    thesis: "Linguistic Data Modeling for Low-Resource Contexts: Extending Urdu Toxic Span Detection into the Multimodal Domain",
    courses: [["Database Systems", "A-"], ["Information Storage & Retrieval", "A-"], ["Parallel & Distributed Processing", "A-"], ["Probability & Statistics", "A"], ["Fundamentals of ML", "A-"], ["Analysis of Algorithms", "A-"], ["Numerical Methods", "A"], ["Software Engineering", "A+"], ["Final-Year Thesis", "A"]]
  },

  skills: [
    ["DATA ENGINEERING & DATABASES", ["PostgreSQL", "MySQL", "PL/SQL", "ETL pipelines", "Apache Kafka", "Neo4j", "RDF · SPARQL · SHACL", "OntoLex-Lemon", "FAISS", "Qdrant", "ChromaDB", "Pinecone", "BM25", "ER / UML modelling", "Grafana", "Power BI", "Tableau"]],
    ["MACHINE LEARNING", ["PyTorch", "TensorFlow", "Hugging Face", "LoRA / PEFT", "LangChain", "LangGraph", "RAG", "SHAP", "Integrated Gradients", "Statistical testing", "W&B"]],
    ["LANGUAGE · SPEECH · VISION", ["Corpus construction", "Annotation (κ, α)", "spaCy", "NLTK", "wav2vec 2.0", "MMS-300M", "Whisper", "TorchAudio", "OpenCV", "MediaPipe"]],
    ["ENGINEERING", ["Python", "FastAPI", "Streamlit", "Docker", "Git", "Azure SQL MI", "ONNX", "TensorRT"]]
  ],

  beyond: {
    writing: [
      ["From Archives to Training Sets: The Real Cost of the Destruction of Books", "Paradigm Shift", "https://www.paradigmshift.com.pk/destruction-of-books/"],
      ["Why Synthetic Urdu Speech Needs a Reality Check", "Scientia", "https://scientiamag.org/why-synthetic-urdu-speech-needs-a-reality-check/"],
      ["An AI Did That: REA and the October 2026 Reverse-Engineering Wave", "Paradigm Shift", "https://www.paradigmshift.com.pk/rea/"]
    ],
    events: ["Junction 2026 · Espoo, Finland", "ICAAD 2026 · Selçuk University, Türkiye", "ICET 2025 · 20th IEEE Conference, Peshawar", ["KAUST workshop · Distributed Training of Large Models", "https://drive.google.com/file/d/1dckIjxXmMefYCFTgO3BKWAiMXGvmjSFC/view?usp=sharing"], ["KAIST EE Visit Camp · fully sponsored, Daejeon", "https://drive.google.com/file/d/18vZL2Df6LXk1tbuNV9kqdGcNr0nj5OFl/view?usp=sharing"]],
    awards: ["National Talent Recognition Award, Prime Minister's House", "Ranked 7th nationwide · ICAP Outstanding Performance", "Gold Medal, SSC", "Certificate of Appreciation, AI Community of Pakistan"],
    languages: [["Urdu", "native"], ["Punjabi", "native"], ["English", "C1–C2 · IELTS 8.0"], ["Spanish", "A1–A2"]],
    certs: ["NLP · Stanford / DeepLearning.AI", "Data Science · Johns Hopkins", "Ethical AI · University of Cambridge", "Mathematics for ML · Imperial College London", ["All certificates and credentials", "https://drive.google.com/file/d/1DLSmwaLzzj71KGKI7cA-4Y3F8Q2_OzO5/view?usp=sharing"]],
    volunteering: ["Rotary Club, Area Fellowship Coordinator", "IEEE Women in Engineering, Coordinator", "PIEAS Blood Donors Society, Vice President"]
  }
};
