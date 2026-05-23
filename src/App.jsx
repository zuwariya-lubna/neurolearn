import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  BookOpen, Brain, Zap, Activity, Trophy, Clock, Play, RotateCcw,
  Sparkles, Lightbulb, Compass, CheckCircle2, XCircle, ArrowRight, ShieldCheck, ChevronRight
} from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts';

// Hard-coded quiz questions covering Gravity, Newton's Laws, Electromagnetism, Waves, Quantum Basics
const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Gravity",
    question: "What is the escape velocity from Earth's surface?",
    options: ["7.2 km/s", "11.2 km/s", "9.8 km/s", "16.7 km/s"],
    correctAnswer: 1,
    explanation: "The escape velocity is the minimum speed needed for a free, non-propelled object to escape from the gravitational influence of a primary body. For Earth, it is approximately 11.2 km/s."
  },
  {
    id: 2,
    category: "Newton’s Laws",
    question: "Which of Newton's laws explains why a passenger in a turning car feels pushed to the outside of the curve?",
    options: ["First Law (Inertia)", "Second Law (F=ma)", "Third Law (Action-Reaction)", "Law of Universal Gravitation"],
    correctAnswer: 0,
    explanation: "Newton's First Law (Inertia) states that an object in motion tends to stay in motion in a straight line. The passenger's body wants to continue going straight while the car turns, creating the sensation of being pushed outwards."
  },
  {
    id: 3,
    category: "Electromagnetism",
    question: "What physical law states that the induced electromotive force in a closed loop is equal to the negative rate of change of magnetic flux?",
    options: ["Gauss's Law", "Ampere's Law", "Faraday's Law of Induction", "Coulomb's Law"],
    correctAnswer: 2,
    explanation: "Faraday's Law of Induction is a basic law of electromagnetism predicting how a magnetic field will interact with an electric circuit to produce an electromotive force (EMF)."
  },
  {
    id: 4,
    category: "Waves",
    question: "Which phenomenon occurs when two waves meet and their displacement adds up to create a wave of larger amplitude?",
    options: ["Destructive Interference", "Constructive Interference", "Diffraction", "Refraction"],
    correctAnswer: 1,
    explanation: "Constructive interference occurs when the phase difference between waves is an even multiple of pi, causing their peaks to align and amplitudes to add together."
  },
  {
    id: 5,
    category: "Gravity",
    question: "How does the gravitational force between two masses change if the distance between them is doubled?",
    options: ["It doubles", "It is halved", "It increases by four times", "It decreases to one-quarter"],
    correctAnswer: 3,
    explanation: "According to Newton's Law of Universal Gravitation, gravitational force is inversely proportional to the square of the distance between the two masses (F ∝ 1/d²)."
  },
  {
    id: 6,
    category: "Newton’s Laws",
    question: "If a force of 10 N acts on an object of mass 2 kg, what is the acceleration of the object?",
    options: ["20 m/s²", "5 m/s²", "0.2 m/s²", "8 m/s²"],
    correctAnswer: 1,
    explanation: "Using Newton's Second Law (F = ma), acceleration is force divided by mass: a = 10 N / 2 kg = 5 m/s²."
  },
  {
    id: 7,
    category: "Electromagnetism",
    question: "Which particle is the primary carrier of electric current in metallic conductors?",
    options: ["Protons", "Neutrons", "Electrons", "Positrons"],
    correctAnswer: 2,
    explanation: "In metals, the outer electrons of atoms are loosely bound and free to move throughout the crystalline lattice, acting as charge carriers."
  },
  {
    id: 8,
    category: "Waves",
    question: "What is the term for the number of complete wave cycles that pass a given point per second?",
    options: ["Frequency", "Wavelength", "Amplitude", "Period"],
    correctAnswer: 0,
    explanation: "Frequency is measured in Hertz (Hz) and represents the number of oscillations or cycles per second."
  },
  {
    id: 9,
    category: "Gravity",
    question: "Which scientist first proposed that gravity is not a force, but a curvature of spacetime caused by mass and energy?",
    options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
    correctAnswer: 1,
    explanation: "Albert Einstein's General Theory of Relativity (1915) reformulated gravity as the geometric curvature of four-dimensional spacetime."
  },
  {
    id: 10,
    category: "Newton’s Laws",
    question: "A rocket pushes gas out of its engine downwards, and the rocket is propelled upwards. Which law does this demonstrate?",
    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Conservation of Charge"],
    correctAnswer: 2,
    explanation: "Newton's Third Law states that for every action, there is an equal and opposite reaction. The downward force of the exhaust gas is paired with an upward thrust on the rocket."
  },
  {
    id: 11,
    category: "Electromagnetism",
    question: "What does the permittivity of free space (ε₀) represent in Coulomb's Law?",
    options: ["The capacity of a vacuum to support electric fields", "The resistance of a vacuum to electric current", "The magnetic strength of a vacuum", "The speed of light in a medium"],
    correctAnswer: 0,
    explanation: "Vacuum permittivity ε₀ is a physical constant representing the capability of a vacuum to permit electric field lines."
  },
  {
    id: 12,
    category: "Quantum Basics",
    question: "Which experiment demonstrated the wave-particle duality of electrons by showing interference patterns when fired through a barrier?",
    options: ["Rutherford Gold Foil Experiment", "Double-Slit Experiment", "Stern-Gerlach Experiment", "Michelson-Morley Experiment"],
    correctAnswer: 1,
    explanation: "The double-slit experiment demonstrates wave-particle duality. Electrons fired at a double barrier produce an interference pattern characteristic of waves, rather than simple hits characteristic of particles."
  },
  {
    id: 13,
    category: "Gravity",
    question: "What is the gravitational acceleration (g) at the center of the Earth?",
    options: ["9.8 m/s²", "9.8 x 10⁶ m/s²", "0 m/s²", "Infinite"],
    correctAnswer: 2,
    explanation: "At the exact center of the Earth, the gravitational pull from all directions cancels out, resulting in a net gravitational acceleration of 0."
  },
  {
    id: 14,
    category: "Newton’s Laws",
    question: "A book rests on a table. The normal force exerted by the table on the book is equal and opposite to:",
    options: ["The frictional force on the book", "The gravitational force pulling the book down", "The atmospheric pressure on the book", "The force of the book's inertia"],
    correctAnswer: 1,
    explanation: "Since the book is in static equilibrium, the upward normal force from the table balances the downward force of gravity acting on the book."
  },
  {
    id: 15,
    category: "Electromagnetism",
    question: "What is the direction of magnetic field lines relative to a bar magnet?",
    options: ["From South pole to North pole outside the magnet", "From North pole to South pole outside the magnet", "They radiate outward in all directions", "They circle around the poles concentrically"],
    correctAnswer: 1,
    explanation: "By convention, magnetic field lines are drawn exiting the North pole and entering the South pole of a magnet, completing the loop through the magnet."
  }
];

const ACHIEVEMENTS_LIST = [
  { id: 'first_quiz', name: 'First Steps', description: 'Complete the Physics Quiz once', icon: 'Trophy' },
  { id: 'perfect_score', name: 'Physics Master', description: 'Achieve a perfect 15/15 score on the quiz', icon: 'Zap' },
  { id: 'explorer', name: 'Lab Explorer', description: 'Explore all three physics simulation labs', icon: 'Compass' },
  { id: 'curious_mind', name: 'Curious Mind', description: 'Trigger AI explanations 5 times', icon: 'Brain' },
  { id: 'speed_runner', name: 'Speed Demon', description: 'Finish the quiz in under 60 seconds', icon: 'Clock' },
  { id: 'einstein', name: 'Einstein Apprentice', description: 'Get a perfect score and explore all labs', icon: 'Activity' }
];

