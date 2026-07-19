/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Download, 
  Undo2, 
  Keyboard, 
  Info, 
  Plus, 
  TrendingUp, 
  FileSpreadsheet
} from "lucide-react";

// Image assets generated previously
import PINK_OWL_IMAGE from "./assets/images/pink_owl_1784490498967.jpg";
import CAR_IMAGE from "./assets/images/red_car_1784490511781.jpg";
import TRUCK_IMAGE from "./assets/images/blue_truck_1784490524647.jpg";
import SCOOTER_IMAGE from "./assets/images/yellow_scooter_1784490535549.jpg";

interface LogEntry {
  id: string;
  timestamp: string;
  column: number; // 0, 1, 2
  columnLabel: string;
  valueBefore: number;
  valueAfter: number;
}

// Extensive database of 52 entertaining, witty, and cute sayings from the Pink Owl
const OWL_SAYINGS = [
  "Huhu! Wer schläft, verpasst die besten Autos! 🦉💤",
  "Eulen-Fakt: Wir können unseren Kopf um 270 Grad drehen. Perfekt für den Rundumblick! 🦉🔄",
  "Hast du auch genug Kaffee dabei? Ich bin schließlich nachtaktiv! ☕🦉",
  "Guck mal, die Straße glänzt so schön im Sonnenlicht. Fast wie meine Federn! ✨🦉",
  "Zählen macht so viel Spaß, ich könnte glatt die ganze Nacht durchmachen! 🦉🌙",
  "Achtung, Gegenverkehr! Kleiner Scherz, alles unter Kontrolle hier. 😉🚗",
  "Ein Fahrzeug nach dem anderen, ordentlich wie die Perlen auf einer Kette! 📿",
  "Ob die Autofahrer wohl wissen, dass sie von einer plüschigen rosa Eule beobachtet werden? 🦉🕵️‍♀️",
  "Ich glaube, der da hinten hat vergessen zu blinken! Ich hab's genau gesehen! 🦉👀",
  "Meine Zählung ist präziser als jeder Blitzer auf der Autobahn! ⚡🦉",
  "Ob wir heute noch ein fliegendes Auto sehen? Das wäre doch mal was! 🚗🛸",
  "Halt die Ohren steif und die Augen offen! Wir sind ein unschlagbares Team! 🤜🤛🦉",
  "Schau mal, wie majestätisch ich hier auf meinem Ast... äh, auf deinem Bildschirm sitze! 👑🦉",
  "Zählen ist wie Meditation, nur viel spannender! Einatmen, ausatmen, tippen! 🧘‍♀️",
  "Piep, piep, liebe Leute! Keine Sorge, ich beiße nicht, ich zähle nur! 🦉💝",
  "Eine Zählung ohne Eule ist möglich, aber sinnlos! Hat schon Loriot gesagt. 🦉📜",
  "Ich habe heute mein rosa Glücks-Gefieder angezogen. Das bringt uns Glück! 🍀",
  "Manche zählen Schafe zum Einschlafen, wir zählen Autos zum Wachbleiben! 🐑🚗",
  "Flott, flotter, am flottesten! Da war wohl jemand in Eile. 🦉💨",
  "Wenn ein Auto hupt, antworte ich einfach mit HUHU! 🦉📢",
  "Du machst das fantastisch! Deine Reaktionszeit ist absolut weltklasse! 🏆",
  "Soll ich dir ein Liedchen krächzen? Keine Sorge, ich bleibe lieber beim Zählen! 🎵🦉",
  "Kein Stau in Sicht! Der Verkehrsfluss ist heute einfach ein Gedicht! 📖",
  "Ich liebe den Duft von frischem Asphalt und Kaffee am Morgen! ☕🛣️",
  "Manchmal frage ich mich, wohin die alle fahren. Bestimmt alle zu einer Eulen-Party! 🥳🦉",
  "Zwei Augen sehen viel, aber vier Augen sehen absolut ALLES! 🦉👓🦉",
  "Mein rosa Plüsch ist aerodynamisch geformt. Nur für den Fall, dass ich fliegen muss! ✈️",
  "Wusstest du, dass Eulen extrem leise fliegen können? Aber zählen tun wir lautstark! 🤫",
  "Ein feines Fahrzeug! Fast so schick wie meine plüschigen Flügel! 🦉🪶",
  "Ich schlage nicht mal mit den Wimpern, so konzentriert bin ich! 🦉⚡",
  "Gib mir ein U! Gib mir ein H! HUHU! 🎉",
  "Der Asphalt glüht, die Finger fliegen über die Tasten! Weiter so! ⌨️🔥",
  "Einfach herrlich, dieser Ausblick auf Spur 1, 2 und 3! 🛣️",
  "Hast du gewusst, dass rosa Eulen die fleißigsten Verkehrsbeobachter im Universum sind? 🌌",
  "Kein Pixel-Fehler, das ist echte Eulen-Präzision hier! 🦉🖥️",
  "Ich halte Wache, während du tippst. Ein perfektes Zusammenspiel von Mensch und Plüsch! 🤝",
  "Wer braucht schon Radarfallen, wenn man eine aufmerksame rosa Eule hat? 🦉📸",
  "Mein Kuschelfaktor steigt mit jedem gezählten Auto um mindestens 5 %! 📈🧸",
  "Das läuft ja wie am Schnürchen! Ein echtes Verkehrs-Spektakel! 🎪",
  "Mach mal kurz die Augen auf... Ach, du hast sie ja schon auf! Sehr gut! 😉",
  "Ob rot, blau oder silbern – für mich sind alle Autos ein optischer Leckerbissen! 🎨",
  "Ich schicke dir eine virtuelle Eulen-Umarmung für deine tolle Arbeit! 🤗🦉",
  "Mit jedem Klick helfen wir, die Mobilität von morgen zu verstehen! Echte Wissenschaft! 🧪",
  "Vorsicht, Schlagloch-Gefahr! Ach nee, war nur ein Schatten auf dem Bildschirm. 🕳️",
  "Huch, war das ein Blitz? Nein, nur das nächste Auto! ⚡🚗",
  "Meine Flügel jucken schon vor Begeisterung! Juhu! Zählen! 🦉🎈",
  "Lächeln nicht vergessen! Autofahren macht schließlich auch Spaß! 😄🚙",
  "Eulen-Weisheit: Wer langsam fährt, wird länger gezählt! 🦉🐌",
  "Ich bin so stolz auf unsere Statistik. Die exportierte CSV-Datei wird ein Bestseller! 📊",
  "Und wieder eins! Klack, klack, klack – der Sound des Erfolgs! 🦉🎶",
  "Gleich haben wir die nächste Hundertergrenze geknackt? Ich bin bereit! 💯",
  "Ein perfekter Tag für eine kleine Verkehrsbeobachtung. Gemütlich und elegant! 🍵"
];

