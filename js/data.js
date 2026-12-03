/* =========================================================
   ALL PORTFOLIO CONTENT LIVES HERE.
   Edit this file to update the site: no HTML changes needed.
   ========================================================= */
const PORTFOLIO = {
  profile: {
    name: "Dhanraj Kumar",
    photo: "assets/profile.jpg",
    roles: ["Full-Stack Developer", "Machine Learning Enthusiast", "Data Science Explorer", "Computer Science Student"],
    intro:
      "I build clean, useful software, from full-stack web apps to machine-learning models that turn data into decisions.",
    about: [
      "I'm a <b>Computer Science student</b> who enjoys the whole journey of building software: understanding a problem, designing a solution and shipping something people can actually use.",
      "My work sits where <b>web development</b> meets <b>data</b>. I build REST APIs and interactive frontends, train and evaluate ML models, and dig into datasets to find the story inside them.",
      "I care about code that is simple, readable and tested. Right now I'm looking for <b>internships and collaborative projects</b> where I can learn from great engineers.",
    ],
    facts: [
      ["Studying", "B.S. Computer Science"],
      ["Focus", "Full Stack · ML · Data"],
      ["Open to", "Internships & freelance"],
      ["Loves", "Problem solving"],
      ["Fuel", "Chai & curiosity"],
    ],
    email: "dhanrajarshi1@gmail.com",
    phone: "+92 308 7665066",
    phoneRaw: "+923087665066",
    github: "https://github.com/xpertdhanraj",
    githubUser: "xpertdhanraj",
    linkedin: "https://www.linkedin.com/in/dhanraj-kumar-952ab02b7/",
  },

  skills: [
    { title: "Languages", color: "yellow", items: ["Python", "JavaScript", "SQL", "C++", "Java", "HTML5 / CSS3"] },
    { title: "Full Stack", color: "pink", items: ["Node.js", "Express", "Flask", "REST APIs", "SQLite / MySQL", "Responsive UI"] },
    { title: "Machine Learning", color: "blue", items: ["scikit-learn", "Model Evaluation", "Hyper-parameter Tuning", "Classification", "Clustering"] },
    { title: "Data Science", color: "green", items: ["pandas", "NumPy", "Matplotlib", "Data Cleaning", "EDA", "Reporting"] },
    { title: "Tools", color: "orange", items: ["Git & GitHub", "VS Code", "Jupyter", "Postman", "Linux"] },
    { title: "Core CS", color: "purple", items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Testing"] },
  ],

  // category must be one of: "fullstack", "ml", "ds"
  projects: [
    {
      id: "taskflow-kanban",
      title: "TaskFlow",
      subtitle: "Full-Stack Kanban Board",
      category: "fullstack",
      color: "yellow",
      image: "assets/projects/taskflow-kanban.png",
      summary: "A Trello-style task manager with a REST API, drag-and-drop columns, live search and a progress tracker.",
      highlights: [
        "REST API with Express: create, read, update and delete tasks, plus filters and stats",
        "HTML5 drag & drop between To Do, In Progress and Done",
        "Input validation and error handling on the server",
        "Automated API tests with node:test",
      ],
      tech: ["Node.js", "Express", "JavaScript", "REST API", "CSS Grid"],
    },
    {
      id: "linksnip-url-shortener",
      title: "LinkSnip",
      subtitle: "URL Shortener + Analytics",
      category: "fullstack",
      color: "pink",
      image: "assets/projects/linksnip-url-shortener.png",
      summary: "Shortens long links with custom aliases and tracks every click in a SQLite database.",
      highlights: [
        "Random or custom short codes with collision checks",
        "302 redirects that log a timestamp and referrer for each click",
        "JSON API with daily click statistics for each link",
        "Blocks unsafe URL schemes such as javascript:",
      ],
      tech: ["Python", "Flask", "SQLite", "Jinja2", "pytest"],
    },
    {
      id: "digit-recognizer",
      title: "Digit Recognizer",
      subtitle: "Draw → Predict in real time",
      category: "ml",
      color: "blue",
      image: "assets/projects/digit-recognizer.png",
      summary: "Draw any digit on a canvas and a trained ML model predicts it instantly with ~98% test accuracy.",
      highlights: [
        "Compares SVM, a neural network (MLP) and KNN, then keeps the best model",
        "Data augmentation with pixel shifts for robustness",
        "Same preprocessing in the browser as the training data: crop, centre, pool",
        "Shows the probability for each digit and an 8×8 model's-eye view",
      ],
      tech: ["Python", "scikit-learn", "NumPy", "Flask", "Canvas API"],
    },
    {
      id: "breast-cancer-predictor",
      title: "Breast Cancer Predictor",
      subtitle: "End-to-end ML classification",
      category: "ml",
      color: "purple",
      image: "assets/projects/breast-cancer-predictor.png",
      summary: "Compares 4 classifiers with cross-validation, tunes the best and serves predictions in a web app.",
      highlights: [
        "96.5% accuracy and 0.996 ROC AUC on held-out test data",
        "Stratified 5-fold cross-validation and GridSearchCV tuning",
        "Permutation importance to explain the model",
        "Flask app with a JSON API and a live confusion matrix",
      ],
      tech: ["Python", "scikit-learn", "pandas", "Matplotlib", "Flask"],
    },
    {
      id: "sales-insights-analysis",
      title: "Sales Insights",
      subtitle: "E-commerce data analysis",
      category: "ds",
      color: "green",
      image: "assets/projects/sales-insights-analysis.png",
      summary: "Cleans 18k+ orders, calculates business KPIs and writes an HTML report with charts and insights.",
      highlights: [
        "Cleaning pipeline: duplicates, invalid quantities, missing values",
        "KPIs: revenue, AOV and year-over-year growth (+19%)",
        "Seasonality, category, weekday, region and channel analysis",
        "Insights are generated from the data, not hard-coded",
      ],
      tech: ["Python", "pandas", "NumPy", "Matplotlib", "EDA"],
    },
    {
      id: "customer-segmentation",
      title: "Customer Segmentation",
      subtitle: "RFM analysis + K-Means",
      category: "ds",
      color: "orange",
      image: "assets/projects/customer-segmentation.png",
      summary: "Groups customers into Champions, Loyal, New and Hibernating segments, each with a marketing action.",
      highlights: [
        "Recency, Frequency and Monetary (RFM) features from raw transactions",
        "Silhouette score to choose the number of clusters",
        "PCA visualisation and segment profiling",
        "Found that 12% of customers drive 58% of revenue",
      ],
      tech: ["Python", "pandas", "scikit-learn", "K-Means", "PCA"],
    },
  ],

  journey: [
    { when: "Present", title: "B.S. Computer Science", color: "green", text: "Studying core CS (data structures, algorithms, databases, operating systems) while building projects in web development, ML and data science." },
    { when: "Building", title: "Full-Stack & ML projects", color: "yellow", text: "Built and tested 6 projects: REST APIs, a URL shortener, ML classifiers, a digit recognizer and data-analysis reports." },
    { when: "The beginning", title: "Wrote my first line of code", color: "pink", text: "Started with a simple \"Hello, World!\" and got hooked on making computers do interesting things." },
  ],
};
