/* ✏️ ALL PROJECT TEXTS LIVE HERE.
   - The first 5 projects go in the top row of folders, the other 4 in the bottom row.
   - "id" is used in the page address: project.html?id=<id>  (lowercase, no spaces).
   - "folder" is the short title shown on the folder.
   - Each section has a heading (h), optional paragraphs (p) and an optional bullet list (list).
*/
window.PROJECTS = [
  {
    id: "swiss-civic-chatbot",
    folder: "STEMilie, a civic chatbot for Switzerland",
    title: "STEMilie: a RAG chatbot for civic information",
    field: "Language models",
    year: 2025,
    repo: "swissAIhackaton",
    lead: "Built in a team at the Swiss AI Hackathon: a chatbot that helps anyone find their way through permits, registrations, tuition fees and transport in three Swiss cantons, answering only from official documents.",
    facts: [
      ["Context", "Swiss AI Hackathon, team project"],
      ["Tools", "Python, Apertus, FAISS, Streamlit, Airflow"],
      ["Cantons", "Zurich, Vaud, Neuchâtel"]
    ],
    sections: [
      { h: "Why we built it",
        p: ["As international students, we experienced firsthand how hard it is to navigate bureaucracy, regulations and logistics in a new country. You often don't know who to ask, and it is easy to get lost among dozens of websites, PDFs and regulations.",
            "So we imagined a “civic friend”: an accessible, transparent and reliable assistant that gives clear answers to practical questions. Our long-term vision is to connect it to a phone number or WhatsApp, so you can talk to it like a friend who is ready to help."] },
      { h: "How it works",
        p: ["The assistant follows the Retrieval-Augmented Generation (RAG) paradigm, running on the open-source Apertus model."],
        list: ["Official PDFs and web pages from the three cantons are downloaded and stored in a cloud knowledge base.",
               "Text is extracted, cleaned and split into chunks, then turned into embeddings.",
               "The embeddings are indexed in FAISS; for each question the most relevant chunks are retrieved and fed into the prompt together with the query.",
               "A Streamlit front-end lets users ask questions and explore the answers, keeping the conversation history.",
               "An Airflow pipeline checks document metadata and triggers automatic updates when new or modified files arrive."] },
      { h: "Trust and transparency",
        list: ["Every answer comes with its official sources: title, link and page of the document.",
               "When the information is not in the documents, the chatbot says so and points the user to the right office.",
               "This keeps answers verifiable and limits the risk of hallucinations."] },
      { h: "Room to grow",
        list: ["Covering the other 23 cantons only requires adding their official documents, with no retraining from scratch.",
               "The system can extend to new topics (healthcare, taxes, transport) and to the national languages: Italian, French, German and English.",
               "In the future the knowledge base could update itself by monitoring the cantons' official portals."] },
      { h: "Possible uses",
        p: ["Public administrations could adopt it as a digital front desk, while universities, companies and international-mobility organisations could offer it to students and foreign workers."] }
    ]
  },

  {
    id: "evaluation-scale-ai-agents",
    folder: "An evaluation scale for study-support AI agents",
    title: "Designing an evaluation scale for study-support AI agents",
    field: "Human–AI interaction",
    year: 2026,
    repo: "EvaluationScale_AI_Agents",
    lead: "How good are Claude and Gemini as academic mentors? We put the human back at the centre of the interaction and built a scale to judge what these models really contribute to studying.",
    facts: [
      ["Context", "Team project"],
      ["Models", "Claude, Gemini"],
      ["Framework", "Ethan Mollick, “Assigning AI: Seven Approaches for Students”"]
    ],
    sections: [
      { h: "The idea",
        p: ["We focused on the quality of the interaction with large language models used as academic-support agents. Our goal was to take a more central role as humans, creating a constructive, collaborative setting that could lead to a stronger critical result.",
            "We assigned Claude and Gemini the role of mentors, following the framework of Ethan Mollick's “Assigning AI: Seven Approaches for Students”."] },
      { h: "What we did",
        list: ["Built a SWOT analysis of LLMs as study-support agents, as the basis for the evaluation scale.",
               "Asked Claude and Gemini, acting as mentors under the Hound Protocol, to help us improve the SWOT.",
               "Used short, clear preset prompts to have the models review our work: they detected misclassifications and informal language.",
               "After the suggestions and the interaction, built Oversight and Traceability boxes.",
               "Developed an evaluation scale to assess the two models on three dimensions: Capacity, Alignment and Outcome."] },
      { h: "What we found",
        p: ["Both Claude and Gemini proved to be efficient study-support tools. However, they lacked academic references and showed transparency issues: they did not give real motivations for their answers or admit the weaknesses in their reasoning."] }
    ]
  },

  {
    id: "gcn-political-affiliation",
    folder: "Predicting political affiliation with GCNs",
    title: "Graph Convolutional Networks for political affiliation",
    field: "Deep learning",
    year: 2026,
    repo: "deep_learning_graph",
    lead: "Given a social network where some users' political affiliation is unknown, can a neural network infer it from who they are connected to?",
    facts: [
      ["Model", "Graph Convolutional Network"],
      ["Data", "1,490 users and a similarity matrix"],
      ["Task", "Semi-supervised node classification"]
    ],
    sections: [
      { h: "The data",
        p: ["The dataset contains 1,490 users of a social platform, split into three initial classes:"],
        list: ["632 users whose political affiliation is for group 1 (label 1)",
               "658 users whose political affiliation is not for group 1 (label −1)",
               "200 users whose affiliation is unknown (label 0)"] },
      { h: "",
        p: ["We are also given a user similarity matrix W with values in (0, 1), which describes the social relationships between users."] },
      { h: "The goal",
        p: ["Design a deep neural network that predicts the label of the users whose affiliation is unknown. These 200 users form the test set: their true labels are available in the input data, so the predictions can be checked."] },
      { h: "My approach",
        p: ["I chose a GCN because it can exploit the topology of the graph: each user's prediction draws on the information of the users they are connected to, which is exactly what this graph-shaped data offers."] }
    ]
  },

  {
    id: "ai-productivity",
    folder: "How AI affects productivity",
    title: "Analysing the impact of AI on productivity",
    field: "Data science",
    year: 2026,
    repo: "Analysis-of-AI-impact-on-productivity",
    lead: "Which working habits make people more productive when AI enters their job? A Random Forest model, explained with SHAP, gives some answers.",
    facts: [
      ["Model", "Random Forest Regressor"],
      ["Data", "4,500 rows, 15+ features"],
      ["Explainability", "SHAP"],
      ["Result", "R² 0.66"]
    ],
    sections: [
      { h: "Exploratory data analysis",
        list: ["Correlation analysis showed weak linear correlations, suggesting non-linear relationships.",
               "Outliers were detected with the IQR and Z-score methods.",
               "The target is close to normally distributed; skewed features, such as meeting hours, were log-transformed."] },
      { h: "Preprocessing",
        list: ["Imputation: mean for numerical features, most frequent value for categorical ones.",
               "Log1p transformation for skewed features (meeting hours per week, learning time per week).",
               "StandardScaler for all numerical features.",
               "OneHotEncoder for categorical features (job role, deadline pressure level)."] },
      { h: "Model",
        p: ["A Random Forest Regressor (100 trees) inside a single pipeline with the preprocessing steps, trained on 80% of the data and tested on the remaining 20%."] },
      { h: "Explainable AI",
        list: ["Global view: a SHAP summary plot shows the average impact of each feature across all predictions.",
               "Local view: a SHAP bar plot explains individual predictions, for example why a specific employee scored 44.65."] },
      { h: "Results",
        p: ["The model reaches an MSE of 66.69, an MAE of 6.61 and an R² of 0.66, explaining 66% of the variance. It handles non-linear patterns well, and SHAP makes its decisions transparent."],
        list: ["Positive drivers: share of automated tasks, focus hours per day, years of experience, work-life balance score.",
               "Negative drivers: meeting hours per week, manual work hours, error rate."] }
    ]
  },

  {
    id: "brain-modeling",
    folder: "Modeling neurodegenerative brains",
    title: "Computational modeling of neurodegenerative diseases",
    field: "Computational neuroscience",
    year: 2026,
    repo: "BrainModeling_NeurodegenerativeDiseases",
    lead: "We simulated three brains, one healthy, one with Alzheimer's disease and one with frontotemporal dementia, to see how each disease changes the way brain regions work together.",
    facts: [
      ["Context", "Brain Modeling course, BSc AI, 2025/26"],
      ["Team", "Sara Di Franco, Lucrezia Bernini, Alexandra Serena"],
      ["Model", "Wilson–Cowan neural mass model"],
      ["Data", "The Virtual Brain structural connectivity"]
    ],
    sections: [
      { h: "In short",
        p: ["Both diseases leave the inner workings of each brain region intact. What they change is how much input each region receives from the rest of the network. Alzheimer's lowers it almost everywhere, while frontotemporal dementia lowers it mainly in the frontal and temporal areas. Regions end up working in a less responsive state, where the same signal has a smaller effect."] },
      { h: "Building a “MiniBrain”",
        p: ["Inspired by Monteverdi et al. (2023), who used The Virtual Brain to show network-specific signatures across dementias, we started from The Virtual Brain's structural connectivity matrix: the physical wiring between 76 brain regions, derived from diffusion tractography. After normalising the connection weights and removing self-loops, we reduced it to 10 regions that are especially vulnerable in dementia:"],
        list: ["4 nodes of the Default Mode Network, among the first affected in Alzheimer's disease",
               "6 frontotemporal nodes, whose degeneration defines frontotemporal dementia"] },
      { h: "Simulating the diseases",
        p: ["A severity parameter α, from 0 (healthy) to 1 (maximal damage), degrades the connections. In Alzheimer's it acts mainly on the Default Mode Network; in frontotemporal dementia it targets the frontotemporal regions. Sweeping α produces a series of networks that follow each disease as it progresses."] },
      { h: "Brain dynamics",
        p: ["Each region is modeled as a Wilson–Cowan unit made of excitatory and inhibitory populations. The network is simulated for 30 seconds, with regions influencing each other through a global coupling parameter, for the healthy brain and both diseases at several severity levels.",
            "For every region we then studied the phase plane: nullclines, fixed points and their stability, computed from the eigenvalues of the Jacobian."] },
      { h: "Findings",
        list: ["The phase-plane structure is identical in all three brains: the diseases do not alter the local dynamics of each region.",
               "What changes is the effective input from the network, which moves each region to a different point of the same dynamical landscape.",
               "Alzheimer's produces diffuse changes across both networks and a global drop in sensitivity.",
               "Frontotemporal dementia produces focal frontotemporal changes, while the Default Mode Network stays close to healthy levels.",
               "Overall, the diseases rescale how responsive the network is rather than causing a qualitative change (bifurcation) in its dynamics."] }
    ],
    refs: [
      ["Monteverdi et al. (2023), Frontiers in Aging Neuroscience", "https://www.frontiersin.org/journals/aging-neuroscience/articles/10.3389/fnagi.2023.1204134/full"],
      ["Project report (PDF)", "https://github.com/alexandraserena/BrainModeling_NeurodegenerativeDiseases/blob/main/BrainModelingReport.pdf"]
    ]
  },

  {
    id: "particle-swarm-optimization",
    folder: "Particle Swarm Optimization in softpy",
    title: "Particle Swarm Optimization in softpy",
    field: "Soft computing",
    year: 2025,
    repo: "fuzzy_optimization_project",
    lead: "An implementation of Particle Swarm Optimization built on softpy, an educational Python library for soft computing.",
    facts: [
      ["Algorithm", "Particle Swarm Optimization"],
      ["Library", "softpy, by Andrea Campagner"],
      ["Tools", "Python, Jupyter"]
    ],
    sections: [
      { h: "What it does",
        p: ["The implementation extends softpy's MetaHeuristicsAlgorithm and FloatVectorCandidate classes with two custom components, keeping to the library's architecture and design conventions."],
        list: ["Particles update their position and velocity using inertia and the influence of their neighbourhood.",
               "The fitness function is the sphere function: minimising the sum of squared components.",
               "The notebook plots how fitness evolves across iterations."] },
      { h: "Structure",
        list: ["ParticleCandidate: an individual particle in the swarm.",
               "ParticleSwarmOptimizer: manages the swarm, updates positions and velocities and tracks the best solutions.",
               "PSO.ipynb: the notebook with setup, algorithm, experiments and visualisations."] }
    ]
  },

  {
    id: "crime-recidivism",
    folder: "Predicting criminal recidivism",
    title: "Predicting criminal recidivism",
    field: "Machine learning",
    year: 2025,
    repo: "CRIMERecidivism-BinaryClassification",
    lead: "An end-to-end pipeline to find the model that best predicts whether a defendant reoffends within two years of a previous charge.",
    facts: [
      ["Data", "COMPAS, 7,214 defendants from Broward County, Florida"],
      ["Best model", "Gradient Boosting, about 71% accuracy"],
      ["Validation", "Stratified K-Fold cross-validation"]
    ],
    sections: [
      { h: "The task",
        p: ["The goal is to predict whether a criminal defendant committed another crime within two years of the previous offence: a binary classification task."] },
      { h: "Features",
        list: ["Sex", "Race", "Age", "Prior crimes count", "Current charge degree: felony or misdemeanour", "Juvenile records (yes or no)"],
        p: ["The target is two-year recidivism (yes or no)."] },
      { h: "Preprocessing",
        list: ["Numerical features with missing values (prior crimes, juvenile records) are filled with a simple imputer; all numerical features are then standardised.",
               "The categorical feature with missing values (charge degree) is filled with the most frequent value; all categorical features are then one-hot encoded."] },
      { h: "Finding the best model",
        p: ["I combined sampling, dimensionality reduction and four different models into every possible configuration, then compared them with Stratified K-Fold cross-validation. The best-performing model was Gradient Boosting, with an accuracy of about 71%."] }
    ],
    refs: [
      ["Dataset on Kaggle", "https://www.kaggle.com/datasets/danofer/compass"]
    ]
  },

  {
    id: "rain-prediction",
    folder: "Predicting rainfall in Australia",
    title: "Predicting rainfall in Australia",
    field: "Machine learning",
    year: 2025,
    repo: "rainprediction",
    lead: "A Random Forest classifier that predicts rainfall in Australia from weather observations.",
    facts: [
      ["Model", "Random Forest classifier"],
      ["Data", "weatherAUS dataset"],
      ["Tuning", "Grid search with cross-validation"]
    ],
    sections: [
      { h: "What I did",
        p: ["I built a Random Forest classifier to predict rainfall in Australia, using the weatherAUS dataset. I then optimised the whole classifier pipeline with grid search cross-validation."] }
    ]
  },

  {
    id: "little-redhood-game",
    folder: "Little Redhood, a cannon game",
    title: "Little Redhood: a cannon game",
    field: "Game development",
    year: 2025,
    repo: "cannon_game_redhood",
    lead: "A cannon game built with Python and Kivy, following Little Redhood on her quest to save Grandma from the Wolf.",
    facts: [
      ["Tools", "Python, Kivy"],
      ["Content", "3 levels, 3 weapons, 4 types of obstacles"]
    ],
    sections: [
      { h: "The story",
        p: ["Little Redhood must save her Grandma from the Wolf and his allies, the Evil Crow and the Vicious Rattlesnake. Playing as Little Redhood, you shoot different projectiles at many kinds of obstacles. Each level has its own main enemy, and defeating it means passing the level. To win, you have to overcome the Wolf and save Grandma."] },
      { h: "Main features",
        list: ["3 levels with different obstacles and weapons",
               "3 types of weapons and 4 types of obstacles",
               "A final battle against the Wolf"] },
      { h: "How to play",
        p: ["To run the game you need to install the Kivy framework."] }
    ]
  }
];
