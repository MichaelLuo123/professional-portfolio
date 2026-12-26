const github = "https://github.com/MichaelLuo123";
const deepTrace = "https://github.com/VedPanse/DeepTrace";
const courtLogic = `${github}/court-logic`;
const voiceStudy = `${github}/ai-voice-emotion-study`;

export const DATA = {
  name: "Michael Luo",
  url: "https://professional-portfolio-25pe.vercel.app/",
  description:
    "Michael Luo, Data Science undergraduate at UC San Diego. Research on AI code review and speech perception, projects in machine learning and optimization, and software engineering experience.",
  resume: "/Resume_Michael_Luo.pdf",
  contact: {
    email: "mluo.lion@gmail.com",
    github,
    linkedin: "https://www.linkedin.com/in/michael-luo1/",
  },
  education: {
    school: "University of California, San Diego",
    degree: "B.S. in Data Science",
    graduation: "March 2027",
    gpa: "3.957",
    honors: ["Provost Honors (all quarters)", "HDSI Research Scholarship"],
    courses: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Database Management",
      "Scalable Systems",
      "Machine Learning",
      "Deep Learning",
      "Recommender Systems",
      "Computer Vision",
    ],
  },
  research: [
    {
      id: "deeptrace",
      title: "DeepTrace",
      status: "Ongoing team capstone",
      role: "Undergraduate Researcher",
      affiliation: "Safe Agentic AI",
      period: "Sep 2026 – Present",
      summary:
        "If a coding agent removes a permission check and then restores it, what should a reviewer see? Our team, advised by Babak Salimi, studies how code dependencies and edit history affect a language model’s security judgments.",
      contribution:
        "I compared four ways to present evidence to GPT-5 Nano and tested a checklist for tracing access rules. In a separate study, I verified the team’s analysis of 108 saved model responses.",
      detailsLabel: "Experiments and limitations",
      details: [
        "We wrote 24 edits to one TypeScript authorization module and checked the reference answers with Docker tests. Adding a dependency summary raised correct verdicts from 17 to 22. Neither form of edit history improved on that score.",
        "I split the same cases by role configuration to compare review prompts. The checklist scored 11/12 on the evaluation split versus 10/12 for dependencies alone. That baseline had scored 11/12 on these cases before, making the one-case difference inconclusive.",
        "In a separate 36-case study, filtering edits by file version reduced the mean evidence length from 737 to 513 tokens. The model recovered the current facts in every case, yet gave 24 correct verdicts with filtered history versus 26 with all edits.",
        "Our broader design links claims to file versions in a directed acyclic graph. These pilots tested narrower representations under controlled conditions. Across experiments, I helped automate response scoring and caching for 2,657 unique prompts.",
      ],
      followUp: {
        label: "Checklist comparison",
        url: `${deepTrace}/blob/main/research/deeptrace_experiments/harness_search/RESULTS.md`,
      },
      upcomingPoster: "Upcoming poster presentation",
      repository: deepTrace,
      report: `${deepTrace}/blob/main/research/deeptrace_experiments/application_monitor/RESULTS.md`,
      figure: {
        title: "Preliminary review accuracy",
        caption: "Initial pilot · 24 cases in one module",
        max: 100,
        unit: "%",
        rows: [
          { label: "Source code only", value: 70.8 },
          { label: "With dependencies", value: 91.7, highlight: true },
          { label: "With raw history¹", value: 70.8 },
          { label: "With structured history¹", value: 83.3 },
        ],
        note: "¹ Both history conditions include dependencies.",
      },
    },
    {
      id: "hdsi",
      title: "Emotion in AI-generated speech",
      role: "AI/ML Researcher",
      affiliation: "Halıcıoğlu Data Science Institute (HDSI)",
      period: "Sep 2025 – May 2026",
      summary:
        "Jiahe Qin and I studied how listeners hear emotion in synthetic speech, with guidance from Zhishang Luo. Listeners rated expressive delivery with neutral words 0.91 points higher than emotional words read in a neutral voice.",
      contribution:
        "I built a Python pipeline to link Qualtrics responses to 43 acoustic features from 32 clips. The April 2026 analysis covered 489 ratings from 102 listeners.",
      detailsLabel: "Study design and evaluation",
      details: [
        "We varied tone and wording independently in clips generated with ElevenLabs and Amazon Polly. The parser retained 465 ratings from 93 complete surveys and 24 ratings from nine partial surveys. We fit mixed-effects models with a separate intercept for each listener to account for repeated ratings.",
        "I used librosa to measure pitch, energy and spectral features, then tested whether they could predict which of seven emotions a listener would report.",
        "XGBoost correctly predicted 80 of 130 responses (61.5%) from listeners held out of training. Predicting each clip’s most common training label did equally well. The same clips appeared in both sets, so performance on new clips remains an open question.",
      ],
      poster: {
        title: "Disentangling Emotional and Linguistic Cues in AI-Generated Voice",
        event: "UC San Diego HDSI Research Gallery Walk, 2026",
        image: "/projects/HDSI_Research_Poster.png",
      },
      repository: voiceStudy,
      reportLabel: "Evaluation code",
      report: `${voiceStudy}/blob/main/analysis/ml_emotion_xgb.py`,
      figure: {
        title: "Mean emotional intensity",
        caption: "Observed means on a five-point scale",
        max: 5,
        unit: " / 5",
        rows: [
          { label: "Neutral tone and wording", value: 2.31 },
          { label: "Emotional tone only", value: 3.33, highlight: true },
          { label: "Emotional wording only", value: 2.42, highlight: true },
          { label: "Both emotional", value: 3.53 },
        ],
        note: "The two highlighted conditions isolate tone and wording.",
      },
    },
  ],
  projects: [
    {
      id: "swipenet",
      name: "SwipeNet",
      subtitle: "Neural swipe typing",
      description:
        "I built a browser keyboard that recognizes words from a continuous swipe. Geometric search narrows the dictionary to 64 candidates. A bidirectional LSTM and a CTC decoder rank them by how well each spelling fits the gesture.",
      result: "73.72% top-1 accuracy",
      evaluation:
        "On 47,930 swipes from 675 held-out sessions, training with real and synthetic gestures beat shape matching (62.43%) and synthetic-only training (65.98%).",
      detailsLabel: "Training and browser benchmarks",
      details: [
        "I trained a 53,659-parameter PyTorch model with 50,000 synthetic and 29,129 recorded gestures. All three methods used the same 5,000-word dictionary on the FUTO test set. Missing words accounted for 72.3% of the mixed model’s errors.",
        "That error pattern led me to test a larger dictionary in the browser. On 1,272 validation swipes, expanding to 20,000 words raised top-1 accuracy from 73.51% to 78.30%. Median decoding time rose from 0.4 to 0.7 ms in Chrome on an M2 Pro.",
        "The TypeScript decoder uses ONNX Runtime Web. Its top three predictions matched Python’s in order on all 1,272 validation swipes. The browser timings exclude input collection, loading and rendering.",
      ],
      screenshots: [
        {
          src: "/projects/swipenet.png",
          width: 1245,
          height: 566,
          alt: "A swipe through M, U, S, I and C ranks music ahead of mosaic and mystic.",
          caption:
            "SwipeNet’s live demo ranks three words from a single gesture. Recognition runs in the browser.",
        },
      ],
      repository: `${github}/Swipenet`,
      demo: "https://michaelluo123.github.io/Swipenet/",
    },
    {
      id: "court-logic",
      name: "Court Logic",
      subtitle: "NBA analytics · Local app",
      description:
        "I extended our four-person team’s hackathon game with a Bayesian player guesser and a lineup optimizer. The guesser updates probabilities after each answer, so one mistake doesn’t rule out the right player.",
      result: "85.25% simulated accuracy",
      evaluation:
        "The original decision tree scored 62.96%. Each method played 5,300 simulated games with 5% answer error, a known conference and a 15-question limit.",
      detailsLabel: "Algorithms and roster benchmarks",
      details: [
        "I built a Python and pandas pipeline to reconcile traded players by athlete ID. The local app uses 530 NBA players. The guesser ranks questions by expected reduction in entropy and updates probabilities in log space.",
        "I formulated lineup selection as a mixed-integer linear program with a binary variable for each player-position pair. A Next.js API runs HiGHS in WebAssembly to select two guards, two forwards and a center within budget.",
        "Of 24 budget and strategy combinations, 20 were feasible. HiGHS proved optimality in all 20, beating a greedy baseline in 16 and tying in four. For example, at 100 credits the balanced lineup scored 389.76 versus 334.97 on the custom objective.",
      ],
      followUp: {
        label: "Roster benchmarks",
        url: `${courtLogic}/blob/main/docs/roster/results.md`,
      },
      screenshots: [
        {
          src: "/projects/court-logic.png",
          width: 1242,
          height: 668,
          alt: "The first question of a 15-question game asks which conference the player competes in.",
          caption:
            "Court Logic running locally with the full 530-player pool. The public repository contains code and aggregate results.",
        },
        {
          src: "/projects/court-probabilities.png",
          width: 1242,
          height: 754,
          alt: "Algorithm View showing the five leading candidates and expected information gain after eight answers.",
          caption:
            "Algorithm View after eight answers. These are model probabilities for an example game, separate from the simulation benchmark.",
        },
      ],
      repository: courtLogic,
      report: `${courtLogic}/blob/main/docs/benchmarks/results.md`,
    },
  ],
  work: [
    {
      id: "sdsc",
      company: "San Diego Supercomputer Center (SDSC)",
      title: "Software Engineering Intern",
      period: "Jun 2025 – Sep 2025",
      logo: "/sdsc.png",
      project: "Cramr",
      summary:
        "Our SDSC team built Cramr, a React Native app for organizing study groups. I replaced hardcoded account IDs with a shared React user context so profiles, saved events and RSVPs followed the signed-in student.",
      outcome:
        "I built file sharing from the upload screen through the Express API to PostgreSQL. I also connected the map and event list so selecting a marker highlights its event card and selecting a card moves the map.",
      detailsLabel: "File sharing and deployment",
      details: [
        "I linked each file to an event and uploader in PostgreSQL. The Node.js endpoint checks whether the uploader is the organizer or an accepted attendee and enforces limits of 10 files per event and 20 MB per file.",
        "I added a password reset flow using Mailjet and scripted Docker Compose deployment to SDSC servers.",
      ],
      report: `${github}/Study-group-finder/commit/d5c8f07b4fc9a30288f1a9087140971776508362`,
      reportLabel: "Upload implementation",
      repository: `${github}/Study-group-finder`,
    },
    {
      id: "droppingcalc",
      company: "DroppingCalc",
      title: "Software Engineer",
      period: "Jan 2025 – Jun 2025",
      project: "DroppingCalc",
      summary:
        "A Fortnite screenshot can show the same bus route at different zoom levels. I worked on the Node.js and Python pipeline that reads the route from an uploaded screenshot and maps it to a common coordinate system for jump planning.",
      detailsLabel: "How the route detector works",
      details: [
        "The Node.js stage isolates the route by color in HSV space, closes small gaps and runs Canny edge detection. A Hough transform finds candidate lines, and the route arrows indicate travel direction.",
        "The Python stage uses OpenCV to match screenshot landmarks to a reference map. The implementation supports ORB and SIFT. The SIFT path rejects ambiguous matches with a nearest-neighbor ratio test before estimating scale and translation.",
      ],
      screenshots: [
        {
          src: "/projects/droppingcalc.jpg",
          width: 680,
          height: 500,
          alt: "DroppingCalc’s demo map with a bus route, jump point and automatic redeployment point.",
          caption:
            "DroppingCalc’s simplified public demo shows how a route informs jump timing. My work focused on extracting routes from screenshots.",
        },
      ],
      website: "https://www.droppingcalc.com/",
    },
  ],
  skills: [
    ["Languages", "Python, Java, TypeScript, JavaScript, SQL, C#, HTML, CSS"],
    [
      "Machine learning",
      "PyTorch, TensorFlow, scikit-learn, XGBoost, Transformers, ONNX Runtime Web",
    ],
    [
      "Data and visualization",
      "NumPy, pandas, Matplotlib, Seaborn, D3.js, OpenCV, librosa, Tableau, Excel",
    ],
    [
      "Web and mobile",
      "React, Next.js, Node.js, Express, FastAPI, Flask, React Native, Expo, Tailwind CSS",
    ],
    [
      "Systems and tools",
      "PostgreSQL, Docker, AWS EC2, HiGHS, Git, GitHub, npm, VS Code, IntelliJ, Jira",
    ],
  ],
};