// Claude API Fetch Helper with Web-Scraping Wikipedia and Offline local fallbacks
const callClaude = async (prompt) => {
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });
    
    if (!response.ok) {
      throw new Error(`Claude API returned status ${response.status}`);
    }
    
    const data = await response.json();
    return data.content.map(b => b.text || "").join("");
  } catch (apiError) {
    console.warn("Claude API failed, attempting Web Crawl/Scrape fallback...", apiError);
    
    // Determine Wikipedia article title based on prompt contents
    let wikiTitle = "Physics";
    let isHint = false;
    let localBackup = "";
    const lowerPrompt = prompt.toLowerCase();
    
    if (lowerPrompt.includes("orbital mechanics") || lowerPrompt.includes("satellites")) {
      wikiTitle = "Orbital_mechanics";
      localBackup = "Orbital mechanics describes the motion of satellites orbiting a central body under gravity. The orbital speed is determined by the balance between the outward inertial centripetal motion and the inward gravitational attraction. In this simulation, you see the ISS orbiting closest and fastest, Hubble in a medium orbit, and the Moon orbiting furthest and slowest, demonstrating Kepler's Laws.";
    } else if (lowerPrompt.includes("pendulum") || lowerPrompt.includes("damping")) {
      wikiTitle = "Pendulum";
      localBackup = "A pendulum oscillates due to gravity pulling it back toward its center point. Its theoretical period T is calculated as 2π√(L/g), meaning that only the string length L and gravity g affect its timing, not the mass of the bob. Damping introduces air resistance, which drains energy and decreases oscillation amplitude.";
    } else if (lowerPrompt.includes("wave interference") || lowerPrompt.includes("superposition")) {
      wikiTitle = "Interference_(wave_propagation)";
      localBackup = "Wave interference occurs when two waves overlap in space. Constructive interference aligns peaks with peaks (or troughs with troughs) to create intensified cyan peaks or purple troughs. Destructive interference occurs when a peak aligns with a trough, canceling out and leaving dark neutral nodes.";
    } else if (lowerPrompt.includes("projectile motion") || lowerPrompt.includes("trajectory")) {
      wikiTitle = "Projectile_motion";
      localBackup = "Projectile motion describes an object moving under gravity's acceleration. Its path follows a parabolic trajectory arc. The horizontal velocity remains constant, while the vertical velocity decreases due to gravity until it hits zero at peak height and then accelerates downward, demonstrating the independence of orthogonal motions.";
    } else if (lowerPrompt.includes("physics question")) {
      isHint = true;
      if (lowerPrompt.includes("escape velocity")) {
        wikiTitle = "Escape_velocity";
        localBackup = "Escape velocity represents the minimum kinetic energy needed to escape a primary body's gravitational pull.";
      } else if (lowerPrompt.includes("turning car") || lowerPrompt.includes("passenger")) {
        wikiTitle = "Newton's_laws_of_motion";
        localBackup = "Think about Newton's First Law, which states that objects resist changes in their direction and velocity.";
      } else if (lowerPrompt.includes("induced electromotive force") || lowerPrompt.includes("magnetic flux")) {
        wikiTitle = "Faraday's_law_of_induction";
        localBackup = "This law connects the change in magnetic field lines over time with the generation of an electric voltage.";
      } else if (lowerPrompt.includes("displacement adds up")) {
        wikiTitle = "Interference_(wave_propagation)";
        localBackup = "When wave displacements add constructively, the resulting wave grows in amplitude.";
      } else if (lowerPrompt.includes("distance between them is doubled")) {
        wikiTitle = "Newton's_law_of_universal_gravitation";
        localBackup = "Remember that gravitational pull drops off with the square of the distance between the center of masses.";
      } else if (lowerPrompt.includes("force of 10 n")) {
        wikiTitle = "Newton's_laws_of_motion";
        localBackup = "Use the equation F = ma, dividing the force by the mass to find the acceleration.";
      } else if (lowerPrompt.includes("electric current in metallic")) {
        wikiTitle = "Electric_current";
        localBackup = "Identify the small, negatively charged subatomic particles that form a electron cloud in metals.";
      } else if (lowerPrompt.includes("wave cycles that pass")) {
        wikiTitle = "Frequency";
        localBackup = "Consider the quantity measured in Hertz (Hz), which represents counts of cycles per unit time.";
      } else if (lowerPrompt.includes("curvature of spacetime")) {
        wikiTitle = "General_relativity";
        localBackup = "This theory of gravity was published by Albert Einstein in 1915, replacing Newton's force description.";
      } else if (lowerPrompt.includes("rocket pushes gas")) {
        wikiTitle = "Newton's_laws_of_motion";
        localBackup = "Remember that forces always occur in equal and opposite action-reaction pairs.";
      } else if (lowerPrompt.includes("permittivity of free space")) {
        wikiTitle = "Vacuum_permittivity";
        localBackup = "This constant determines how easily an electric field can propagate through a complete vacuum.";
      } else if (lowerPrompt.includes("wave-particle duality")) {
        wikiTitle = "Double-slit_experiment";
        localBackup = "Look into the experiment where electrons are fired at two slits, creating interference bands.";
      } else if (lowerPrompt.includes("center of the earth")) {
        wikiTitle = "Gravity_of_Earth";
        localBackup = "At the center, you are surrounded by mass in all directions, so the gravitational forces cancel out.";
      } else if (lowerPrompt.includes("normal force exerted by the table")) {
        wikiTitle = "Normal_force";
        localBackup = "The book is stationary, so the upward normal force from the table must balance gravity.";
      } else if (lowerPrompt.includes("magnetic field lines")) {
        wikiTitle = "Magnetic_field";
        localBackup = "Lines exit the North pole and curve around to enter the South pole of the magnet.";
      } else {
        wikiTitle = "Physics";
        localBackup = "Focus on the basic principles of motion, energy, force fields, and conservation laws.";
      }
    }

    try {
      // Fetch summary from Wikipedia Rest API (crawls/scrapes clean summaries with CORS allowed)
      const wikiRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`);
      if (!wikiRes.ok) {
        throw new Error(`Wikipedia REST API returned status ${wikiRes.status}`);
      }
      const wikiData = await wikiRes.json();
      const extract = wikiData.extract || "";
      
      if (isHint) {
        return `[CRAWLER HINT] ${extract.split('.')[0]}.`;
      } else {
        return `<strong>[WEB SCRAPED FALLBACK: Wikipedia - ${wikiData.title}]</strong><br /><br />` + 
               `${extract}<br /><br />` + 
               `<strong>Simulation Context:</strong> ${localBackup}<br /><br />` +
               `<em>Note: Claude AI is currently offline. Active backup crawler retrieved physical data from Wikipedia.</em>`;
      }
    } catch (scrapeError) {
      console.warn("Web Crawl/Scrape failed. Falling back to local offline physics library.", scrapeError);
      
      if (isHint) {
        return `[LOCAL HINT] ${localBackup}`;
      } else {
        return `<strong>[OFFLINE LOCAL FALLBACK]</strong><br /><br />` + 
               `${localBackup}<br /><br />` + 
               `<em>Note: Live network and Claude AI services are currently unavailable. Loaded localized physics library description.</em>`;
      }
    }
  }
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export default function App() {
  const [state, setState] = useState({
    activeModule: 0,
    quiz: {
      questions: QUIZ_QUESTIONS,
      currentIndex: 0,
      answers: [],
      score: 0,
      attempts: 0,
      startTime: null
    },
    progress: {
      aiCalls: 0,
      visitedSims: [],
      quizHistory: [],
      radarScores: {
        "Gravity": 40,
        "Newton’s Laws": 40,
        "Waves": 40,
        "Electromagnetism": 40,
        "Quantum Basics": 40
      }
    },
    achievements: new Set(),
    sessionSeconds: 0
  });

  // Dynamic Google Font Loader
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,300;0,400;0,600;0,800;1,400&family=Orbitron:wght@400;700;900&display=swap';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Time Spent Counter
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        sessionSeconds: prev.sessionSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const changeModule = (index) => {
    setState(prev => ({
      ...prev,
      activeModule: index
    }));
  };

  // Triggers simulator visited track
  const trackVisitedSim = useCallback((simName) => {
    setState(prev => {
      if (prev.progress.visitedSims.includes(simName)) return prev;
      
      const updatedSims = [...prev.progress.visitedSims, simName];
      const newAchievements = new Set(prev.achievements);
      
      // Explorer Achievement: Visit all 3 sims
      if (updatedSims.length === 3) {
        newAchievements.add('explorer');
      }
      
      // Einstein Achievement: Perfect quiz (15) and visited all sims (3)
      const hasPerfectScore = prev.progress.quizHistory.some(h => h.score === 15) || prev.quiz.score === 15;
      if (updatedSims.length === 3 && hasPerfectScore) {
        newAchievements.add('einstein');
      }

      return {
        ...prev,
        progress: {
          ...prev.progress,
          visitedSims: updatedSims
        },
        achievements: newAchievements
      };
    });
  }, []);

  // Increments AI calls & checks badges
  const trackAICall = useCallback(() => {
    setState(prev => {
      const updatedCalls = prev.progress.aiCalls + 1;
      const newAchievements = new Set(prev.achievements);
      if (updatedCalls >= 5) {
        newAchievements.add('curious_mind');
      }
      return {
        ...prev,
        progress: { ...prev.progress, aiCalls: updatedCalls },
        achievements: newAchievements
      };
    });
  }, []);

  return (
    <div className="min-h-screen relative text-white flex flex-col md:flex-row overflow-hidden bg-[#050A1A]">
      {/* Dynamic Starfield Background */}
      <div className="starfield">
        <div className="stars"></div>
      </div>

      {/* Sidebar Navigation */}
      <Sidebar activeModule={state.activeModule} changeModule={changeModule} />

      {/* Main Panel Content Container */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-h-screen relative z-10">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#00D4FF]/20 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-glow-blue">
              NEUROLEARN
            </h1>
            <p className="text-sm text-gray-400 mt-1">Interactive AI-Driven Physics Workspace</p>
          </div>
          <div className="flex gap-4 items-center mt-3 sm:mt-0 text-sm font-semibold glass-card px-4 py-2 border border-[#00D4FF]/20 rounded-lg">
            <div className="flex items-center gap-1 text-[#00D4FF]">
              <Clock size={16} />
              <span>{formatTime(state.sessionSeconds)}</span>
            </div>
            <div className="w-px h-4 bg-gray-600"></div>
            <div className="flex items-center gap-1 text-[#7B2FFF] text-glow-purple">
              <Trophy size={16} />
              <span>{state.achievements.size} / 6 Badges</span>
            </div>
          </div>
        </header>

        <div className="transition-all duration-300">
          {state.activeModule === 0 && (
            <ThreeDGravityModule trackAICall={trackAICall} />
          )}
          {state.activeModule === 1 && (
            <QuizModule state={state} setState={setState} trackAICall={trackAICall} />
          )}
          {state.activeModule === 2 && (
            <SimLabModule trackVisitedSim={trackVisitedSim} trackAICall={trackAICall} />
          )}
          {state.activeModule === 3 && (
            <DashboardModule state={state} />
          )}
        </div>
      </main>
    </div>
  );
}

/* Sidebar Component */
function Sidebar({ activeModule, changeModule }) {
  const tabs = [
    { icon: <Compass className="w-6 h-6" />, label: "3D Gravity Sim" },
    { icon: <BookOpen className="w-6 h-6" />, label: "Physics Quiz" },
    { icon: <Activity className="w-6 h-6" />, label: "Physics Lab" },
    { icon: <Trophy className="w-6 h-6" />, label: "Dashboard" }
  ];

  return (
    <aside className="w-full md:w-20 md:min-h-screen bg-[#050A1A]/85 backdrop-blur-md border-b md:border-b-0 md:border-r border-[#00D4FF]/20 flex md:flex-col items-center justify-between p-4 z-20">
      <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-[#00D4FF] to-[#7B2FFF] shadow-[0_0_15px_rgba(0,212,255,0.4)]">
        <Brain className="w-7 h-7 text-white" />
      </div>
      <nav className="flex md:flex-col justify-around w-full md:w-auto md:gap-6">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => changeModule(idx)}
            className={`group relative p-3 rounded-xl transition-all duration-300 flex items-center justify-center ${
              activeModule === idx
                ? 'bg-gradient-to-r from-[#00D4FF]/20 to-[#7B2FFF]/20 border border-[#00D4FF] text-[#00D4FF] shadow-[0_0_10px_rgba(0,212,255,0.25)]'
                : 'text-gray-400 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/5'
            }`}
            title={tab.label}
          >
            {tab.icon}
            {/* Tooltip */}
            <span className="absolute left-24 hidden md:group-hover:inline-block bg-[#050A1A] border border-[#00D4FF]/30 text-xs px-3 py-1.5 rounded-lg whitespace-nowrap z-50 shadow-xl transition-opacity">
              {tab.label}
            </span>
          </button>
        ))}
      </nav>
      <div className="hidden md:block text-xs text-gray-500 text-center font-bold">
        v1.0
      </div>
    </aside>
  );
}

/* MODULE 1: 3D Gravity & Orbit Sim */
function ThreeDGravityModule({ trackAICall }) {
  const canvasRef = useRef(null);
  const issLabelRef = useRef(null);
  const hubbleLabelRef = useRef(null);
  const moonLabelRef = useRef(null);

  const [gravity, setGravity] = useState(1.0);
  const [speed, setSpeed] = useState(1.0);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const gravityRef = useRef(gravity);
  const speedRef = useRef(speed);

  useEffect(() => {
    gravityRef.current = gravity;
  }, [gravity]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Dimensions
    const width = 600;
    const height = 400;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 8, 14);
    camera.lookAt(0, 0, 0);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x0e172c, 2.0);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunLight.position.set(5, 7, 5);
    scene.add(sunLight);

    // Central Earth
    const earthGeometry = new THREE.SphereGeometry(1.8, 32, 32);
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x0066ff,
      emissive: 0x03122c,
      shininess: 40,
      specular: 0x00d4ff
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);

    // Atmosphere Shell
    const atmosGeometry = new THREE.SphereGeometry(2.05, 32, 32);
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: 0x7b2fff,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const atmosphere = new THREE.Mesh(atmosGeometry, atmosMaterial);
    scene.add(atmosphere);

    // Satellites Configuration
    const satellites = [
      {
        name: 'ISS',
        mesh: new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshPhongMaterial({ color: 0xff00b7, emissive: 0x330010 })),
        radius: 2.8,
        baseSpeed: 0.035,
        angle: 0,
        tiltX: 0.25,
        tiltZ: 0.1,
        color: 0xff00b7,
        trailPoints: [],
        labelRef: issLabelRef
      },
      {
        name: 'Hubble',
        mesh: new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshPhongMaterial({ color: 0x00f0ff, emissive: 0x003333 })),
        radius: 4.2,
        baseSpeed: 0.022,
        angle: 2.2,
        tiltX: -0.15,
        tiltZ: -0.3,
        color: 0x00f0ff,
        trailPoints: [],
        labelRef: hubbleLabelRef
      },
      {
        name: 'Moon',
        mesh: new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshPhongMaterial({ color: 0xe0e0e0, emissive: 0x222222 })),
        radius: 6.4,
        baseSpeed: 0.008,
        angle: 4.5,
        tiltX: 0.1,
        tiltZ: -0.1,
        color: 0x888888,
        trailPoints: [],
        labelRef: moonLabelRef
      }
    ];

    satellites.forEach(sat => {
      scene.add(sat.mesh);

      // Setup Trail
      const maxTrailPoints = 60;
      const points = [];
      for (let i = 0; i < maxTrailPoints; i++) {
        points.push(new THREE.Vector3(0, 0, 0));
      }
      const trailGeom = new THREE.BufferGeometry().setFromPoints(points);
      const trailMat = new THREE.LineBasicMaterial({
        color: sat.color,
        transparent: true,
        opacity: 0.45
      });
      sat.trailLine = new THREE.Line(trailGeom, trailMat);
      scene.add(sat.trailLine);
    });

    // Custom Drag-to-Rotate Camera variables
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let theta = 0;
    let phi = Math.PI / 3;
    const distance = 13;

    const onMouseDown = () => { isDragging = true; };
    const onMouseMove = (e) => {
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      if (isDragging) {
        theta -= deltaX * 0.007;
        phi -= deltaY * 0.007;
        phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi));
      }
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isDragging = false; };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Animation Frame Id
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Camera position from spherical coords
      camera.position.x = distance * Math.sin(phi) * Math.sin(theta);
      camera.position.y = distance * Math.cos(phi);
      camera.position.z = distance * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(0, 0, 0);

      const gravityMult = Math.sqrt(gravityRef.current);
      const speedMult = speedRef.current;

      satellites.forEach(sat => {
        sat.angle += sat.baseSpeed * speedMult * gravityMult;

        // Position mapping with tilt
        const x = sat.radius * Math.cos(sat.angle);
        const z = sat.radius * Math.sin(sat.angle);
        const y = x * Math.sin(sat.tiltX) + z * Math.sin(sat.tiltZ);

        sat.mesh.position.set(x * Math.cos(sat.tiltX), y, z * Math.cos(sat.tiltZ));

        // Trail Update
        sat.trailPoints.push(sat.mesh.position.clone());
        if (sat.trailPoints.length > 60) {
          sat.trailPoints.shift();
        }
        
        // Fill trailing points to match length buffer
        const finalPoints = [...sat.trailPoints];
        while (finalPoints.length < 60) {
          finalPoints.push(sat.mesh.position.clone());
        }

        sat.trailLine.geometry.setFromPoints(finalPoints);
        sat.trailLine.geometry.attributes.position.needsUpdate = true;

        // 3D coordinates projection to 2D
        const projectedV = sat.mesh.position.clone();
        projectedV.project(camera);

        const x2d = (projectedV.x * 0.5 + 0.5) * width;
        const y2d = (-(projectedV.y * 0.5) + 0.5) * height;

        if (sat.labelRef.current) {
          if (projectedV.z > 1.0) {
            sat.labelRef.current.style.display = 'none';
          } else {
            sat.labelRef.current.style.display = 'block';
            sat.labelRef.current.style.transform = `translate(${x2d}px, ${y2d}px)`;
          }
        }
      });

      // Earth rotational velocity
      earth.rotation.y += 0.003;
      atmosphere.rotation.y -= 0.001;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanups
    return () => {
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      
      // Dispose geometries & materials
      earthGeometry.dispose();
      earthMaterial.dispose();
      atmosGeometry.dispose();
      atmosMaterial.dispose();
      satellites.forEach(sat => {
        sat.mesh.geometry.dispose();
        sat.mesh.material.dispose();
        sat.trailLine.geometry.dispose();
        sat.trailLine.material.dispose();
      });
    };
  }, []);

  const triggerAIExplain = async () => {
    setAiLoading(true);
    setAiError("");
    setAiText("");
    try {
      const prompt = "Explain how orbital mechanics and gravity work for a student, referencing what they see in this simulation (Earth at center, satellites orbiting). Be concise, engaging, 3 paragraphs.";
      const resText = await callClaude(prompt);
      setAiText(resText);
      trackAICall();
    } catch (e) {
      setAiError("API error occurred while fetching explanation. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Simulation Screen */}
      <div className="lg:col-span-2 flex flex-col">
        <div className="glass-card p-4 rounded-2xl relative flex flex-col justify-center items-center border border-[#00D4FF]/30">
          <span className="absolute top-4 left-4 text-xs font-bold text-[#00D4FF] tracking-widest uppercase bg-[#00D4FF]/10 px-3 py-1 rounded">
            Interactive Orbit Canvas (Drag to Rotate)
          </span>

          {/* Three.js Canvas Container */}
          <div className="relative w-[600px] h-[400px] bg-slate-950/20 max-w-full overflow-hidden mt-6 rounded-lg">
            <canvas ref={canvasRef} width="600" height="400" className="block max-w-full h-auto cursor-grab active:cursor-grabbing"></canvas>

            {/* Labels overlay */}
            <div ref={issLabelRef} className="absolute top-0 left-0 hidden pointer-events-none -mt-4 -ml-4 z-20">
              <span className="satellite-label px-2 py-0.5 rounded bg-[#ff00b7]/25 text-[#ff00b7] border border-[#ff00b7]/40">ISS</span>
            </div>
            <div ref={hubbleLabelRef} className="absolute top-0 left-0 hidden pointer-events-none -mt-4 -ml-4 z-20">
              <span className="satellite-label px-2 py-0.5 rounded bg-[#00f0ff]/25 text-[#00f0ff] border border-[#00f0ff]/40">Hubble</span>
            </div>
            <div ref={moonLabelRef} className="absolute top-0 left-0 hidden pointer-events-none -mt-4 -ml-4 z-20">
              <span className="satellite-label px-2 py-0.5 rounded bg-gray-500/25 text-white border border-gray-400/40">Moon</span>
            </div>
          </div>
        </div>

        {/* AI Explain Card */}
        <div className="glass-card p-6 mt-6 rounded-2xl border border-[#00D4FF]/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-[#00D4FF] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-glow-blue" />
              AI Orbital Explanation
            </h3>
            <button
              onClick={triggerAIExplain}
              disabled={aiLoading}
              className="btn-neon text-white text-sm font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-50"
            >
              {aiLoading ? (
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : (
                <>
                  <Brain size={16} /> Explain with AI
                </>
              )}
            </button>
          </div>

          {aiLoading && (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 border-4 border-t-[#00D4FF] border-[#00D4FF]/10 rounded-full animate-spin"></div>
              <p className="text-sm text-gray-400 mt-3 animate-pulse">Consulting AI Knowledge Base...</p>
            </div>
          )}

          {aiError && (
            <div className="p-4 border border-red-500/20 bg-red-500/5 text-red-400 rounded-lg text-sm mb-4">
              {aiError}
            </div>
          )}

          {!aiLoading && !aiText && !aiError && (
            <p className="text-gray-400 text-sm italic">Click "Explain with AI" to generate a detailed summary of orbital mechanics and gravity relative to this dynamic system.</p>
          )}

          {!aiLoading && aiText && (
            <div className="text-gray-200 text-sm leading-relaxed space-y-4">
              {aiText.split('\n\n').map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}></p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control Panel Panel */}
      <div className="glass-card p-6 rounded-2xl border border-[#7B2FFF]/20 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold mb-4 text-[#7B2FFF] text-glow-purple flex items-center gap-2">
            <Activity className="w-5 h-5" /> Orbit Controller
          </h3>
          <p className="text-sm text-gray-400 mb-6">Modify the physical constants of the simulation in real time to witness orbital decay and speed transformations.</p>

          {/* Slider 1: Gravity Strength */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Gravity Strength (Earth Mass)</label>
              <span className="text-sm font-bold text-[#00D4FF]">{gravity.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.05"
              value={gravity}
              onChange={(e) => setGravity(parseFloat(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#00D4FF]/20 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
            <div className="flex justify-between text-2xs text-gray-500 mt-1">
              <span>0.10x (Weak)</span>
              <span>2.00x (Dense Core)</span>
            </div>
          </div>

          {/* Slider 2: Speed Multiplier */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Orbital Speed Multiplier</label>
              <span className="text-sm font-bold text-[#7B2FFF]">{speed.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#7B2FFF]/20 rounded-lg appearance-none cursor-pointer accent-[#7B2FFF]"
            />
            <div className="flex justify-between text-2xs text-gray-500 mt-1">
              <span>0.50x (Slow)</span>
              <span>3.00x (Hyper)</span>
            </div>
          </div>
        </div>

        {/* Informative Stats */}
        <div className="p-4 rounded-xl border border-white/5 bg-white/5 text-xs text-gray-400 space-y-2 mt-6">
          <div className="flex justify-between">
            <span>Formula Applied:</span>
            <span className="font-semibold text-white">v = sqrt(G * M / r)</span>
          </div>
          <div className="flex justify-between">
            <span>Kepler constant:</span>
            <span className="font-semibold text-[#00D4FF]">T² ∝ r³</span>
          </div>
          <div className="flex justify-between">
            <span>Atmosphere boundary:</span>
            <span className="font-semibold text-[#7B2FFF]">2.05 Earth Radii</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* MODULE 2: Physics Quiz */
function QuizModule({ state, setState, trackAICall }) {
  const { currentIndex, answers, score, attempts, startTime } = state.quiz;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [hintText, setHintText] = useState("");
  const [hintLoading, setHintLoading] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Initialize start time of quiz
  useEffect(() => {
    if (startTime === null) {
      setState(prev => ({
        ...prev,
        quiz: {
          ...prev.quiz,
          startTime: Date.now()
        }
      }));
    }
  }, [startTime, setState]);

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedIdx(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQuestion.correctAnswer;
    const newScore = isCorrect ? score + 1 : score;

    setState(prev => {
      const updatedAnswers = [...prev.quiz.answers, idx];
      const updatedRadarScores = { ...prev.progress.radarScores };
      
      // Update Radar metrics if answered correctly
      if (isCorrect) {
        const cat = currentQuestion.category;
        updatedRadarScores[cat] = Math.min(100, updatedRadarScores[cat] + 15);
      }

      return {
        ...prev,
        quiz: {
          ...prev.quiz,
          answers: updatedAnswers,
          score: newScore
        },
        progress: {
          ...prev.progress,
          radarScores: updatedRadarScores
        }
      };
    });
  };

  const handleNext = () => {
    setSelectedIdx(null);
    setIsAnswered(false);
    setHintText("");
    setHintOpen(false);

    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setState(prev => ({
        ...prev,
        quiz: {
          ...prev.quiz,
          currentIndex: prev.quiz.currentIndex + 1
        }
      }));
    } else {
      // Quiz Finished
      const elapsed = (Date.now() - startTime) / 1000;
      const finalScore = score;
      
      setState(prev => {
        const newHistory = [...prev.progress.quizHistory, { attempt: attempts + 1, score: finalScore }];
        const newAchievements = new Set(prev.achievements);
        
        // Unlock First Quiz Badge
        newAchievements.add('first_quiz');
        
        // Unlock Perfect Score Badge
        if (finalScore === 15) {
          newAchievements.add('perfect_score');
        }

        // Unlock Speed Runner Badge (< 60 seconds)
        if (elapsed < 60) {
          newAchievements.add('speed_runner');
        }

        // Unlock Einstein Badge (Perfect score + all 3 sims visited)
        if (finalScore === 15 && prev.progress.visitedSims.length === 3) {
          newAchievements.add('einstein');
        }

        return {
          ...prev,
          quiz: {
            ...prev.quiz,
            attempts: attempts + 1
          },
          progress: {
            ...prev.progress,
            quizHistory: newHistory
          },
          achievements: newAchievements
        };
      });
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setState(prev => ({
      ...prev,
      quiz: {
        ...prev.quiz,
        currentIndex: 0,
        answers: [],
        score: 0,
        startTime: Date.now()
      }
    }));
    setSelectedIdx(null);
    setIsAnswered(false);
    setHintText("");
    setHintOpen(false);
    setQuizFinished(false);
  };

  const requestHint = async () => {
    if (hintText) {
      setHintOpen(!hintOpen);
      return;
    }
    setHintLoading(true);
    setHintOpen(true);
    try {
      const prompt = `Give a helpful hint (not the answer) for this physics question: "${currentQuestion.question}". One sentence only.`;
      const hint = await callClaude(prompt);
      setHintText(hint);
      trackAICall();
    } catch (e) {
      setHintText("Unable to generate AI Hint. Read explanation after selection!");
    } finally {
      setHintLoading(false);
    }
  };

  if (quizFinished) {
    const dashoffset = 440 - (440 * score) / 15;
    let message = "";
    if (score >= 12) message = "🚀 Physics Master!";
    else if (score >= 8) message = "⚡ Good Work!";
    else message = "📚 Keep Studying!";

    return (
      <div className="max-w-2xl mx-auto glass-card p-8 rounded-2xl border border-[#00D4FF]/30 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-extrabold text-[#00D4FF] mb-6 text-glow-blue uppercase tracking-widest">Quiz Results</h2>
        
        {/* Animated Score Ring SVG */}
        <div className="relative w-48 h-48 flex items-center justify-center mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="70" className="stroke-current text-slate-800" strokeWidth="12" fill="transparent" />
            <circle
              cx="96"
              cy="96"
              r="70"
              className="stroke-current text-[#00D4FF] transition-all duration-1000 ease-out"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray="440"
              strokeDashoffset={dashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-white font-mono">{score} / 15</span>
            <span className="text-2xs uppercase tracking-widest text-[#7B2FFF] mt-1">Correct Answers</span>
          </div>
        </div>

        <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] mb-2">{message}</p>
        <p className="text-gray-400 text-sm max-w-sm mb-8">You have completed this attempt. Check your progress and badge unlocks on the dashboard panel.</p>

        <button onClick={handleRestart} className="btn-neon text-white font-bold px-8 py-3.5 rounded-lg flex items-center gap-2">
          <RotateCcw size={18} /> Restart Quiz
        </button>
      </div>
    );
  }

  const completionPct = (currentIndex / 15) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Top progress panel */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Question {currentIndex + 1} of 15</span>
        <span className="text-xs font-bold text-[#00D4FF]">Score: {score} / 15</span>
      </div>
      
      {/* Progress Bar Container */}
      <div className="w-full h-2 bg-slate-900/50 rounded-full mb-8 border border-white/5 overflow-hidden">
        <div
          className="h-full progress-neon-fill rounded-full transition-all duration-300 ease-out"
          style={{ width: `${completionPct}%` }}
        ></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Question Panel */}
        <div className="lg:col-span-2 glass-card p-6 md:p-8 rounded-2xl border border-[#00D4FF]/20 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <span className="text-2xs font-extrabold bg-[#7B2FFF]/10 border border-[#7B2FFF]/30 text-[#7B2FFF] px-3 py-1 rounded-full uppercase tracking-wider">
                {currentQuestion.category}
              </span>
              <button
                onClick={requestHint}
                className="text-gray-400 hover:text-[#00D4FF] transition flex items-center gap-1.5 text-xs bg-[#050A1A] hover:bg-[#00D4FF]/10 px-3 py-1.5 rounded-lg border border-[#00D4FF]/20"
              >
                <Lightbulb className="w-4 h-4 text-[#00D4FF]" />
                <span>AI Hint</span>
              </button>
            </div>

            <h2 className="text-xl font-bold leading-snug mb-8 text-white">{currentQuestion.question}</h2>

            {/* Answer Options Grid */}
            <div className="grid grid-cols-1 gap-4 mb-6">
              {currentQuestion.options.map((opt, idx) => {
                let borderStyle = "border-white/10 hover:border-[#00D4FF]/40 bg-white/5";
                let iconEl = null;

                if (isAnswered) {
                  if (idx === currentQuestion.correctAnswer) {
                    borderStyle = "border-emerald-500 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
                    iconEl = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
                  } else if (selectedIdx === idx) {
                    borderStyle = "border-rose-500 bg-rose-500/10 shadow-[0_0_15px_rgba(244,63,94,0.2)]";
                    iconEl = <XCircle className="w-5 h-5 text-rose-400" />;
                  } else {
                    borderStyle = "border-white/5 opacity-55";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`text-left p-4 rounded-xl border flex items-center justify-between transition duration-200 ${borderStyle}`}
                  >
                    <span className="font-semibold text-sm">{opt}</span>
                    {iconEl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          {isAnswered && (
            <div className="mt-4 flex justify-end">
              <button onClick={handleNext} className="btn-neon text-white font-bold px-6 py-3 rounded-lg flex items-center gap-2">
                <span>{currentIndex === 14 ? "Finish Quiz" : "Next Question"}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* AI Side Drawer / Explanation */}
        <div className="flex flex-col gap-6">
          {/* Hint Overlay */}
          {hintOpen && (
            <div className="glass-card p-5 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 relative animate-fade-in">
              <h4 className="text-xs font-extrabold text-yellow-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Lightbulb size={14} /> AI Micro-Hint
              </h4>
              {hintLoading ? (
                <div className="flex gap-1 py-2">
                  <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : (
                <p className="text-gray-300 text-xs leading-relaxed italic">"{hintText}"</p>
              )}
            </div>
          )}

          {/* Explanation panel */}
          <div className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${isAnswered ? 'border-[#00D4FF]/30 opacity-100' : 'border-white/5 opacity-40'}`}>
            <h3 className="text-sm font-bold text-[#00D4FF] uppercase tracking-widest mb-3 flex items-center gap-2">
              <ShieldCheck size={16} /> Scientific Explanation
            </h3>
            {isAnswered ? (
              <p className="text-xs text-gray-300 leading-relaxed">{currentQuestion.explanation}</p>
            ) : (
              <p className="text-xs text-gray-500 italic">Select an option to unlock detailed scientific explanations relative to this physics concept.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* MODULE 3: Physics Simulation Lab */
function SimLabModule({ trackVisitedSim, trackAICall }) {
  const [subTab, setSubTab] = useState(0);

  useEffect(() => {
    const simName = subTab === 0 ? "Pendulum" : subTab === 1 ? "Wave Interference" : "Projectile Motion";
    trackVisitedSim(simName);
  }, [subTab, trackVisitedSim]);

  return (
    <div>
      {/* Sub Tabs Selection */}
      <div className="flex border-b border-white/10 mb-6">
        <button
          onClick={() => setSubTab(0)}
          className={`pb-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition-all ${
            subTab === 0 ? 'border-[#00D4FF] text-[#00D4FF] text-glow-blue' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Pendulum Sim
        </button>
        <button
          onClick={() => setSubTab(1)}
          className={`pb-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition-all ${
            subTab === 1 ? 'border-[#7B2FFF] text-[#7B2FFF] text-glow-purple' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Wave Interference
        </button>
        <button
          onClick={() => setSubTab(2)}
          className={`pb-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition-all ${
            subTab === 2 ? 'border-[#00D4FF] text-[#00D4FF] text-glow-blue' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Projectile Motion
        </button>
      </div>

      {subTab === 0 && <PendulumSim trackAICall={trackAICall} />}
      {subTab === 1 && <WaveInterferenceSim trackAICall={trackAICall} />}
      {subTab === 2 && <ProjectileSim trackAICall={trackAICall} />}
    </div>
  );
}

/* SUB TAB A: Pendulum Sim */
function PendulumSim({ trackAICall }) {
  const canvasRef = useRef(null);
  const [length, setLength] = useState(1.4);
  const [initialAngle, setInitialAngle] = useState(45);
  const [dampingEnabled, setDampingEnabled] = useState(true);
  const [isRunning, setIsRunning] = useState(true);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const lengthRef = useRef(length);
  const isRunningRef = useRef(isRunning);
  const dampingRef = useRef(dampingEnabled);
  const angleStateRef = useRef(initialAngle * Math.PI / 180);
  const omegaRef = useRef(0.0);

  useEffect(() => { lengthRef.current = length; }, [length]);
  useEffect(() => { isRunningRef.current = isRunning; }, [isRunning]);
  useEffect(() => { dampingRef.current = dampingEnabled; }, [dampingEnabled]);

  const handleReset = () => {
    angleStateRef.current = initialAngle * Math.PI / 180;
    omegaRef.current = 0.0;
  };

  useEffect(() => {
    handleReset();
  }, [initialAngle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let trail = [];

    const draw = () => {
      animId = requestAnimationFrame(draw);

      const L = lengthRef.current;
      const g = 9.81;
      const dt = 1 / 60;
      const damping = dampingRef.current ? 0.08 : 0.0;

      if (isRunningRef.current) {
        // Integrate using Euler-Cromer in multiple substeps for numerical stability
        const steps = 4;
        const sdt = dt / steps;
        for (let i = 0; i < steps; i++) {
          const alpha = -(g / L) * Math.sin(angleStateRef.current) - damping * omegaRef.current;
          omegaRef.current += alpha * sdt;
          angleStateRef.current += omegaRef.current * sdt;
        }
      }

      const theta = angleStateRef.current;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = 40;
      const pxPerMeter = 110;

      // Bob coordinates
      const bx = cx + L * pxPerMeter * Math.sin(theta);
      const by = cy + L * pxPerMeter * Math.cos(theta);

      // Trajectory Trail
      if (isRunningRef.current) {
        trail.push({ x: bx, y: by });
        if (trail.length > 50) trail.shift();
      }

      // Draw faint grid background
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 20; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 20; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw trail line
      if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.strokeStyle = 'rgba(123, 47, 255, 0.3)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // Draw string
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(bx, by);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.75)';
      ctx.lineWidth = 2.0;
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#00D4FF';
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Draw Bob node
      const radGrad = ctx.createRadialGradient(bx - 3, by - 3, 2, bx, by, 14);
      radGrad.addColorStop(0, '#00D4FF');
      radGrad.addColorStop(1, '#7B2FFF');
      ctx.beginPath();
      ctx.arc(bx, by, 14, 0, 2 * Math.PI);
      ctx.fillStyle = radGrad;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw Pivot
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  const triggerAIExplain = async () => {
    setAiLoading(true);
    setAiError("");
    setAiText("");
    try {
      const prompt = `Explain the physics of a pendulum, how length and gravity affect its period, and how damping works, in a concise, engaging way. Reference the simulation parameters (Length: ${length}m, Angle: ${initialAngle}°, Damping: ${dampingEnabled ? 'On' : 'Off'}).`;
      const resText = await callClaude(prompt);
      setAiText(resText);
      trackAICall();
    } catch (e) {
      setAiError("API error occurred while fetching explanation. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  // Theoretical period calculation
  const period = 2 * Math.PI * Math.sqrt(length / 9.81);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Simulation Screen */}
      <div className="lg:col-span-2 flex flex-col">
        <div className="glass-card p-4 rounded-2xl relative flex flex-col items-center justify-center border border-[#00D4FF]/30 bg-slate-950/20">
          <span className="absolute top-4 left-4 text-xs font-bold text-[#00D4FF] tracking-widest uppercase bg-[#00D4FF]/10 px-3 py-1 rounded">
            Pendulum Wave Canvas
          </span>

          <canvas ref={canvasRef} width="600" height="300" className="block max-w-full h-auto mt-6 rounded-lg bg-black/10"></canvas>
        </div>

        {/* AI Explain Panel */}
        <div className="glass-card p-6 mt-6 rounded-2xl border border-[#00D4FF]/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-md font-semibold text-[#00D4FF] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-glow-blue" />
              AI Pendulum Explanation
            </h3>
            <button
              onClick={triggerAIExplain}
              disabled={aiLoading}
              className="btn-neon text-white text-sm font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-50"
            >
              {aiLoading ? (
                <div className="flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : (
                <>
                  <Brain size={16} /> Explain Physics
                </>
              )}
            </button>
          </div>

          {aiLoading && (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-8 h-8 border-4 border-t-[#00D4FF] border-[#00D4FF]/10 rounded-full animate-spin"></div>
              <p className="text-sm text-gray-400 mt-2">Connecting with AI...</p>
            </div>
          )}

          {aiError && (
            <div className="p-4 border border-red-500/20 bg-red-500/5 text-red-400 rounded-lg text-sm mb-4">
              {aiError}
            </div>
          )}

          {!aiLoading && !aiText && !aiError && (
            <p className="text-gray-400 text-sm italic">Click "Explain Physics" to trigger an AI review of pendulum mechanics and period formulas.</p>
          )}

          {!aiLoading && aiText && (
            <div className="text-gray-200 text-sm leading-relaxed space-y-4">
              {aiText.split('\n\n').map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}></p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control Panel panel */}
      <div className="glass-card p-6 rounded-2xl border border-[#7B2FFF]/20 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold mb-4 text-[#7B2FFF] text-glow-purple flex items-center gap-2">
            <Compass className="w-5 h-5" /> Lab Constants
          </h3>
          <p className="text-sm text-gray-400 mb-6">Modify pendulum string parameters to calculate velocity shifts and oscillation periods.</p>

          {/* Slider 1: String Length */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">String Length (L)</label>
              <span className="text-sm font-bold text-[#00D4FF]">{length.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.05"
              value={length}
              onChange={(e) => setLength(parseFloat(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#00D4FF]/20 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
          </div>

          {/* Slider 2: Initial Angle */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Initial Angle (θ)</label>
              <span className="text-sm font-bold text-[#7B2FFF]">{initialAngle}°</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="1"
              value={initialAngle}
              onChange={(e) => setInitialAngle(parseInt(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#7B2FFF]/20 rounded-lg appearance-none cursor-pointer accent-[#7B2FFF]"
            />
          </div>

          {/* Damping Toggle */}
          <div className="flex items-center justify-between mb-8 p-3 rounded-lg border border-white/5 bg-[#050A1A]/40">
            <div>
              <span className="text-sm font-semibold text-gray-300 block">Damping / Resistance</span>
              <span className="text-2xs text-gray-500">Simulates atmospheric drag</span>
            </div>
            <button
              onClick={() => setDampingEnabled(!dampingEnabled)}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${
                dampingEnabled ? 'bg-[#00D4FF]' : 'bg-slate-800'
              }`}
            >
              <div className={`bg-[#050A1A] w-4 h-4 rounded-full shadow-md transform transition-all duration-300 ${
                dampingEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}></div>
            </button>
          </div>
        </div>

        {/* Buttons and Stats Overlay */}
        <div>
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex-1 btn-neon text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5"
            >
              {isRunning ? <RotateCcw size={16} /> : <Play size={16} />}
              <span>{isRunning ? "Pause" : "Play"}</span>
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2.5 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-lg text-sm"
            >
              Reset
            </button>
          </div>

          <div className="p-4 rounded-xl border border-white/5 bg-[#050A1A]/70 text-xs text-gray-400 space-y-2">
            <div className="flex justify-between">
              <span>Formula:</span>
              <span className="font-semibold text-white">T = 2π * sqrt(L/g)</span>
            </div>
            <div className="flex justify-between">
              <span>Period (T):</span>
              <span className="font-semibold text-[#00D4FF]">{period.toFixed(3)} s</span>
            </div>
            <div className="flex justify-between">
              <span>Frequency (f):</span>
              <span className="font-semibold text-[#7B2FFF]">{(1 / period).toFixed(3)} Hz</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SUB TAB B: Wave Interference Sim */
function WaveInterferenceSim({ trackAICall }) {
  const canvasRef = useRef(null);
  const [frequency, setFrequency] = useState(2.8);
  const [amplitude, setAmplitude] = useState(12);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const freqRef = useRef(frequency);
  const ampRef = useRef(amplitude);

  useEffect(() => { freqRef.current = frequency; }, [frequency]);
  useEffect(() => { ampRef.current = amplitude; }, [amplitude]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;

    const draw = () => {
      animId = requestAnimationFrame(draw);

      const f = freqRef.current;
      const A = ampRef.current;
      const t = Date.now() * 0.004;

      const w = 150;
      const h = 100;
      const imgData = ctx.createImageData(w, h);
      const data = imgData.data;

      // Sources
      const s1 = { x: 45, y: 50 };
      const s2 = { x: 105, y: 50 };

      const wavelength = 14;
      const k = (2 * Math.PI) / wavelength;
      const omega = 2 * Math.PI * f * 0.05;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx1 = x - s1.x;
          const dy1 = y - s1.y;
          const d1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);

          const dx2 = x - s2.x;
          const dy2 = y - s2.y;
          const d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          const y1 = A * Math.sin(k * d1 - omega * t);
          const y2 = A * Math.sin(k * d2 - omega * t);
          const y_net = y1 + y2;

          const idx = (y * w + x) * 4;
          // Scale intensity to [-1, 1]
          const intensity = Math.min(1, Math.max(-1, y_net / (2 * A)));

          if (intensity >= 0) {
            // Cyan Peak (0, 212, 255)
            data[idx] = 0;
            data[idx + 1] = Math.floor(212 * intensity);
            data[idx + 2] = Math.floor(255 * intensity);
            data[idx + 3] = 255;
          } else {
            // Purple Trough (123, 47, 255)
            const absInt = Math.abs(intensity);
            data[idx] = Math.floor(123 * absInt);
            data[idx + 1] = Math.floor(47 * absInt);
            data[idx + 2] = Math.floor(255 * absInt);
            data[idx + 3] = 255;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      // Draw overlay sources indicators
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s1.x, s1.y, 2, 0, 2 * Math.PI);
      ctx.arc(s2.x, s2.y, 2, 0, 2 * Math.PI);
      ctx.fill();
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  const triggerAIExplain = async () => {
    setAiLoading(true);
    setAiError("");
    setAiText("");
    try {
      const prompt = `Explain the wave interference, constructive and destructive superposition, and phase differences in a student-friendly way. Reference the simulation variables: Frequency: ${frequency}Hz, Amplitude: ${amplitude}px. Color key: Cyan represents wave peaks, Purple represents wave troughs.`;
      const resText = await callClaude(prompt);
      setAiText(resText);
      trackAICall();
    } catch (e) {
      setAiError("API error occurred while fetching explanation. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Simulation Screen */}
      <div className="lg:col-span-2 flex flex-col">
        <div className="glass-card p-4 rounded-2xl relative flex flex-col items-center justify-center border border-[#00D4FF]/30 bg-slate-950/20">
          <span className="absolute top-4 left-4 text-xs font-bold text-[#00D4FF] tracking-widest uppercase bg-[#00D4FF]/10 px-3 py-1 rounded">
            Double Source Interference Pattern
          </span>

          <div className="w-[600px] h-[400px] mt-6 relative max-w-full">
            {/* Low-res canvas scaled up with CSS image-rendering to preserve speed & sharp pixels */}
            <canvas ref={canvasRef} width="150" height="100" className="w-full h-full block rounded-lg select-none" style={{ imageRendering: 'pixelated' }}></canvas>
          </div>
        </div>

        {/* AI Explain Panel */}
        <div className="glass-card p-6 mt-6 rounded-2xl border border-[#00D4FF]/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-md font-semibold text-[#00D4FF] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-glow-blue" />
              AI Wave Superposition Analysis
            </h3>
            <button
              onClick={triggerAIExplain}
              disabled={aiLoading}
              className="btn-neon text-white text-sm font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-50"
            >
              {aiLoading ? (
                <div className="flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : (
                <>
                  <Brain size={16} /> Analyze Interference
                </>
              )}
            </button>
          </div>

          {aiLoading && (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-8 h-8 border-4 border-t-[#00D4FF] border-[#00D4FF]/10 rounded-full animate-spin"></div>
              <p className="text-sm text-gray-400 mt-2">Gathering Wave Physics...</p>
            </div>
          )}

          {aiError && (
            <div className="p-4 border border-red-500/20 bg-red-500/5 text-red-400 rounded-lg text-sm mb-4">
              {aiError}
            </div>
          )}

          {!aiLoading && !aiText && !aiError && (
            <p className="text-gray-400 text-sm italic">Click "Analyze Interference" to receive an AI tutorial explaining constructive (cyan) and destructive (dark border lines) interference peaks.</p>
          )}

          {!aiLoading && aiText && (
            <div className="text-gray-200 text-sm leading-relaxed space-y-4">
              {aiText.split('\n\n').map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}></p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control Panel panel */}
      <div className="glass-card p-6 rounded-2xl border border-[#7B2FFF]/20 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold mb-4 text-[#7B2FFF] text-glow-purple flex items-center gap-2">
            <Activity className="w-5 h-5" /> Wave Mechanics
          </h3>
          <p className="text-sm text-gray-400 mb-6">Modify frequency and amplitude parameters to alter interference density structures.</p>

          {/* Slider 1: Frequency */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Frequency (f)</label>
              <span className="text-sm font-bold text-[#00D4FF]">{frequency.toFixed(1)} Hz</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.1"
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#00D4FF]/20 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
          </div>

          {/* Slider 2: Amplitude */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Peak Amplitude (A)</label>
              <span className="text-sm font-bold text-[#7B2FFF]">{amplitude} px</span>
            </div>
            <input
              type="range"
              min="5"
              max="20"
              step="1"
              value={amplitude}
              onChange={(e) => setAmplitude(parseInt(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#7B2FFF]/20 rounded-lg appearance-none cursor-pointer accent-[#7B2FFF]"
            />
          </div>
        </div>

        {/* Legend Panel */}
        <div className="p-4 rounded-xl border border-white/5 bg-[#050A1A]/70 text-xs space-y-4">
          <h4 className="font-semibold text-white">Wave Superposition Legend</h4>
          <div className="flex items-center gap-3">
            <div className="w-6 h-4 bg-[#00D4FF] rounded"></div>
            <span className="text-gray-400">Constructive Peak (Positive Intensity)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-4 bg-[#7B2FFF] rounded"></div>
            <span className="text-gray-400">Constructive Trough (Negative Intensity)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-4 bg-[#050a1a] border border-[#00D4FF]/20 rounded"></div>
            <span className="text-gray-400">Destructive Cancellation (Zero Displacement)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SUB TAB C: Projectile Sim */
function ProjectileSim({ trackAICall }) {
  const canvasRef = useRef(null);
  const [angle, setAngle] = useState(45);
  const [velocity, setVelocity] = useState(25);
  const [isLaunching, setIsLaunching] = useState(false);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const angleRef = useRef(angle);
  const velRef = useRef(velocity);
  const isLaunchingRef = useRef(isLaunching);
  const simTimeRef = useRef(0);

  useEffect(() => { angleRef.current = angle; }, [angle]);
  useEffect(() => { velRef.current = velocity; }, [velocity]);
  useEffect(() => { isLaunchingRef.current = isLaunching; }, [isLaunching]);

  const handleLaunch = () => {
    setIsLaunching(true);
    simTimeRef.current = 0;
  };

  const handleReset = () => {
    setIsLaunching(false);
    simTimeRef.current = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;

    // Fixed constants
    const g = 9.81;
    const scale = 6.5; // pixel per meter

    const draw = () => {
      animId = requestAnimationFrame(draw);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const x0 = 50;
      const y0 = canvas.height - 40; // ground baseline

      const theta = (angleRef.current * Math.PI) / 180;
      const v = velRef.current;

      const vx = v * Math.cos(theta);
      const vy = v * Math.sin(theta);

      const flightTime = (2 * vy) / g;
      const maxH = (vy * vy) / (2 * g);
      const range = (v * v * Math.sin(2 * theta)) / g;

      // Draw faint baseline grid
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 20; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 20; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw Ground
      ctx.fillStyle = '#0e172c';
      ctx.fillRect(0, y0, canvas.width, 40);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.lineTo(canvas.width, y0);
      ctx.stroke();

      // Theoretical path trajectory line (faint dotted)
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      for (let t = 0; t <= flightTime; t += 0.05) {
        const tx = x0 + vx * t * scale;
        const ty = y0 - (vy * t - 0.5 * g * t * t) * scale;
        ctx.lineTo(tx, ty);
      }
      ctx.strokeStyle = 'rgba(123, 47, 255, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]); // reset

      // Simulation trajectory tracking
      if (isLaunchingRef.current) {
        simTimeRef.current += 0.025; // advance time segment
        if (simTimeRef.current > flightTime) {
          simTimeRef.current = flightTime;
          isLaunchingRef.current = false;
          setIsLaunching(false);
        }
      }

      const activeTime = simTimeRef.current;
      
      // Draw actual travel line traversed so far
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      for (let t = 0; t <= activeTime; t += 0.02) {
        const tx = x0 + vx * t * scale;
        const ty = y0 - (vy * t - 0.5 * g * t * t) * scale;
        ctx.lineTo(tx, ty);
      }
      ctx.strokeStyle = '#00D4FF';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Draw projectile bob node
      const px = x0 + vx * activeTime * scale;
      const py = y0 - (vy * activeTime - 0.5 * g * activeTime * activeTime) * scale;

      ctx.beginPath();
      ctx.arc(px, py, 7, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#00D4FF';
      ctx.fill();
      ctx.shadowBlur = 0; // reset

      // Draw launcher cannon nozzle representation
      ctx.strokeStyle = '#7B2FFF';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + 15 * Math.cos(theta), y0 - 15 * Math.sin(theta));
      ctx.stroke();

      // Peak Indicator label if passed peak time
      const peakTime = vy / g;
      if (activeTime >= peakTime) {
        const pPeakX = x0 + vx * peakTime * scale;
        const pPeakY = y0 - maxH * scale;

        ctx.fillStyle = '#7B2FFF';
        ctx.beginPath();
        ctx.arc(pPeakX, pPeakY, 3, 0, 2 * Math.PI);
        ctx.fill();

        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#a78bfa';
        ctx.fillText(`H_max: ${maxH.toFixed(1)}m`, pPeakX - 25, pPeakY - 10);
      }

      // Range Indicator label if landed
      if (activeTime >= flightTime) {
        const pLandingX = x0 + range * scale;
        ctx.fillStyle = '#00D4FF';
        ctx.beginPath();
        ctx.arc(pLandingX, y0, 4, 0, 2 * Math.PI);
        ctx.fill();

        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#00D4FF';
        ctx.fillText(`Range: ${range.toFixed(1)}m`, pLandingX - 25, y0 + 18);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  const triggerAIExplain = async () => {
    setAiLoading(true);
    setAiError("");
    setAiText("");
    try {
      const prompt = `Explain the physics of projectile motion, focusing on the independence of horizontal and vertical motions, launch angle optimization, and gravity, in a student-friendly way. Reference the simulation variables: Angle: ${angle}°, Velocity: ${velocity}m/s, Gravity: 9.8m/s².`;
      const resText = await callClaude(prompt);
      setAiText(resText);
      trackAICall();
    } catch (e) {
      setAiError("API error occurred while fetching explanation. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  // Calculations for quick rendering inside panel
  const thetaRad = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(thetaRad);
  const vy = velocity * Math.sin(thetaRad);
  const range = (velocity * velocity * Math.sin(2 * thetaRad)) / 9.81;
  const maxH = (vy * vy) / (2 * 9.81);
  const flightTime = (2 * vy) / 9.81;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Simulation Screen */}
      <div className="lg:col-span-2 flex flex-col">
        <div className="glass-card p-4 rounded-2xl relative flex flex-col items-center justify-center border border-[#00D4FF]/30 bg-slate-950/20">
          <span className="absolute top-4 left-4 text-xs font-bold text-[#00D4FF] tracking-widest uppercase bg-[#00D4FF]/10 px-3 py-1 rounded">
            2D Projectile Physics Canvas
          </span>

          <canvas ref={canvasRef} width="600" height="300" className="block max-w-full h-auto mt-6 rounded-lg bg-black/10"></canvas>
        </div>

        {/* AI Explain Panel */}
        <div className="glass-card p-6 mt-6 rounded-2xl border border-[#00D4FF]/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-md font-semibold text-[#00D4FF] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-glow-blue" />
              AI Trajectory Mechanics Analysis
            </h3>
            <button
              onClick={triggerAIExplain}
              disabled={aiLoading}
              className="btn-neon text-white text-sm font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-50"
            >
              {aiLoading ? (
                <div className="flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.4s]"></span>
                </div>
              ) : (
                <>
                  <Brain size={16} /> Explain Kinematics
                </>
              )}
            </button>
          </div>

          {aiLoading && (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-8 h-8 border-4 border-t-[#00D4FF] border-[#00D4FF]/10 rounded-full animate-spin"></div>
              <p className="text-sm text-gray-400 mt-2">Computing Trajectory Metrics...</p>
            </div>
          )}

          {aiError && (
            <div className="p-4 border border-red-500/20 bg-red-500/5 text-red-400 rounded-lg text-sm mb-4">
              {aiError}
            </div>
          )}

          {!aiLoading && !aiText && !aiError && (
            <p className="text-gray-400 text-sm italic">Click "Explain Kinematics" to get an AI breakdown of independent horizontal/vertical vector mechanics.</p>
          )}

          {!aiLoading && aiText && (
            <div className="text-gray-200 text-sm leading-relaxed space-y-4">
              {aiText.split('\n\n').map((paragraph, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }}></p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control Panel panel */}
      <div className="glass-card p-6 rounded-2xl border border-[#7B2FFF]/20 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold mb-4 text-[#7B2FFF] text-glow-purple flex items-center gap-2">
            <Compass className="w-5 h-5" /> Launch parameters
          </h3>
          <p className="text-sm text-gray-400 mb-6">Modify launch angles and initial velocities to track displacements and peaks.</p>

          {/* Slider 1: Launch Angle */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Launch Angle (θ)</label>
              <span className="text-sm font-bold text-[#00D4FF]">{angle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="1"
              value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#00D4FF]/20 rounded-lg appearance-none cursor-pointer accent-[#00D4FF]"
            />
          </div>

          {/* Slider 2: Launch Velocity */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-300">Initial Velocity (v)</label>
              <span className="text-sm font-bold text-[#7B2FFF]">{velocity} m/s</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={velocity}
              onChange={(e) => setVelocity(parseInt(e.target.value))}
              className="w-full h-1 bg-[#050A1A] border border-[#7B2FFF]/20 rounded-lg appearance-none cursor-pointer accent-[#7B2FFF]"
            />
          </div>
        </div>

        {/* Buttons and Stats Overlay */}
        <div>
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleLaunch}
              disabled={isLaunching}
              className="flex-1 btn-neon text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 disabled:opacity-50 animate-pulse"
            >
              <Play size={16} /> Launch Ball
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2.5 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-lg text-sm"
            >
              Reset
            </button>
          </div>

          <div className="p-4 rounded-xl border border-white/5 bg-[#050A1A]/70 text-xs text-gray-400 space-y-2">
            <div className="flex justify-between">
              <span>Max Height (H):</span>
              <span className="font-semibold text-[#7B2FFF]">{maxH.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span>Impact Range (R):</span>
              <span className="font-semibold text-[#00D4FF]">{range.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span>Time of Flight (T):</span>
              <span className="font-semibold text-white">{flightTime.toFixed(2)} s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* MODULE 4: Progress Dashboard */
function DashboardModule({ state }) {
  const { quizHistory, visitedSims, aiCalls, radarScores } = state.progress;
  const quizScore = state.quiz.score;
  const bestScore = quizHistory.length > 0 ? Math.max(...quizHistory.map(h => h.score)) : quizScore;

  // Radar chart formatting
  const radarData = Object.keys(radarScores).map(key => ({
    subject: key,
    value: radarScores[key],
    fullMark: 100
  }));

  // Line chart formatting
  const lineData = quizHistory.map((item, idx) => ({
    name: `Attempt ${idx + 1}`,
    score: item.score
  }));

  const stats = [
    { label: "Best Score", val: `${bestScore} / 15`, icon: <Trophy className="w-5 h-5 text-[#00D4FF]" /> },
    { label: "AI Interactions", val: `${aiCalls}`, icon: <Brain className="w-5 h-5 text-[#7B2FFF]" /> },
    { label: "Labs Explored", val: `${visitedSims.length} / 3`, icon: <Compass className="w-5 h-5 text-[#00D4FF]" /> },
    { label: "Time in Workspace", val: formatTime(state.sessionSeconds), icon: <Clock className="w-5 h-5 text-[#7B2FFF]" /> }
  ];

  return (
    <div className="space-y-8">
      {/* 4 Cards Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-4 rounded-xl border border-white/5 flex items-center gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
              {stat.icon}
            </div>
            <div>
              <span className="text-2xs text-gray-400 block font-semibold uppercase tracking-wider">{stat.label}</span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">{stat.val}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recharts Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart */}
        <div className="glass-card p-6 rounded-2xl border border-[#00D4FF]/20 flex flex-col justify-between">
          <h3 className="text-md font-bold text-[#00D4FF] mb-6 uppercase tracking-wider text-glow-blue">Subject Mastery Radar</h3>
          
          <div className="w-full h-72 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" radius="70%" data={radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Mastery" dataKey="value" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <p className="text-2xs text-gray-500 mt-4 italic text-center">Scores start at base 40, incrementing by 15 for each correct quiz answer in the category.</p>
        </div>

        {/* Line Chart */}
        <div className="glass-card p-6 rounded-2xl border border-[#7B2FFF]/20 flex flex-col justify-between">
          <h3 className="text-md font-bold text-[#7B2FFF] mb-6 uppercase tracking-wider text-glow-purple">Quiz Progress Curve</h3>

          <div className="w-full h-72">
            {lineData.length === 0 ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-center">
                <BookOpen className="w-8 h-8 text-gray-600 mb-2 animate-pulse" />
                <p className="text-xs text-gray-500 italic">No quiz completions logged yet. Finish the quiz once to view analytics.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                  <YAxis domain={[0, 15]} stroke="#94a3b8" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#050A1A', borderColor: '#7B2FFF', borderRadius: '8px', color: '#fff' }} />
                  <Line type="monotone" dataKey="score" stroke="#7B2FFF" strokeWidth={3} activeDot={{ r: 6 }} dot={{ stroke: '#00D4FF', strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
          
          <p className="text-2xs text-gray-500 mt-4 italic text-center">Plots your quiz score outcomes sequentially over multiple attempts.</p>
        </div>
      </div>

      {/* Achievement badges */}
      <div className="glass-card p-6 rounded-2xl border border-white/10">
        <h3 className="text-md font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500 animate-bounce" /> Achievement Center
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS_LIST.map((ach) => {
            const isUnlocked = state.achievements.has(ach.id);
            
            return (
              <div
                key={ach.id}
                className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all duration-300 ${
                  isUnlocked
                    ? 'border-[#00D4FF]/40 bg-gradient-to-br from-[#00D4FF]/5 to-[#7B2FFF]/5 shadow-[0_0_15px_rgba(0,212,255,0.15)] opacity-100'
                    : 'border-white/5 bg-slate-950/20 opacity-35'
                }`}
              >
                <div className={`p-3 rounded-xl mb-3 border ${
                  isUnlocked
                    ? 'bg-[#00D4FF]/10 border-[#00D4FF]/40 text-[#00D4FF]'
                    : 'bg-[#050A1A] border-white/5 text-gray-600'
                }`}>
                  {ach.icon === 'Trophy' && <Trophy className="w-6 h-6" />}
                  {ach.icon === 'Zap' && <Zap className="w-6 h-6" />}
                  {ach.icon === 'Compass' && <Compass className="w-6 h-6" />}
                  {ach.icon === 'Brain' && <Brain className="w-6 h-6" />}
                  {ach.icon === 'Clock' && <Clock className="w-6 h-6" />}
                  {ach.icon === 'Activity' && <Activity className="w-6 h-6" />}
                </div>
                <span className={`text-xs font-bold ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>{ach.name}</span>
                <span className="text-3xs text-gray-400 mt-1 max-w-[150px] leading-tight">{ach.description}</span>
                {isUnlocked && (
                  <span className="text-2xs font-extrabold text-[#00D4FF] mt-2 uppercase tracking-widest animate-pulse">Unlocked</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