// Browser-based audio feedback without needing external sound files
const playCountSound = (column: number, isEnabled: boolean) => {
  if (!isEnabled) return;
  if (typeof window === "undefined") return;
  
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    // Different frequencies for distinct auditory feedback
    const frequencies = [587.33, 392.00, 880.00]; // D5 (Auto), G4 (LKW), A5 (Zweirad)
    const waveTypes: OscillatorType[] = ["sine", "triangle", "sine"];
    
    osc.type = waveTypes[column] || "sine";
    osc.frequency.setValueAtTime(frequencies[column] || 600, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch (e) {
    console.warn("Sound playback was blocked or failed:", e);
  }
};

export default function App() {
  // 1. Core State
  const [counts, setCounts] = useState<[number, number, number]>([0, 0, 0]);
  
  const [history, setHistory] = useState<LogEntry[]>([]);
  
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("verkehrs_sound");
    return saved ? JSON.parse(saved) !== "false" : true;
  });

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);
  
  // Visual indicators for "+1" burst animations per column
  const [bursts, setBursts] = useState<{ id: number; column: number }[]>([]);
  const burstCounter = useRef(0);

  // Auto-save state changes
  useEffect(() => {
    localStorage.setItem("verkehrs_counts", JSON.stringify(counts));
  }, [counts]);

  useEffect(() => {
    localStorage.setItem("verkehrs_history", JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem("verkehrs_sound", String(soundEnabled));
  }, [soundEnabled]);

  // Columns definition
  const columns = [
    { 
      id: 0, 
      title: "Spur 1",
      label: "Alle Fahrzeuge", 
      key: "1", 
      image: CAR_IMAGE, 
      buttonBg: "bg-black hover:bg-neutral-800 active:bg-neutral-900 text-white",
      tint: "bg-blue-50/40 border-blue-100",
      accent: "text-blue-600"
    },
    { 
      id: 1, 
      title: "Spur 2",
      label: "Alle Fahrzeuge", 
      key: "2", 
      image: TRUCK_IMAGE, 
      buttonBg: "bg-black hover:bg-neutral-800 active:bg-neutral-900 text-white",
      tint: "bg-indigo-50/40 border-indigo-100",
      accent: "text-indigo-600"
    },
    { 
      id: 2, 
      title: "Spur 3",
      label: "Alle Fahrzeuge", 
      key: "3", 
      image: SCOOTER_IMAGE, 
      buttonBg: "bg-black hover:bg-neutral-800 active:bg-neutral-900 text-white",
      tint: "bg-teal-50/40 border-teal-100",
      accent: "text-teal-600"
    },
  ];

  const totalCount = counts[0] + counts[1] + counts[2];

  // 2. Increment action
  const incrementColumn = (colIndex: number) => {
    playCountSound(colIndex, soundEnabled);
    
    setCounts(prev => {
      const copy = [...prev] as [number, number, number];
      copy[colIndex] += 1;
      return copy;
    });

    // Add to history
    const now = new Date();
    const timeStr = now.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: timeStr,
      column: colIndex,
      columnLabel: columns[colIndex].label,
      valueBefore: counts[colIndex],
      valueAfter: counts[colIndex] + 1
    };
    
    setHistory(prev => [newEntry, ...prev].slice(0, 50)); // Limit history log to last 50 entries

    // Trigger visual +1 bubble
    burstCounter.current += 1;
    const bid = burstCounter.current;
    setBursts(prev => [...prev, { id: bid, column: colIndex }]);
    setTimeout(() => {
      setBursts(prev => prev.filter(b => b.id !== bid));
    }, 800);
  };

  // 2.5 Decrement action to fix errors
  const decrementColumn = (colIndex: number) => {
    if (counts[colIndex] <= 0) return;
    
    setCounts(prev => {
      const copy = [...prev] as [number, number, number];
      copy[colIndex] = Math.max(0, copy[colIndex] - 1);
      return copy;
    });

    // Add to history
    const now = new Date();
    const timeStr = now.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: timeStr,
      column: colIndex,
      columnLabel: `${columns[colIndex].title} / ${columns[colIndex].label} (Korrektur -1)`,
      valueBefore: counts[colIndex],
      valueAfter: counts[colIndex] - 1
    };
    
    setHistory(prev => [newEntry, ...prev].slice(0, 50));
    
    if (soundEnabled) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(180, ctx.currentTime);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      } catch (e) {}
    }
  };

  // 3. Undo action
  const undoLast = () => {
    if (history.length === 0) return;
    
    const last = history[0];
    setCounts(prev => {
      const copy = [...prev] as [number, number, number];
      copy[last.column] = Math.max(0, copy[last.column] - 1);
      return copy;
    });
    setHistory(prev => prev.slice(1));
    
    // Play light sound backward vibe
    if (soundEnabled) {
      playCountSound(1, true); // Play intermediate sound
    }
  };

  // 4. Reset action
  const resetAll = () => {
    setCounts([0, 0, 0]);
    setHistory([]);
    setShowResetConfirm(false);
    if (soundEnabled) {
      try {
        // High pitch clean chime to signal reset
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(1200, ctx.currentTime);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
        }
      } catch (e) {}
    }
  };

  // 5. Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showResetConfirm) return; // ignore when reset dialog is open
      
      if (e.key === "1") {
        incrementColumn(0);
      } else if (e.key === "2") {
        incrementColumn(1);
      } else if (e.key === "3") {
        incrementColumn(2);
      } else if (e.key.toLowerCase() === "z" || e.key === "Backspace") {
        undoLast();
      } else if (e.key.toLowerCase() === "r") {
        setShowResetConfirm(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [counts, history, soundEnabled, showResetConfirm]);

  // 6. CSV Export
  const exportCSV = () => {
    const timestamp = new Date().toISOString().replace(/T/, "_").replace(/\..+/, "");
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Zeitstempel;Fahrzeugtyp;Vorher;Nachher\n";
    
    // If we have history, export logs. Otherwise, export current summary.
    if (history.length > 0) {
      history.forEach(entry => {
        csvContent += `${entry.timestamp};${entry.columnLabel};${entry.valueBefore};${entry.valueAfter}\n`;
      });
    } else {
      csvContent += `Aktueller Stand;PKW / Auto;0;${counts[0]}\n`;
      csvContent += `Aktueller Stand;LKW / Bus;0;${counts[1]}\n`;
      csvContent += `Aktueller Stand;Zweirad / Rad;0;${counts[2]}\n`;
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Verkehrszaehlung_${timestamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 7. Dynamic speech bubble for the pink plush owl
  const getOwlBubbleMessage = () => {
    if (totalCount === 0) {
      return "Huhu! 🦉 Drücke die großen Tasten oder die Tasten 1, 2 und 3 auf deiner Tastatur. Ich passe genau auf!";
    }
    if (totalCount === 1) {
      return "Oh, das erste Fahrzeug! Das fängt ja super an! 🦉✨";
    }
    
    // Choose dynamically based on totalCount, so it cycles through the 52 funny sayings!
    const index = (totalCount - 2) % OWL_SAYINGS.length;
    return OWL_SAYINGS[index >= 0 ? index : 0];
  };

  // Calculate number of passive pink plush owls sitting in the image meadow
  // Starts with 3 owls, adds another owl for every 5 vehicles counted!
  const owlCount = Math.min(15, 3 + Math.floor(totalCount / 5));

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-gray-800 flex flex-col font-sans select-none overflow-x-hidden antialiased">
      {/* Upper Brand Header (Clean Minimalism) */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="bg-pink-400 p-2.5 rounded-xl shadow-sm text-white">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M12,2C11.5,2 11,2.19 10.59,2.59C9,4.19 8,6.47 8,9C8,10.09 8.19,11.13 8.53,12.11C6.7,13.23 5.5,15.22 5.5,17.5A4.5,4.5 0 0,0 10,22H14A4.5,4.5 0 0,0 18.5,17.5C18.5,15.22 17.3,13.23 15.47,12.11C15.81,11.13 16,10.09 16,9C16,6.47 15,4.19 13.41,2.59C13,2.19 12.5,2 12,2M12,4C12.8,4 13.5,5.64 13.5,7.5S12.8,11 12,11S10.5,9.36 10.5,7.5S11.2,4 12,4M10,14A1.5,1.5 0 0,1 11.5,15.5A1.5,1.5 0 0,1 10,17A1.5,1.5 0 0,1 8.5,15.5A1.5,1.5 0 0,1 10,14M14,14A1.5,1.5 0 0,1 15.5,15.5A1.5,1.5 0 0,1 14,17A1.5,1.5 0 0,1 12.5,15.5A1.5,1.5 0 0,1 14,14Z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-gray-800 tracking-tight">Verkehrs-Counter</h1>
            <p className="text-[10px] text-pink-500 font-medium italic -mt-0.5">mit Eulen-Aufsicht</p>
          </div>
        </div>
        
        {/* Quick Toolbar (Clean Minimalism Style) */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              soundEnabled ? "bg-pink-50 text-pink-500 hover:bg-pink-100" : "bg-gray-100 text-gray-400 hover:bg-gray-200"
            }`}
            title={soundEnabled ? "Sound stummschalten" : "Sound einschalten"}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          
          <button
            onClick={() => setShowShortcutsHelp(true)}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
            title="Tastatur-Kürzel anzeigen"
          >
            <Keyboard size={15} />
          </button>
          
          <button
            onClick={exportCSV}
            className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors cursor-pointer"
            title="Daten exportieren (CSV)"
          >
            <Download size={15} />
          </button>
        </div>
      </header>

      {/* Main Viewport Container: Optimised for 1/4 screen (compact layout) */}
      <main className="flex-1 max-w-md w-full mx-auto px-3 py-3 flex flex-col space-y-3 justify-start">
        
        {/* Dynamic Owl Panel (Rosa Plüsch-Eulen sitzen im Bild) - Clean Minimal Styling */}
        <section className="bg-white rounded-[24px] p-3 border border-gray-150 shadow-sm relative overflow-hidden">
          <div className="flex space-x-3 items-center relative z-10">
            {/* The primary Pink Owl generated image as interactive avatar (Doubled size: w-28 h-28) */}
            <div className="relative flex-shrink-0">
              <motion.div
                animate={{ 
                  y: [0, -3, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut"
                }}
                className="w-28 h-28 rounded-3xl border-2 border-pink-200 overflow-hidden shadow-sm bg-pink-50 flex items-center justify-center"
              >
                <img
                  src={PINK_OWL_IMAGE}
                  alt="Rosa Plüsch-Eule"
                  className="w-full h-full object-cover scale-110"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-1 -right-1 bg-pink-400 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-xs">
                🦉
              </div>
            </div>

            {/* Speech bubble: vertically centered next to the larger owl */}
            <div className="flex-1 min-w-0 bg-[#f8fafc] text-gray-700 text-xs rounded-xl p-3 border border-gray-100 shadow-xs relative my-auto min-h-[60px] flex items-center">
              {/* Speech bubble tail pointer, perfectly centered */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-3 h-3 bg-[#f8fafc] border-l border-b border-gray-100 rotate-45" />
              
              <p className="font-semibold text-gray-700 leading-relaxed italic text-[11px]">
                {getOwlBubbleMessage()}
              </p>
            </div>
          </div>

          {/* Audience Owls Sitting Meadows ("Rosa Plüsch-Eulen sitzen im Bild") */}
          <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex flex-col">
            <div className="flex justify-between items-center text-[9px] text-pink-400 font-bold tracking-wider mb-1 uppercase">
              <span>Zuschauer-Eulen am Straßenrand:</span>
              <span className="font-bold bg-pink-50 px-1.5 py-0.2 rounded border border-pink-100 text-pink-500">{owlCount} Eulen</span>
            </div>
            
            {/* Horizontal row of sitting plush owls */}
            <div className="bg-[#f8fafc] rounded-xl p-2 flex flex-wrap items-center gap-1.5 justify-center min-h-[40px] border border-gray-100">
              <AnimatePresence>
                {Array.from({ length: owlCount }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    whileHover={{ scale: 1.2, rotate: [0, -4, 4, 0] }}
                    className="w-6.5 h-6.5 rounded-full bg-pink-100 border border-pink-200/50 flex items-center justify-center shadow-xs overflow-hidden cursor-pointer"
                    title="Eine kuschelige rosa Plüsch-Eule schaut zu!"
                  >
                    <img
                      src={PINK_OWL_IMAGE}
                      alt="Rosa Eule Zuschauer"
                      className="w-full h-full object-cover scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 3-Column Counting Deck: Clean Apple Minimalism rounded-[24px] design with doubled height and spacious, elegant layout */}
        <section className="grid grid-cols-3 gap-3 py-1">
          {columns.map((col) => {
            const count = counts[col.id];
            
            return (
              <div key={col.id} className="flex flex-col space-y-1.5">
                <motion.div
                  whileTap={{ scale: 0.96 }}
                  onClick={() => incrementColumn(col.id)}
                  className="relative bg-white rounded-3xl shadow-sm border border-neutral-150 hover:border-neutral-300 cursor-pointer flex flex-col justify-between p-4 pb-5 min-h-[175px] transition-all text-center"
                  style={{ contentVisibility: "auto" }}
                >
                  {/* Column Keyboard Shortcut Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-neutral-100 text-neutral-500 text-[10px] font-mono px-1.5 rounded shadow-3xs">
                    {col.key}
                  </div>

                  {/* Header / Spur Title & Vehicle Icon */}
                  <div className="flex flex-col items-center mt-2">
                    <span className="text-[13px] font-extrabold tracking-tight text-neutral-800">
                      {col.title}
                    </span>
                    <div className="w-10 h-10 mt-1.5 rounded-full bg-neutral-50 overflow-hidden border border-neutral-100/60 flex items-center justify-center p-1.5 shadow-3xs">
                      <img 
                        src={col.image} 
                        alt={col.label}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* MASSIVE COUNTER - Highly legible, beautiful Apple typography */}
                  <div className="my-2.5 text-center flex flex-col items-center justify-center relative">
                    <motion.span
                      key={count}
                      initial={{ scale: 0.88, y: 1 }}
                      animate={{ scale: 1, y: 0 }}
                      className="text-5xl sm:text-6xl font-black text-neutral-900 font-mono tracking-tighter block"
                    >
                      {String(count).padStart(2, "0")}
                    </motion.span>
                    
                    {/* Floating +1 burst animation indicator */}
                    <AnimatePresence>
                      {bursts
                        .filter(b => b.column === col.id)
                        .map(b => (
                          <motion.span
                            key={b.id}
                            initial={{ opacity: 1, y: -2, scale: 0.8 }}
                            animate={{ opacity: 0, y: -45, scale: 1.3 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="absolute text-xl font-extrabold text-pink-500 font-mono pointer-events-none drop-shadow-sm"
                          >
                            +1
                          </motion.span>
                        ))}
                    </AnimatePresence>
                  </div>

                  <div className="text-[9px] font-bold text-neutral-400 tracking-widest uppercase">
                    Tippen
                  </div>
                </motion.div>

                {/* ERROR CORRECTION MINUS BUTTON (Fehler korrigieren) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    decrementColumn(col.id);
                  }}
                  disabled={count === 0}
                  className={`py-1.5 rounded-xl border flex items-center justify-center space-x-1 text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                    count > 0
                      ? "bg-neutral-50 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 text-neutral-600 border-neutral-200"
                      : "bg-neutral-50/20 text-neutral-300 border-neutral-100 cursor-not-allowed"
                  }`}
                  title={`${col.title} korrigieren (Fehler -1)`}
                >
                  <span className="text-[11px] font-black">−</span>
                  <span>Fehler</span>
                </button>
              </div>
            );
          })}
        </section>

        {/* Global Stats & Quick Utility Summary */}
        <section className="bg-white border border-gray-100 rounded-2xl p-2.5 flex justify-between items-center shadow-xs">
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider">Gesamtsumme:</span>
            <span className="text-xl font-black text-gray-800 font-mono">{totalCount} <span className="text-xs text-gray-400 font-medium">Fahrzeuge</span></span>
          </div>

          <div className="flex space-x-1">
            {/* Reset Button */}
            <button
              onClick={() => setShowResetConfirm(true)}
              className="px-2 py-1 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] transition-all flex items-center space-x-1 cursor-pointer"
              title="Alle Zähler auf Null stellen"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="text-center py-1.5 px-4 bg-white border-t border-gray-150 text-[9px] text-gray-400 flex flex-col space-y-0.5 shrink-0">
        <p>Entworfen für mobile Ansichten & 1/4 geteilte Browserfenster.</p>
        <p className="font-mono">Tastatur: [1] Spur 1 | [2] Spur 2 | [3] Spur 3 | [Backspace] Zurück | [R] Reset</p>
      </footer>

      {/* CONFIRM RESET MODAL DIALOG */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-5 max-w-xs w-full text-center shadow-xl border border-gray-100"
            >
              <div className="w-11 h-11 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-2.5">
                <RotateCcw size={20} />
              </div>
              <h3 className="text-sm font-bold text-gray-800 mb-1">Zähler zurücksetzen?</h3>
              <p className="text-[11px] text-gray-500 mb-4 leading-relaxed">
                Möchtest du wirklich alle Zählerstände und das Aktivitätsprotokoll löschen? Dies kann nicht rückgängig gemacht werden.
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold text-gray-700 transition-colors cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  onClick={resetAll}
                  className="flex-1 py-2 bg-red-600 hover:bg-red-500 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  Zurücksetzen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHORTCUTS HELP MODAL */}
      <AnimatePresence>
        {showShortcutsHelp && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-5 max-w-xs w-full shadow-xl border border-gray-100"
            >
              <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2">
                <div className="flex items-center space-x-1.5 text-pink-500">
                  <Keyboard size={16} />
                  <h3 className="text-xs font-bold text-gray-800">Tastatur-Kürzel</h3>
                </div>
                <button 
                  onClick={() => setShowShortcutsHelp(false)}
                  className="text-gray-400 hover:text-gray-600 text-xs font-bold cursor-pointer"
                >
                  Schließen
                </button>
              </div>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Spur 1 zählen</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] font-mono text-pink-500 font-bold shadow-2xs">1</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Spur 2 zählen</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] font-mono text-pink-500 font-bold shadow-2xs">2</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Spur 3 zählen</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] font-mono text-pink-500 font-bold shadow-2xs">3</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rückgängig (Undo)</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] font-mono text-pink-500 font-bold shadow-2xs">Z</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Zähler zurücksetzen</span>
                  <kbd className="px-1.5 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] font-mono text-pink-500 font-bold shadow-2xs">R</kbd>
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-gray-100 text-[10px] text-gray-400 leading-relaxed">
                💡 <span className="italic">Durch die Verwendung von Tastatur-Kürzeln kannst du den Verkehr beobachten, ohne ständig auf das Display schauen zu müssen!</span>
              </div>

              <button
                onClick={() => setShowShortcutsHelp(false)}
                className="w-full mt-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold text-gray-700 transition-colors cursor-pointer text-center"
              >
                Verstanden
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
