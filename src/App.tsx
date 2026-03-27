import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Activity,
  Brain,
  Baby,
  Bone,
  Wind,
  HeartPulse,
  Info,
  AlertCircle,
  Syringe,
  Settings,
  Monitor,
  Clock,
  Users,
  ShieldAlert,
  FileText,
  CheckCircle2,
  ThermometerSnowflake,
  Zap,
  ArrowRight,
  Menu,
  X,
  Home,
  Coffee,
  ChevronDown,
  Building,
  MapPin,
  Smartphone,
  Laptop,
  Soup,
  Stethoscope,
  Eye,
  Printer,
  ClipboardCheck,
  CheckSquare,
  FileSignature,
  Calendar,
  Briefcase,
  Image as ImageIcon,
} from "lucide-react";

// --- EXACT RECREATION OF TRUE NORTH LOGO ---
const TrueNorthLogo = ({
  className = "w-48 md:w-full max-w-[320px] h-auto drop-shadow-md",
}) => (
  <svg
    viewBox="0 0 800 240"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <text
      x="30"
      y="115"
      fontFamily="Arial, sans-serif"
      fontWeight="bold"
      fontSize="90"
      fill="white"
      letterSpacing="8"
    >
      TRUE N
    </text>
    <g transform="translate(485, 85)">
      <circle
        cx="0"
        cy="0"
        r="32"
        fill="none"
        stroke="white"
        strokeWidth="12"
      />
      <path
        d="M0,-65 L10,-15 L65,0 L10,15 L0,65 L-10,15 L-65,0 L-10,-15 Z"
        fill="#3B9C96"
      />
      <path d="M0,-65 L10,-15 L0,0 L-10,-15 Z" fill="#2A7B76" />
      <path d="M65,0 L10,15 L0,0 L10,-15 Z" fill="#2A7B76" />
      <circle cx="0" cy="0" r="6" fill="#1D3844" />
    </g>
    <text
      x="560"
      y="115"
      fontFamily="Arial, sans-serif"
      fontWeight="bold"
      fontSize="90"
      fill="white"
      letterSpacing="8"
    >
      RTH
    </text>
    <path
      d="M 450 35 Q 450 45 460 45 Q 450 45 450 55 Q 450 45 440 45 Q 450 45 450 35 Z"
      fill="#DFCF65"
    />
    <path
      d="M 525 15 Q 525 35 545 35 Q 525 35 525 55 Q 525 35 505 35 Q 525 35 525 15 Z"
      fill="#F29C52"
    />
    <path
      d="M 545 50 Q 545 60 555 60 Q 545 60 545 70 Q 545 60 535 60 Q 545 60 545 50 Z"
      fill="#C55073"
    />
    <text
      x="80"
      y="205"
      fontFamily="Arial, sans-serif"
      fontWeight="normal"
      fontSize="65"
      fill="white"
      letterSpacing="18"
    >
      ANESTHESIA
    </text>
  </svg>
);

// --- CUSTOM IMAGE FOR MAINE EYE ANATOMY ---
const EyeAnatomyDiagram = ({ className }) => (
  <div
    className={`w-full bg-slate-50 rounded-xl border border-slate-200 shadow-inner overflow-hidden flex flex-col items-center justify-center p-2 md:p-4 ${className}`}
  >
    <img
      src="/image_e6d6fc.png"
      alt="Maine Eye Anatomy Blocks Diagram"
      className="w-full max-w-2xl h-auto rounded-lg shadow-sm"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src =
          "https://placehold.co/800x450/e2e8f0/475569?text=Eye+Anatomy+Diagram%5Cn(Place+image_e6d6fc.png+in+public+folder)";
      }}
    />
  </div>
);

// --- PROTOCOL UI HELPER COMPONENTS ---
const Section = ({ title, icon, children, colorTheme = "blue" }) => {
  const themes = {
    blue: "text-blue-800 bg-blue-50 border-blue-200",
    emerald: "text-emerald-800 bg-emerald-50 border-emerald-200",
    rose: "text-rose-800 bg-rose-50 border-rose-200",
    amber: "text-amber-800 bg-amber-50 border-amber-200",
    purple: "text-purple-800 bg-purple-50 border-purple-200",
    indigo: "text-indigo-800 bg-indigo-50 border-indigo-200",
    teal: "text-teal-800 bg-teal-50 border-teal-200",
    cyan: "text-cyan-800 bg-cyan-50 border-cyan-200",
    slate: "text-slate-800 bg-slate-100 border-slate-300",
    pink: "text-pink-800 bg-pink-50 border-pink-200",
    fuchsia: "text-fuchsia-800 bg-fuchsia-50 border-fuchsia-200",
    orange: "text-orange-800 bg-orange-50 border-orange-200",
    sky: "text-sky-800 bg-sky-50 border-sky-200",
    red: "text-red-800 bg-red-50 border-red-200",
  };
  const headerClass = themes[colorTheme] || themes.blue;

  return (
    <div className="mb-6 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div
        className={`px-4 py-3 md:px-5 md:py-3 border-b flex items-center gap-3 font-bold ${headerClass}`}
      >
        <div className="shrink-0">{icon}</div>
        <h4 className="text-base md:text-lg">{title}</h4>
      </div>
      <div className="p-4 md:p-5 bg-white space-y-3 text-slate-700 text-sm">
        {children}
      </div>
    </div>
  );
};

const MedTable = ({ headers, rows }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm my-4 w-full">
    <table className="w-full text-left text-xs md:text-sm min-w-max md:min-w-full">
      <thead className="bg-slate-100 text-slate-800 font-semibold border-b border-slate-200">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="p-2 md:p-3 whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-slate-50 transition-colors">
            {row.map((cell, j) => (
              <td
                key={j}
                className="p-2 md:p-3 text-slate-700 align-top whitespace-normal"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const InfoGraphicStep = ({ number, title, text, color = "bg-blue-500" }) => (
  <div className="flex gap-4 items-start mb-4">
    <div
      className={`flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold shadow-sm ${color}`}
    >
      {number}
    </div>
    <div>
      <strong className="block text-slate-900 mb-1">{title}</strong>
      <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
    </div>
  </div>
);

const WarningBox = ({ text }) => (
  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex items-start gap-3 my-3">
    <ShieldAlert className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
    <p className="text-red-800 text-sm font-semibold leading-relaxed">{text}</p>
  </div>
);

const SummaryInfographic = ({ title = "Quick Review", steps }) => (
  <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-200">
    <h4 className="text-center font-bold text-slate-400 uppercase tracking-widest mb-6 text-sm flex items-center justify-center gap-2">
      <Activity className="w-4 h-4" /> {title} <Activity className="w-4 h-4" />
    </h4>
    <div className="flex flex-col md:flex-row items-stretch justify-center gap-4">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div className="flex-1 bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
            <div
              className={`p-3 rounded-full mb-3 ${
                step.color || "bg-blue-100 text-blue-600"
              }`}
            >
              {step.icon}
            </div>
            <strong className="text-slate-800 text-sm leading-tight">
              {step.text}
            </strong>
            {step.subtext && (
              <span className="text-xs text-slate-500 mt-1">
                {step.subtext}
              </span>
            )}
          </div>
          {idx < steps.length - 1 && (
            <div className="hidden md:flex items-center justify-center text-slate-300">
              <ArrowRight className="w-6 h-6" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);

// --- INTERACTIVE FORMS GALLERY COMPONENT ---
const FormImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const forms = [
    {
      title: "Surgical Safety Checklist",
      desc: "Anesthesia verifies: Pulse ox on, Known Allergies, Aspiration Risk, Difficult Airway, Airway Equip Available.",
      imgSrc: "/safety-checklist.png",
      icon: (
        <CheckSquare className="w-10 h-10 mb-2 opacity-50 text-blue-500 group-hover:opacity-100 group-hover:scale-110 transition-all" />
      ),
    },
    {
      title: "MEC Health Assessment",
      desc: "Anesthesia Review Required / Not Required checkbox at bottom right.",
      imgSrc: "/health-assessment.png",
      icon: (
        <Activity className="w-10 h-10 mb-2 opacity-50 text-teal-500 group-hover:opacity-100 group-hover:scale-110 transition-all" />
      ),
    },
    {
      title: "Anesthesia Consent Form",
      desc: "Options for MAC (GA backup) or General. Requires Anesthesia Provider signature.",
      imgSrc: "/anesthesia-consent.png",
      icon: (
        <FileSignature className="w-10 h-10 mb-2 opacity-50 text-purple-500 group-hover:opacity-100 group-hover:scale-110 transition-all" />
      ),
    },
    {
      title: "Billing Form",
      desc: "Includes CPT Codes, Diagnosis Codes, Surgeon, Anesthesia Type, ASA Status, Start/Stop Times.",
      imgSrc: "/billing-form.png",
      icon: (
        <ClipboardCheck className="w-10 h-10 mb-2 opacity-50 text-rose-500 group-hover:opacity-100 group-hover:scale-110 transition-all" />
      ),
    },
  ];

  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        {forms.map((form, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(form.imgSrc)}
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-slate-500 shadow-inner hover:border-blue-400 hover:bg-blue-50 hover:shadow-md transition-all group focus:outline-none"
          >
            {form.icon}
            <span className="text-sm font-bold text-slate-700 group-hover:text-blue-800">
              {form.title}
            </span>
            <span className="text-[10px] mt-1 text-center px-4 leading-relaxed">
              {form.desc}
            </span>
            <span className="text-[10px] font-bold text-blue-600 mt-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              <ImageIcon className="w-3 h-3" /> View Reference Image
            </span>
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10 cursor-pointer animate-in fade-in zoom-in-95 duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center">
            <button
              className="absolute top-2 right-2 md:top-0 md:-right-12 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage}
              alt="Form Preview"
              className="max-w-full max-h-full rounded-xl shadow-2xl object-contain border border-white/10 bg-white"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                e.target.onerror = null;
                const fileName = selectedImage.replace("/", "");
                e.target.src = `https://placehold.co/800x1000/e2e8f0/475569?text=${encodeURIComponent(
                  "Missing Image:\n" +
                    fileName +
                    "\n\nUpload this file to the public folder"
                )}`;
              }}
            />
            <p className="text-white/50 text-xs mt-4">
              Click anywhere outside to close
            </p>
          </div>
        </div>
      )}
    </>
  );
};

// --- COMPREHENSIVE CLINICAL PROTOCOLS (TNA CORE) ---
const protocolData = {
  "ep-cath": {
    id: "ep-cath",
    title: "EP & Cath Lab",
    description:
      "Preoperative, intraoperative, and case-specific management for EP and Cath Lab procedures.",
    icon: <HeartPulse className="w-5 h-5" />,
    features: {
      management: {
        title: "Pre & Intraoperative",
        subtitle: "Management & Pearls",
        icon: <Settings className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Preoperative Preparation"
              icon={<CheckCircle2 className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Prepare IV fluid and tubing. EP staff brings patient with IV
                  saline locked.
                </li>
                <li>
                  Anesthesia places pulse ox & BP cuff. EP staff setups EKG via
                  slave cable from defibrillator.
                </li>
              </ul>
              <WarningBox text="Avoid Lidocaine at all times for rhythm cases." />
            </Section>
            <Section
              title="Intraoperative Pearls"
              icon={<Info className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Anesthesia Type:</strong> MAC preferred for most
                  cases. GETA for AFIB ablations. LMA for SUBQ ICD.
                </li>
                <li>
                  <strong>Positioning:</strong> Arms tucked for all cases.
                  Connect Prop/Phenylephrine before tucking.
                </li>
                <li>
                  <strong>Equipment:</strong> Ablations require biplane C-arm
                  (needs longer extension tubing).
                </li>
              </ul>
            </Section>
            <Section
              title="Antibiotic Protocols"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="teal"
            >
              <MedTable
                headers={["Medication", "Indication", "Notes"]}
                rows={[
                  ["Ancef", "Standard Policy", "Standard dose"],
                  [
                    "Vancomycin",
                    "PCN Allergy",
                    "Give half of dose prior to case start",
                  ],
                  [
                    "Vancomycin",
                    "Hospitalized in last year",
                    "Give half of dose prior to case start",
                  ],
                ]}
              />
            </Section>
          </>
        ),
      },
      ablations: {
        title: "Ablations",
        subtitle: "A-Fib, Flutter, SVT, V-Tach",
        icon: <Zap className="w-6 h-6" />,
        color: "bg-rose-100 text-rose-700 border-rose-300",
        content: (
          <>
            <Section
              title="A-Fib & A-Flutter"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="rose"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h4 className="font-bold text-slate-900 border-b pb-1 mb-2">
                    A-Fib
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>GETA standard. Avoid lidocaine on induction.</li>
                    <li>Single dose Rocuronium (phrenic stim during case).</li>
                    <li>
                      Limit IV fluids (catheter fluids reach 2-4L). 2 IVs.
                    </li>
                    <li>
                      Heparin to ACT &gt; 350. Reversal before groin lines
                      removed.
                    </li>
                    <li>
                      <strong>Cryo:</strong> uses balloon, expect decreased
                      ETCO2/O2 sat for 1-2 mins.
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h4 className="font-bold text-slate-900 border-b pb-1 mb-2">
                    A-Flutter
                  </h4>
                  <p className="text-sm text-slate-700">MAC or GA.</p>
                </div>
              </div>
            </Section>
            <Section
              title="SVT & V-Tach"
              icon={<HeartPulse className="w-5 h-5" />}
              colorTheme="amber"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h4 className="font-bold text-slate-900 border-b pb-1 mb-2">
                    SVT
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>
                      Light MAC to no sedation preferred to induce rhythm.
                    </li>
                    <li>
                      EP gives Isoprel/Dobutamine (increases HR, decreases BP).
                      May need Neo.
                    </li>
                  </ul>
                  <div className="mt-3 bg-red-100 p-2 rounded text-red-800 text-xs font-bold">
                    DO NOT GIVE: Benzos, Lidocaine, Decadron, or Zofran.
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h4 className="font-bold text-slate-900 border-b pb-1 mb-2">
                    V-Tach
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>
                      MAC preferred. Initiation may require cardioversion.
                    </li>
                    <li>Have bite block ready; prepare for resuscitation.</li>
                  </ul>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      enso: {
        title: "Enso ETM Management",
        subtitle: "Temperature Guidelines",
        icon: <ThermometerSnowflake className="w-6 h-6" />,
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
        content: (
          <>
            <Section
              title="Esophageal Temperature Control"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="cyan"
            >
              <InfoGraphicStep
                number="1"
                title="CRYO-RF Procedure"
                color="bg-cyan-500"
                text="At 1st Heparin dose (transseptal puncture), increase to 42°C (~20 mins). After last freeze, decrease to 4°C (~20 mins). 20 mins after last posterior burn: turn off and pull if stable."
              />
              <InfoGraphicStep
                number="2"
                title="RF ONLY Procedure"
                color="bg-blue-500"
                text="At 1st Heparin dose, decrease to 4°C (~10 mins). 20 mins after last burn: turn off and pull if stable."
              />
            </Section>
            <Section
              title="Troubleshooting"
              icon={<AlertCircle className="w-5 h-5" />}
              colorTheme="amber"
            >
              <WarningBox text="Never add water to heat exchanger during a procedure!" />
              <p className="mt-2 text-sm text-slate-700">
                Decrease in flow is usually a kink. If low water alert: stop
                procedure and remove ETM.
                <br />
                <strong>Support Line:</strong> ATTUNE 24/7 – 888-534-4873.
              </p>
            </Section>
          </>
        ),
      },
    },
  },
  "neuro-spine": {
    id: "neuro-spine",
    title: "Neuro & Spine",
    description:
      "Guidelines for craniotomies, spine fusions, stroke IR, and surgeon preferences.",
    icon: <Brain className="w-5 h-5" />,
    features: {
      surgeons: {
        title: "Surgeon Preferences",
        subtitle: "Neuro & Spine Team",
        icon: <Users className="w-6 h-6" />,
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
        content: (
          <>
            <Section
              title="Dr. Waterman (Chief of Service)"
              icon={<Users className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Style:</strong> Most efficient in OR. Plan
                  accordingly.
                </li>
                <li>
                  <strong>Monitoring:</strong> Rarely uses MEPs. SSEPs on TLIF
                  cases (½ MAC of gas & Narcotic). No Paralytic beyond
                  intubating dose.
                </li>
              </ul>
            </Section>
            <Section
              title="Dr. Cohen (Brain Tumors)"
              icon={<Brain className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Monitoring:</strong> Full monitoring &rarr; Plan TIVA
                  with Propofol + Narcotic + Neo (All on pumps).
                </li>
                <li>
                  <strong>Setup:</strong> Table at 90 deg. Extension tubing. 2
                  IVs + A-line.
                </li>
                <li>
                  <strong>Meds:</strong> Ask re: Mannitol (use filter),
                  Decadron, Keppra (1g load).
                </li>
              </ul>
            </Section>
            <Section
              title="IR & General Neuro"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="rose"
            >
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div>
                  <strong className="text-rose-900 border-b border-rose-200 block pb-1 mb-1">
                    Dr. Marciano
                  </strong>
                  <p>
                    IR management of Cerebral aneurysms & Code strokes. (Done in
                    P2 in room 9).
                  </p>
                </div>
                <div>
                  <strong className="text-rose-900 border-b border-rose-200 block pb-1 mb-1">
                    Dr. Paci
                  </strong>
                  <p>Performs all Neuro cases except IR.</p>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      craniotomy: {
        title: "Craniotomy Management",
        subtitle: "Awake & Asleep Protocols",
        icon: <Brain className="w-6 h-6" />,
        color: "bg-purple-100 text-purple-700 border-purple-300",
        content: (
          <>
            <Section
              title="Awake Craniotomy (Asleep-Awake-Asleep)"
              icon={<Users className="w-5 h-5" />}
              colorTheme="purple"
            >
              <InfoGraphicStep
                number="1"
                title="PreOp"
                color="bg-purple-400"
                text="No benzos. Give Keppra 1g + second PO agent. Precedex bolus (0.5 mcg/kg slowly). Scalp block local."
              />
              <InfoGraphicStep
                number="2"
                title="IntraOp Drips & Airway"
                color="bg-purple-500"
                text="Precedex 0.3-0.4 mcg/kg/hr, Remi 0.25-0.4 mcg/kg/min, Propofol 30-40 mcg/kg/min. LMA initially. Remove prior to patient alerting."
              />
              <InfoGraphicStep
                number="3"
                title="Emergency Considerations"
                color="bg-red-500"
                text="Have 3ml and 17ml Propofol syringes in line. If tonic-clonic seizure: give 50-100mg Propofol and replace LMA."
              />
            </Section>
            <Section
              title="Asleep Craniotomy"
              icon={<Brain className="w-5 h-5" />}
              colorTheme="slate"
            >
              <p className="text-sm text-slate-700">
                Follow TIVA protocols. Ensure you always have extra Propofol or
                Esmolol readily available for Mayfield pin placement.
              </p>
            </Section>
          </>
        ),
      },
      spine: {
        title: "Spine & IR Stroke",
        subtitle: "Fusions, ACDF, Aneurysms",
        icon: <Bone className="w-6 h-6" />,
        color: "bg-slate-100 text-slate-700 border-slate-300",
        content: (
          <>
            <Section
              title="Spinal Fusions & Laminectomies"
              icon={<Bone className="w-5 h-5" />}
              colorTheme="teal"
            >
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="bg-slate-50 p-3 rounded border">
                  <strong>TLIF/Spinal Fusions:</strong> <br />- SSEPs = ½ MAC
                  gas + narcotic. No paralytic beyond intubation.
                  <br />- SSEPs & MEPs = Full TIVA. Double bite blocks for MEPs.
                </li>
                <li className="bg-slate-50 p-3 rounded border">
                  <strong>Discectomies/Laminectomies:</strong> GA, prone view
                  cradle with mirror. Circuit extensions.
                </li>
                <li className="bg-slate-50 p-3 rounded border">
                  <strong>ACDF:</strong> Supine, arms tucked, GA. 2 IVs with
                  clear access.
                </li>
              </ul>
            </Section>
            <Section
              title="Aneurysm / Code Stroke (IR)"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="rose"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>A-Line + Neo drip. ETT + extensions. Foley.</li>
                <li>Left arm access for lines. Head padded at 90 deg.</li>
                <li>
                  Keep paralyzed (surgeon requests "Apnea" for imaging).
                  Extubate at end.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
    },
  },
  obgyn: {
    id: "obgyn",
    title: "Obstetrics & GYN",
    description: "Labor epidural placement guidelines and full ERAC protocols.",
    icon: <Baby className="w-5 h-5" />,
    features: {
      epidural: {
        title: "Labor Epidural",
        subtitle: "Cart 8770 Guidelines",
        icon: <Syringe className="w-6 h-6" />,
        color: "bg-pink-100 text-pink-700 border-pink-300",
        content: (
          <>
            <Section
              title="Epidural Guidelines"
              icon={<BookOpen className="w-5 h-5" />}
              colorTheme="pink"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Orders:</strong> ANES epidural anesthesia for labor
                  (PCEA).
                </li>
                <li>FHR must be without late/significant variable decels.</li>
                <li>
                  Monitor BP/SpO2 for 20 mins post-placement (q2mins for first
                  10m).
                </li>
                <li>
                  Contact OD/MD if: ineffective, wet tap, intravascular,
                  unstable.
                </li>
              </ul>
            </Section>
            <Section
              title="Dosing & Follow-up"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="rose"
            >
              <MedTable
                headers={["Drug", "Dose/Volume", "Administration"]}
                rows={[
                  [
                    "Bupivacaine",
                    "0.125% (10ml max)",
                    "Divided doses (2-3ml increments) w/ neg aspiration",
                  ],
                  [
                    "Lidocaine",
                    "1%",
                    "Divided doses (2-3ml increments) w/ neg aspiration",
                  ],
                ]}
              />
              <WarningBox text="Dural Puncture: Add to 'Unintended Dural Puncture' list for next-day blood patch follow-up." />
            </Section>
          </>
        ),
      },
      erac: {
        title: "ERAC Protocol",
        subtitle: "C-Section Management",
        icon: <Settings className="w-6 h-6" />,
        color: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300",
        content: (
          <>
            <Section
              title="ERAC Flow"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="fuchsia"
            >
              <InfoGraphicStep
                number="1"
                title="PreOp"
                color="bg-fuchsia-400"
                text="8hr fast for planned. Clear liquids up to 3hrs prior. Avoid overload (<3L fluids)."
              />
              <InfoGraphicStep
                number="2"
                title="IntraOp"
                color="bg-fuchsia-500"
                text="Aggressive Neo (consider gtt) to maintain uteroplacental perfusion. Co-load 1L post-spinal."
              />
              <InfoGraphicStep
                number="3"
                title="PostOp"
                color="bg-fuchsia-600"
                text="Fentanyl, IV Dilaudid, PO Oxycodone 5mg PRN. Post-partum hemorrhage kit (orange box) in L/7 pyxis."
              />
            </Section>
            <Section
              title="ERAC Medication Protocol"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <MedTable
                headers={["Category", "Medication", "Dose", "Timing / Notes"]}
                rows={[
                  [
                    "Aspiration",
                    "Famotidine",
                    "20 mg IV",
                    "At IV start (Consider Bicitra)",
                  ],
                  [
                    "ABX",
                    "Cefazolin",
                    "Weight-based",
                    "Preop (Clinda for allergy)",
                  ],
                  ["Nausea (PONV)", "Dexamethasone", "Standard", "Intraop"],
                  [
                    "Uterotonic",
                    "Oxytocin",
                    "30 units total",
                    "Administer in IVF",
                  ],
                  [
                    "Spinal Analgesia",
                    "Fentanyl + PF Morph",
                    "20mcg + 100-150mcg",
                    "Intraop pain control",
                  ],
                  [
                    "IV Analgesia",
                    "Ketorolac",
                    "0.5mg/kg",
                    "After peritoneum closed",
                  ],
                ]}
              />
            </Section>
          </>
        ),
      },
    },
  },
  ortho: {
    id: "ortho",
    title: "Ortho Trauma",
    description:
      "Guidelines for shoulders, hips, knees, total joints, and scopes.",
    icon: <Bone className="w-5 h-5" />,
    features: {
      shoulders: {
        title: "Shoulders",
        subtitle: "Totals & Scopes",
        icon: <Bone className="w-6 h-6" />,
        color: "bg-cyan-100 text-cyan-700 border-cyan-300",
        content: (
          <>
            <Section
              title="Shoulders Management"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="cyan"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Pre-op Block:</strong> Interscalene or Supraclavicular
                  (US guided by MDA) to reduce narcotics.
                </li>
                <li>
                  <strong>Dr. Thompson:</strong> GA + ETT in Beachchair
                  (mostly), Lateral for few. Extubate AFTER sling placement to
                  protect shoulder.
                </li>
                <li>
                  <strong>Dr. Aronowitz:</strong> "Flip" rooms (Tues/Thurs).
                  8-10 cases/day. Extremely fast, PA closes. Under 20min
                  turnover. Protect head/neck (ETT). CLOSED rooms. Same day
                  discharge.
                </li>
              </ul>
            </Section>
            <Section
              title="Quick Chart"
              icon={<FileText className="w-5 h-5" />}
              colorTheme="slate"
            >
              <MedTable
                headers={["Parameter", "Details"]}
                rows={[
                  ["Block", "Interscalene or Supraclavicular (Pre-op)"],
                  ["Anesthetic / Position", "GETA / Beachchair"],
                  ["Antibiotic", "2g Ancef (3g >120kg)"],
                  ["Decadron", "NO"],
                  ["Warming Device", "Lower body Bair Hugger"],
                  ["Toradol", "Yes"],
                ]}
              />
            </Section>
          </>
        ),
      },
      hips_knees: {
        title: "Hip & Knee Totals",
        subtitle: "Arthroplasty Guidelines",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Hip & Knee Arthroplasty"
              icon={<Bone className="w-5 h-5" />}
              colorTheme="blue"
            >
              <p className="mb-2 text-sm text-slate-700">
                <strong>General:</strong> CLOSED rooms. Pre-op TXA. MRSA pts get
                Vanco in pre-op. NO Bair Hugger (use underbody Hot Dog). Joint
                injected with TXA/Toradol at end.
              </p>
              <p className="mb-2 text-sm text-slate-700">
                <strong>Anesthetic:</strong> Spinal (0.5% Marcaine ~2-3mL, NO
                narcotics) + MAC preferred over GA. Converts to GA if tricky.
                Spinals in sitting position. Allows same-day discharge/PT.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Hemiarthroplasty (Hips):</strong> Fascia Iliaca block
                  by MDA in pre-op. Spinal in lateral position.
                </li>
                <li>
                  <strong>Precedex Spinals:</strong> Standard technique. 0.6-1.2
                  ml of 0.75% Hyperbaric Marcaine + 5-6 mcg Precedex. (Doses
                  &gt;1.2ml Marcaine / &gt;6mcg Precedex discouraged).
                </li>
                <li>
                  <strong>Total Knees (ROSA):</strong> Navigational guide adds
                  10-30 mins. Adjust spinal dosing. Drapes must accommodate
                  robot from either side.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
    },
  },
  pediatrics: {
    id: "pediatrics",
    title: "Pediatrics & NICU",
    description:
      "NICU protocols, general pediatrics, dental restoration, and scoliosis management.",
    icon: <Baby className="w-5 h-5" />,
    features: {
      nicu: {
        title: "NICU Cases",
        subtitle: "Pre & IntraOp Management",
        icon: <Monitor className="w-6 h-6" />,
        color: "bg-emerald-100 text-emerald-700 border-emerald-300",
        content: (
          <>
            <Section
              title="NICU Pre & IntraOp"
              icon={<Baby className="w-5 h-5" />}
              colorTheme="emerald"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>PreOp:</strong> Neonatologist/NICU nurse accompany
                  patient. Extra neonate supply box available. Airway carts have
                  C-MAC & Pedi fiberoptics. Have 2.5 & 3.0 uncuffed, 3.0 cuffed
                  tubes.
                </li>
                <li>
                  <strong>IntraOp:</strong> Heat lamps for exposure during
                  induction. Underbody Bair Huggers / Stryker pads. Have 5%
                  Albumin and Calcium Gluconate (esp if receiving blood) ready.
                  Emergency drugs: Atropine, Epi, Succ, Roc.
                </li>
                <li>
                  <strong>PostOp:</strong> Transport directly to NICU. Extubated
                  or intubated based on case.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      general: {
        title: "Pediatric General",
        subtitle: "Standard Guidelines",
        icon: <Baby className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="General Guidelines"
              icon={<Info className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>PreOp:</strong> Parent presence during induction is
                  anesthesia team decision. iPads and toy cars available. Rooms
                  26-30 designated for peds.
                </li>
                <li>
                  <strong>IntraOp:</strong> Peds supply carts in work rooms.
                  iGels & Pedi flexible LMAs (size 2 & 2.5) available. Precedex
                  in core Pyxis. Cerebral oximetry (2 pad sizes). Pedi IO
                  needles/drill in Main OR fishbowl. Cell saver program includes
                  peds.
                </li>
                <li>
                  <strong>PostOp:</strong> Transport with portable pulse ox.
                  Arrive in PACU awake & protecting airway.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      dental_scoliosis: {
        title: "Dental & Scoliosis",
        subtitle: "Specialty Procedures",
        icon: <Bone className="w-6 h-6" />,
        color: "bg-purple-100 text-purple-700 border-purple-300",
        content: (
          <>
            <Section
              title="Dental Restoration"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="purple"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Eye stretcher (bed turned 90 deg, need extensions). Mask
                  induction. NPO.
                </li>
                <li>
                  Nasal intubation (Cuffed RAE down to 3.5, McGills, Afrin) OR
                  Flexible LMA (size 2).
                </li>
                <li>
                  Dentist injects epi local. Throat pack used. Portable pulse ox
                  transport. Outpatient.
                </li>
              </ul>
            </Section>
            <Section
              title="Mehta Casting"
              icon={<Bone className="w-5 h-5" />}
              colorTheme="rose"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Mehta:</strong> ETT. Mehta table + halter traction.{" "}
                  <span className="font-bold text-red-600">
                    CHECK TONGUE & BITE BLOCK.
                  </span>{" "}
                  Expect increased peak pressures.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
    },
  },
  thoracic: {
    id: "thoracic",
    title: "Thoracic Procedures",
    description: "Protocols for Thoroscopy, Maze procedure, and Bronchoscopy.",
    icon: <Wind className="w-5 h-5" />,
    features: {
      thoroscopy: {
        title: "Thoroscopy",
        subtitle: "Lobectomy & Wedges",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-sky-100 text-sky-700 border-sky-300",
        content: (
          <>
            <Section
              title="Setup & Airway"
              icon={<Wind className="w-5 h-5" />}
              colorTheme="sky"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Airway:</strong> Left DLT (37 for 4.5-5.5ft, 39 for
                  5.5-6ft). Use SLIM bronchoscope. McGrath &gt; Glidescope.
                </li>
                <li>
                  <strong>Lines:</strong> 2 PIV (18g+). A-Line for
                  lobectomies/L-upper wedges. Type & Screen.
                </li>
                <li>
                  <strong>Position:</strong> Lateral, surgical side up. Flexed.
                  Thomas Tube holder (white screw up).
                </li>
              </ul>
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mt-3">
                <strong className="text-blue-900 block border-b border-blue-200 pb-1 mb-2">
                  Desat Protocol
                </strong>
                <p className="text-blue-800 text-sm flex items-center gap-2 font-medium">
                  Check tube &rarr; 100% O2 &rarr; PEEP 3-5 (non-surgical)
                  &rarr; CPAP (surgical) &rarr; Suction/Bronch
                </p>
              </div>
            </Section>
            <Section
              title="Pharmacology"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <MedTable
                headers={["Type", "Medications", "Notes"]}
                rows={[
                  [
                    "Uppers",
                    "Neo gtt, Ephedrine, Vasopressin",
                    "Vasopressin is drug of choice for pHTN",
                  ],
                  [
                    "Downers",
                    "Labetalol, Hydralazine, Precedex gtt",
                    "Precedex @ 0.2 mcg/kg/min for hyper-dynamic pts",
                  ],
                  [
                    "Fluids",
                    "Limit to 1L total",
                    "Prevent pulmonary edema. Pt will not have a foley.",
                  ],
                ]}
              />
            </Section>
          </>
        ),
      },
      maze: {
        title: "Maze & Bronchoscopy",
        subtitle: "Appendage & Mediastinoscopy",
        icon: <HeartPulse className="w-6 h-6" />,
        color: "bg-red-100 text-red-700 border-red-300",
        content: (
          <>
            <Section
              title="Maze & Atrial Appendage"
              icon={<HeartPulse className="w-5 h-5" />}
              colorTheme="red"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Airway:</strong> Left DLT (37/39). TAPE tube (TEE
                  probe won't fit Thomas holder). OLV not needed until part 2.
                </li>
                <li>
                  <strong>Meds/Monitoring:</strong> Expect Ectopy! Neo gtt for
                  support. Esophageal temp probe early. TEE probe placed after
                  induction.
                </li>
                <li>
                  <strong>Process:</strong> Pt tissue may be friable. After
                  cryo, pressure bag behind left shoulder inflated to raise
                  chest + OLV initiated for appendage clip.
                </li>
              </ul>
            </Section>
            <Section
              title="Bronchoscopy / Mediastinoscopy"
              icon={<Wind className="w-5 h-5" />}
              colorTheme="slate"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Airway:</strong> Single lumen ETT 8.0-9.0. Thomas
                  holder. Green bronchoscopy elbow.
                </li>
                <li>
                  <strong>Position:</strong> Supine, arms tucked, bed turned 90
                  deg (extensions needed). Pulse Ox on RIGHT hand (monitor
                  innominate artery compression).
                </li>
                <li>
                  <strong>Anesthetic:</strong> TIVA. Paralyze (prevents
                  coughing). Avoid Succinylcholine if Myasthenia Gravis.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
    },
  },
  vascular: {
    id: "vascular",
    title: "Vascular & TAVR",
    description: "Guidelines for AAA, Carotids, TAVR, and TCAR procedures.",
    icon: <HeartPulse className="w-5 h-5" />,
    features: {
      tavr: {
        title: "TAVR Guidelines",
        subtitle: "Femoral & Carotid Approaches",
        icon: <HeartPulse className="w-6 h-6" />,
        color: "bg-rose-100 text-rose-700 border-rose-300",
        content: (
          <>
            <Section
              title="Universal TAVR Protocol"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="rose"
            >
              <WarningBox text="ALL TAVR pts with RBBB need Pacing and Right IJ." />
              <ul className="list-disc pl-5 space-y-1 mt-3 text-sm text-slate-700">
                <li>2 large IVs, A-line. Right arm free for radial.</li>
                <li>Levo gtt + McGrath ready.</li>
                <li>
                  Fluids &lt; 500ml pre-deployment. Expect low BP during
                  overdrive pacing.
                </li>
                <li>
                  1L fluid post-deployment if good EF (Epi gtt if low EF).
                </li>
              </ul>
            </Section>
            <Section
              title="TAVR Pharmacology & Approach"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="red"
            >
              <MedTable
                headers={["Medication / Approach", "Details", "Notes"]}
                rows={[
                  [
                    "Heparin",
                    "180 units/kg",
                    "Goal ACT &gt; 300 (Given by perfusionist)",
                  ],
                  [
                    "Protamine",
                    "50mcg / 100u Heparin",
                    "Goal ACT &lt; 160 (Given at end)",
                  ],
                  [
                    "Femoral Approach",
                    "MAC w/ Precedex",
                    "1.6 gtt + bolus & Fentanyl",
                  ],
                  [
                    "Carotid Approach",
                    "GA + ETT",
                    "Cerebral oximeter BEFORE induction",
                  ],
                ]}
              />
            </Section>
          </>
        ),
      },
      aaa: {
        title: "AAA Procedures",
        subtitle: "Endograft & Open Repair",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Endograft vs Open Repair"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="blue"
            >
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div className="bg-slate-50 border p-3 rounded">
                  <h4 className="font-bold border-b pb-1 mb-2">Endograft</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>2 large IVs, T&S, A-line, Cell Saver, Foley.</li>
                    <li>GA+ETT or Regional w/ Epidural (Propofol gtt).</li>
                    <li>Left arm free of lines for fenestrated grafts.</li>
                    <li>Maintain BP w/ Neo during leg unclamping.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 border p-3 rounded">
                  <h4 className="font-bold border-b pb-1 mb-2">Open Repair</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      2 large IVs, T&S, A-line, Epidural possible, Cell Saver,
                      Foley, NGT.
                    </li>
                    <li>Arctic Sun small pads. Hotline warmer.</li>
                    <li>
                      Muscle relaxant throughout. Pre-clamp BP ~100. Unclamp w/
                      Neo.
                    </li>
                  </ul>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      carotid: {
        title: "Carotids & TCAR",
        subtitle: "Endarterectomy & TCAR",
        icon: <Monitor className="w-6 h-6" />,
        color: "bg-amber-100 text-amber-700 border-amber-300",
        content: (
          <>
            <Section
              title="Carotid Endarterectomy"
              icon={<BookOpen className="w-5 h-5" />}
              colorTheme="amber"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>1 large IV, A-line, Cell Saver. GA + ETT (1/2 MAC).</li>
                <li>Remi infusion 0.15 &rarr; 0.1 after intubation.</li>
                <li>
                  Heparin (ACT &gt; 250). Keep BP 20% above baseline during
                  clamp. Decrease Neo after clamp. Labetalol for HTN (prevents
                  hematoma).
                </li>
                <li>Neuro check immediately on table.</li>
              </ul>
            </Section>
            <Section
              title="TCAR Management"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="orange"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 border border-orange-200 p-3 rounded">
                  <strong className="text-orange-900 block mb-1">
                    Hemodynamics
                  </strong>
                  <ul className="list-disc pl-5 text-orange-800 text-sm">
                    <li>BP Goal: 140-160 Systolic</li>
                    <li>Keep HR &gt; 70</li>
                  </ul>
                </div>
                <div className="bg-orange-50 border border-orange-200 p-3 rounded">
                  <strong className="text-orange-900 block mb-1">
                    Medications
                  </strong>
                  <ul className="list-disc pl-5 text-orange-800 text-sm">
                    <li>Glyco/Atropine prophylactically</li>
                    <li>Ephedrine 5-10 works well for BP</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-700">
                <strong>Crucial:</strong> Avoid hypotension to maintain reverse
                flow. Keep head immobile (black ramp).
              </p>
            </Section>
          </>
        ),
      },
    },
  },
};

// --- NEW FACILITIES DATA COMPREHENSIVE INTEGRATION ---
const facilitiesData = {
  "emmc-orientation": {
    id: "emmc-orientation",
    title: "EMMC Orientation",
    description:
      "General orientation, facility rules, scheduling, and location-specific expectations for EMMC.",
    icon: <Building className="w-5 h-5" />,
    features: {
      general: {
        title: "TNA & EMMC Basics",
        subtitle: "General Rules & Logistics",
        icon: <Info className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Clocking In & Representation"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <p className="mb-4 text-slate-700">
                You are a representative of TNA. Seek TNA Admin for timesheet
                questions, and TNA CRNAs for clinical questions. (TNA provides
                29 CRNAs daily, 1 is the AD).
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-200 shadow-sm flex items-start gap-3">
                  <Smartphone className="w-8 h-8 text-indigo-500 shrink-0" />
                  <div>
                    <strong className="text-indigo-900 block mb-1">
                      1. Q-Genda App
                    </strong>
                    <p className="text-sm text-slate-700">
                      Required for TNA Pay. If you forget, fix punches directly
                      in the app or online.
                    </p>
                  </div>
                </div>
                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-200 shadow-sm flex items-start gap-3">
                  <Monitor className="w-8 h-8 text-indigo-500 shrink-0" />
                  <div>
                    <strong className="text-indigo-900 block mb-1">
                      2. Hospital Station
                    </strong>
                    <p className="text-sm text-slate-700">
                      Required for EMMC billing. If you forget, you must use the
                      API system to fix it.
                    </p>
                  </div>
                </div>
              </div>
              <WarningBox text="Calling Out: Contact the TNA Administrator On-Call (24/7 starting Mon 7am) for emergencies/delays. Contact info is emailed every Friday by Amy." />
            </Section>
            <Section
              title="Facility Rules & Expectations"
              icon={<Building className="w-5 h-5" />}
              colorTheme="teal"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex gap-3 bg-white border border-slate-200 p-3 rounded-lg">
                  <div className="bg-teal-100 p-2 rounded-full h-fit text-teal-600">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Voceras & Cellphones
                    </strong>
                    <p className="text-xs text-slate-600 mt-1">
                      Vocera: Must log in at 7:00am. Leave in locker, battery on
                      charger. You pay if lost. <br />
                      Cellphones: NO personal use in OR (only
                      reference/calculators).
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white border border-slate-200 p-3 rounded-lg">
                  <div className="bg-teal-100 p-2 rounded-full h-fit text-teal-600">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Parking: West Garage
                    </strong>
                    <p className="text-xs text-slate-600 mt-1">
                      Park in West Garage (6-story, further away) on{" "}
                      <strong>Level 3+</strong>. Do not park on 2nd floor or
                      ramp (you will get ticketed).
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white border border-slate-200 p-3 rounded-lg">
                  <div className="bg-teal-100 p-2 rounded-full h-fit text-teal-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Monday Meetings
                    </strong>
                    <p className="text-xs text-slate-600 mt-1">
                      7:00am sharp (cases delayed 1hr). Expected for
                      reappointment. Held in Brandow Conf Room (2nd fl) or P3
                      Resource Room.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 bg-white border border-slate-200 p-3 rounded-lg">
                  <div className="bg-teal-100 p-2 rounded-full h-fit text-teal-600">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Attire & Daily Checks
                    </strong>
                    <p className="text-xs text-slate-600 mt-1">
                      6 scrubs allotted (2 sets). Wear jacket if sleeves extend.
                      Head caps required (except Endo). Machine checked at
                      start. Pyxis checked 1x/shift.
                    </p>
                  </div>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      scheduling: {
        title: "Scheduling & Call",
        subtitle: "Shifts, Pager, Weekends",
        icon: <Calendar className="w-6 h-6" />,
        color: "bg-purple-100 text-purple-700 border-purple-300",
        content: (
          <>
            <Section
              title="General Schedule"
              icon={<Calendar className="w-5 h-5" />}
              colorTheme="purple"
            >
              <ul className="list-disc pl-5 space-y-1 mb-4">
                <li>Made 2 months in advance via Emily Fish.</li>
                <li>
                  <strong>Expectations:</strong> 40 hours a week, 1 night pager
                  shift every other week, and 1 weekend per month (or 5 weeks).
                </li>
                <li>
                  Weekend shifts are 12 hours (non-consecutive days are fine).
                </li>
              </ul>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg">
                <strong className="text-purple-900 block mb-1">
                  Night Pager Protocol
                </strong>
                <p className="text-sm text-purple-800">
                  You will be called by In-house CRNA, MD, or OR desk. Must
                  arrive within 30 mins. Clock in/out normally.
                </p>
                <div className="bg-white border border-purple-200 text-purple-700 text-xs mt-2 p-2 rounded font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  If not called in: Add manual punch in Q-Genda (1900 to 1901)
                  for your pay.
                </div>
              </div>
            </Section>
            <Section
              title="Morning Timeline & Relief"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="emerald"
            >
              <div className="space-y-4 mb-4 mt-2">
                <InfoGraphicStep
                  number="1"
                  title="06:45 AM - Clock In"
                  color="bg-emerald-400"
                  text="Arrive at EMMC and change into scrubs."
                />
                <InfoGraphicStep
                  number="2"
                  title="07:00 AM - OR Setup"
                  color="bg-emerald-500"
                  text="Be in your assigned OR, log in to Vocera, and check anesthesia machine."
                />
                <InfoGraphicStep
                  number="3"
                  title="-10 Mins - Pre-Op"
                  color="bg-emerald-600"
                  text="Report to Pre-Op 10 mins before case (7:20 for 7:30 start). Speak to MD to coordinate plan. (Use Loop app for protocols)."
                />
              </div>
              <WarningBox text="End Times: We try to relieve you at 1500, 1700, or 1900. However, you are officially scheduled until 1530, 1730, or 1930. If only minutes left, finish the case to limit chart handoffs." />
            </Section>
            <Section
              title="Weekend Call Levels"
              icon={<Users className="w-5 h-5" />}
              colorTheme="amber"
            >
              <MedTable
                headers={["Call Level", "Hours", "Location & Details"]}
                rows={[
                  ["1st Call", "7a - 7p", "In-house at hospital."],
                  [
                    "2nd Call",
                    "7a - 7p",
                    "On-call from home. Expected to come in at 7am as there are usually two rooms running. May go home after cases are done. Be aware you may be called back in until 7pm if there is a need.",
                  ],
                  [
                    "3rd Call",
                    "7a - 5p",
                    "On-call from home. Call OR desk morning of to check need.",
                  ],
                ]}
              />
              <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                <strong className="text-amber-900 text-sm block mb-1">
                  Call Shift Expectations:
                </strong>
                <p className="text-xs text-amber-800">
                  If assigned cases, check in with working CRNAs to give breaks
                  between your cases. If unassigned, confirm with MD/CRNA that
                  nothing is needed before continuing call from home.
                </p>
              </div>
            </Section>
          </>
        ),
      },
      flow: {
        title: "OR Flow & Staff",
        subtitle: "Start Times, Techs, Leadership",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-emerald-100 text-emerald-700 border-emerald-300",
        content: (
          <>
            <Section
              title="OR Support Staff Roles"
              icon={<Users className="w-5 h-5" />}
              colorTheme="teal"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 border-b pb-2">
                    <Activity className="w-5 h-5 text-teal-600" />
                    <strong className="text-slate-900">OR Nurses</strong>
                  </div>
                  <ul className="text-sm text-slate-700 space-y-1.5 pl-4 list-disc">
                    <li>Lead timeout in pre-op.</li>
                    <li>Not all are trained to do IVs.</li>
                    <li>
                      <strong>CAN:</strong> Place orders, print lab labels,
                      check off blood.
                    </li>
                    <li>
                      <strong>CANNOT:</strong> Check blood sugars or run ACTs.
                    </li>
                  </ul>
                </div>
                <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 border-b pb-2">
                    <Syringe className="w-5 h-5 text-teal-600" />
                    <strong className="text-slate-900">Anesthesia Techs</strong>
                  </div>
                  <p className="text-xs text-slate-500 italic mb-2">
                    "Broadcast anesthesia tech" on Vocera. Wait, then turn off.
                  </p>
                  <ul className="text-sm text-slate-700 space-y-1.5 pl-4 list-disc">
                    <li>
                      <strong>CAN:</strong> Stock rooms, swap CO2, check
                      sugars/ACTs, run labs, get gas, transport, run basic ABGs,
                      spin cell-saver (if ordered first!).
                    </li>
                    <li>
                      <strong>CANNOT:</strong> Perform machine checks or leak
                      tests.
                    </li>
                  </ul>
                </div>
              </div>
            </Section>
            <Section
              title="Leadership Directory"
              icon={<Briefcase className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>AD (Anesthetist of the Day):</strong> Runs the board.
                  Keep them informed of room changes. Never leave at end of day
                  without checking out with the AD.
                </li>
                <li>
                  <strong>OD (Anesthesiologist of the Day):</strong> Contact if
                  assigned MD is unreachable to start cases.
                </li>
                <li>
                  <strong>Break/Resource CRNA:</strong> Goal is 10-15m morning
                  (8-11am) & 30m lunch. <em>"Get a break, give a break"</em> if
                  you have downtime.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      locations: {
        title: "Anesthesia Locations",
        subtitle: "Facility Guide",
        icon: <MapPin className="w-6 h-6" />,
        color: "bg-amber-100 text-amber-700 border-amber-300",
        content: (
          <>
            <Section
              title="Surgical Suites"
              icon={<Building className="w-5 h-5" />}
              colorTheme="amber"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-amber-50/50 border border-amber-200 p-3 rounded-lg">
                  <strong className="text-amber-900 block border-b border-amber-200 pb-1 mb-2">
                    Main OR (Pavillion)
                  </strong>
                  <p className="text-sm text-slate-700">
                    ORs 1-14. You and OR nurse bring patient from pre-op
                    together.
                  </p>
                </div>
                <div className="bg-amber-50/50 border border-amber-200 p-3 rounded-lg">
                  <strong className="text-amber-900 block border-b border-amber-200 pb-1 mb-2">
                    Kagan
                  </strong>
                  <p className="text-sm text-slate-700">
                    ORs 15-22. To switch monitor to PEDS:{" "}
                    <em>
                      Monitor Setup &rarr; Defaults &rarr; Recall &rarr; PEDS
                    </em>
                    . Swap back after.
                  </p>
                </div>
              </div>
            </Section>
            <Section
              title="Endoscopy & OB"
              icon={<Baby className="w-5 h-5" />}
              colorTheme="rose"
            >
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  <strong className="text-rose-700 text-lg flex items-center gap-2 mb-2">
                    <Activity className="w-5 h-5" /> Endoscopy (Kagan)
                  </strong>
                  <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                    <li>
                      Suites 1-6 (No Suite 5).{" "}
                      <strong>Suite 6 has no machine:</strong> associate
                      EMM-ENDO06-MON.
                    </li>
                    <li>
                      Endo RN brings patient. Hook up monitors, transport to
                      phase 2 with RN.
                    </li>
                    <li>
                      MAC = CRNA does post-op note after drop off. General =
                      Confirm with MD.
                    </li>
                  </ul>
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  <strong className="text-rose-700 text-lg flex items-center gap-2 mb-2">
                    <Baby className="w-5 h-5" /> OB (Grant 7th Fl)
                  </strong>
                  <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                    <li>
                      OR 2 & 3. SA Area: LDOR7. Do both OR checks in morning.
                    </li>
                    <li>
                      C-sections: Timeout in pre-op. Have pitocin &
                      phenylephrine ready. ERAC.
                    </li>
                    <li>
                      PPH Box: In pyxis behind nurses station. Return to OB desk
                      when done.
                    </li>
                    <li>
                      <strong>Epidurals:</strong> Pre-op note, consent,
                      procedure note (Central neuraxial block &rarr; add{" "}
                      <code className="bg-slate-100 px-1 rounded">
                        /anes_epivitals
                      </code>
                      ). Orders: anes epidural analgesia for labor. Addendum for
                      bolus.
                    </li>
                  </ul>
                </div>
              </div>
            </Section>
            <Section
              title="NORA (EP, TEE, MRI/CT)"
              icon={<Monitor className="w-5 h-5" />}
              colorTheme="cyan"
            >
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-cyan-50 border border-cyan-200 p-3 rounded-lg flex items-start gap-3">
                  <HeartPulse className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-cyan-900 block">
                      EP / Cath / IR (Pavillion 2nd Fl)
                    </strong>
                    <p className="text-sm text-slate-700">
                      ORs 1, 5, 7, 8, 9. SA: EM IS. Call techs if empty. RN
                      brings pt. Set up IV fluids. Check Pyxis for heparin
                      pre-case. Transport IPR phase 2.
                    </p>
                  </div>
                </div>
                <div className="bg-cyan-50 border border-cyan-200 p-3 rounded-lg flex items-start gap-3">
                  <Activity className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-cyan-900 block">TEEs</strong>
                    <p className="text-sm text-slate-700">
                      No machine (associate EMM-TEE13-MON). Pt swallows viscous
                      lido first, adjust meds accordingly.
                    </p>
                  </div>
                </div>
                <div className="bg-cyan-50 border border-cyan-200 p-3 rounded-lg flex items-start gap-3">
                  <Monitor className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-cyan-900 block">
                      MRI/CT (Phillips Oliver 1st Fl)
                    </strong>
                    <p className="text-sm text-slate-700">
                      Call techs for cart. Peds/disabled start Pre-op Lvl 3. Pt
                      arrives Zone 2. Paper chart in fishbowl or associate
                      crossover values on computer. Techs help transport/remove
                      equip.
                    </p>
                  </div>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      misc: {
        title: "Misc Info & Cerner",
        subtitle: "ICU, Blood, Meds",
        icon: <Syringe className="w-6 h-6" />,
        color: "bg-teal-100 text-teal-700 border-teal-300",
        content: (
          <>
            <Section
              title="Clinical Flow & Specific Meds"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="teal"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 border rounded-lg">
                    <strong className="text-slate-900 block mb-1">
                      ICU / PICU Transport
                    </strong>
                    <p className="text-sm text-slate-700">
                      ICU (1st fl) / PICU (8th fl). RN gives 5-10m heads up. MD
                      must speak with intensivist. Give detailed report.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 border rounded-lg">
                    <strong className="text-slate-900 block mb-1">
                      Blood Samples & MTP
                    </strong>
                    <p className="text-sm text-slate-700">
                      Add Cerner username, time, date to lab labels! T&S needs
                      blood lock band + sticker. Initiate MTP in orders.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 border rounded-lg">
                    <strong className="text-slate-900 block mb-1">
                      Insulin Gtts & PACU Holds
                    </strong>
                    <p className="text-sm text-slate-700">
                      Use Northernlight homepage calculator. Inform AD if
                      waiting &gt;15 mins in OR for PACU.
                    </p>
                  </div>
                </div>
                <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl shadow-inner">
                  <strong className="text-teal-900 flex items-center gap-2 mb-3 border-b border-teal-200 pb-2">
                    <Syringe className="w-5 h-5" /> Medication Locations
                  </strong>
                  <ul className="text-sm text-teal-800 space-y-2">
                    <li>
                      <strong>Magnesium:</strong> Order from pharmacy
                    </li>
                    <li>
                      <strong>Methadone:</strong> Order from pharmacy
                    </li>
                    <li>
                      <strong>Nicardipine / Nitro:</strong> Stocked ONLY in
                      pyxis near OR 5 & 6
                    </li>
                    <li>
                      <strong>Hydromorphone:</strong> 2mg/mL in main ORs. 0.5mg
                      stocked in PACU pyxis.
                    </li>
                  </ul>
                </div>
              </div>
            </Section>
            <Section
              title="Facility Amenities"
              icon={<Building className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <Activity className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                  <strong className="text-xs block text-indigo-900">
                    Gym (2nd Fl)
                  </strong>
                  <span className="text-[10px] text-indigo-700">
                    Ask AD for access sheet
                  </span>
                </div>
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <Building className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                  <strong className="text-xs block text-indigo-900">
                    Pharmacy
                  </strong>
                  <span className="text-[10px] text-indigo-700">
                    Webber 1st Fl (Badge Discount)
                  </span>
                </div>
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <Coffee className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                  <strong className="text-xs block text-indigo-900">
                    Cafeteria
                  </strong>
                  <span className="text-[10px] text-indigo-700">
                    2nd Fl (Tap Badge Discount)
                  </span>
                </div>
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <Laptop className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                  <strong className="text-xs block text-indigo-900">
                    Cerner Remote
                  </strong>
                  <span className="text-[10px] text-indigo-700">
                    citrix.northernlight.org
                  </span>
                </div>
              </div>
            </Section>
          </>
        ),
      },
      charting: {
        title: "Chart Troubleshooting",
        subtitle: "Finalizing & Encounters",
        icon: <Laptop className="w-6 h-6" />,
        color: "bg-slate-100 text-slate-700 border-slate-300",
        content: (
          <>
            <Section
              title="Cannot Finalize a Chart?"
              icon={<AlertCircle className="w-5 h-5" />}
              colorTheme="rose"
            >
              <WarningBox text="Always verify times for providers, fluids, and medications align perfectly with the case times." />
              <ul className="list-disc pl-5 space-y-2 mt-3 text-slate-700 text-sm">
                <li>
                  Make sure the anesthesiologist signed in and selected the
                  correct case model.
                </li>
                <li>
                  Try logging out and logging back in to SA anesthesia on the
                  same computer or a different one.
                </li>
              </ul>
            </Section>
            <Section
              title="Associating an Encounter"
              icon={<FileText className="w-5 h-5" />}
              colorTheme="blue"
            >
              <p className="mb-4 text-sm text-slate-700">
                If you started an encounter before the patient was placed into
                the system, check that it was associated with the encounter when
                trying to finalize. If not, follow these steps:
              </p>
              <div className="space-y-3">
                <InfoGraphicStep
                  number="1"
                  title="Open Case Manager"
                  color="bg-blue-400"
                  text="Locate the Case Manager tab."
                />
                <InfoGraphicStep
                  number="2"
                  title="Set Location"
                  color="bg-blue-500"
                  text="Set the Location to EA AOD."
                />
                <InfoGraphicStep
                  number="3"
                  title="Find Case"
                  color="bg-blue-600"
                  text="Sort the list by Case Number and select your case."
                />
                <InfoGraphicStep
                  number="4"
                  title="Associate"
                  color="bg-blue-700"
                  text="Click on 'Associate Encounter' and link it with the correct FIN."
                />
              </div>
            </Section>
          </>
        ),
      },
    },
  },
  acadia: {
    id: "acadia",
    title: "Acadia Hospital",
    description:
      "Electroconvulsive Therapy (ECT) Anesthesia Guidelines and Standards.",
    icon: <Brain className="w-5 h-5" />,
    features: {
      eval: {
        title: "Pre-Op & Principles",
        subtitle: "Principles, Eval, High-Risk",
        icon: <ClipboardCheck className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Guiding Principles"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Airway and oxygenation take precedence over seizure duration.
                </li>
                <li>
                  ECT patients are physiologically vulnerable. Hypoxia is
                  predictable and preventable.
                </li>
                <li>Early intervention is preferable to reactive rescue.</li>
              </ul>
            </Section>
            <Section
              title="Required Assessment"
              icon={<CheckCircle2 className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <MedTable
                headers={["Category", "Focus Areas"]}
                rows={[
                  [
                    "Airway",
                    "Mallampati, dentition, history of difficult mask ventilation, OSA risk.",
                  ],
                  [
                    "Cardiopulmonary",
                    "Baseline O2, cardiac disease, arrhythmias, pulmonary disease.",
                  ],
                  [
                    "Medications",
                    "Benzodiazepines, Anticonvulsants, Lithium, Beta-blockers.",
                  ],
                  [
                    "History",
                    "Prior ECT anesthetic history, prolonged recovery, hemodynamic instability.",
                  ],
                ]}
              />
              <WarningBox text="High-Risk Features: Obesity/OSA, Chronic lung disease, Poor pulmonary reserve, Advanced age, Repeated ECT sessions. Require heightened vigilance!" />
            </Section>
          </>
        ),
      },
      airway: {
        title: "Airway & Induction",
        subtitle: "PreOx, Masking, Paralysis",
        icon: <Wind className="w-6 h-6" />,
        color: "bg-sky-100 text-sky-700 border-sky-300",
        content: (
          <>
            <Section
              title="Oxygenation & Preoxygenation"
              icon={<Wind className="w-5 h-5" />}
              colorTheme="sky"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Core Standard:</strong> 100% oxygen via tight-fitting
                  face mask. Minimum 3 minutes of tidal breathing OR 8 vital
                  capacity breaths.
                </li>
                <li>
                  <strong>Low Reserve Patients:</strong> Receive O2 via simple
                  face mask at 6L/min upon entering the room to lengthen
                  preoxygenation time.
                </li>
                <li>
                  <strong>Peri-Seizure:</strong> Mask ventilation initiated
                  immediately following induction for vulnerable populations.
                  Healthy patients may hold until motor seizure is complete.
                </li>
              </ul>
              <WarningBox text="Passive oxygen delivery without airway support is not sufficient during seizure activity. Never delay mask ventilation until desaturation occurs." />
            </Section>
            <Section
              title="Induction & Paralysis"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Agents:</strong> Methohexital or Etomidate.
                </li>
                <li>
                  <strong>Paralytic:</strong> Succinylcholine is standard.
                  (Rocuronium + Sugammadex if contraindicated).
                </li>
                <li>
                  Loss of consciousness must be confirmed prior to neuromuscular
                  blockade.
                </li>
              </ul>
            </Section>
            <SummaryInfographic
              steps={[
                {
                  icon: <Wind className="w-6 h-6" />,
                  text: "Preoxygenate",
                  subtext: "100% O2 for 3 mins",
                  color: "bg-sky-100 text-sky-600",
                },
                {
                  icon: <Syringe className="w-6 h-6" />,
                  text: "Induce & Paralyze",
                  subtext: "Confirm LOC first",
                  color: "bg-indigo-100 text-indigo-600",
                },
                {
                  icon: <Activity className="w-6 h-6" />,
                  text: "Mask Vent",
                  subtext: "Immediate if vulnerable",
                  color: "bg-teal-100 text-teal-600",
                },
              ]}
            />
          </>
        ),
      },
      hemodynamics: {
        title: "Hemodynamics & QA",
        subtitle: "Autonomic response & Triggers",
        icon: <HeartPulse className="w-6 h-6" />,
        color: "bg-rose-100 text-rose-700 border-rose-300",
        content: (
          <>
            <Section
              title="Hemodynamics & Special Populations"
              icon={<HeartPulse className="w-5 h-5" />}
              colorTheme="rose"
            >
              <p className="text-sm text-slate-700 mb-2">
                <strong>Predictable Response:</strong> Initial parasympathetic
                activity (bradycardia/asystole) followed by a sympathetic surge
                (hypertension/tachycardia).
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Elderly:</strong> Reduced reserve, increased
                  sensitivity. Titrate conservatively.
                </li>
                <li>
                  <strong>Obese / OSA:</strong> Higher risk of rapid desat.
                  Early use of airway adjuncts.
                </li>
                <li>
                  <strong>Pulmonary Disease:</strong> Lower threshold for
                  prolonged post-seizure O2 support. Vigilance for negative
                  pressure pulmonary edema.
                </li>
              </ul>
            </Section>
            <Section
              title="QA & Case Review Triggers"
              icon={<ShieldAlert className="w-5 h-5" />}
              colorTheme="amber"
            >
              <p className="text-sm text-slate-700 mb-2">
                The following events should prompt review for quality
                improvement:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 font-medium">
                <li>Oxygen saturation &lt; 90%</li>
                <li>
                  Difficult or failed mask ventilation / unplanned escalation
                </li>
                <li>Hemodynamic instability requiring intervention</li>
                <li>
                  Transfer to higher level of care or suspected aspiration
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      checklist: {
        title: "Safety Checklist",
        subtitle: "Quick Reference Guide",
        icon: <CheckSquare className="w-6 h-6" />,
        color: "bg-emerald-100 text-emerald-700 border-emerald-300",
        content: (
          <>
            <Section
              title="ECT Anesthesia Safety Checklist"
              icon={<CheckSquare className="w-5 h-5" />}
              colorTheme="teal"
            >
              <div className="space-y-4">
                <InfoGraphicStep
                  number="1"
                  title="Before Induction"
                  color="bg-teal-400"
                  text="NPO verified, Airway assessed, ASA monitors applied, Airway equipment ready, Preox initiated."
                />
                <InfoGraphicStep
                  number="2"
                  title="During Induction & Seizure"
                  color="bg-teal-500"
                  text="LOC confirmed, Paralytic given. Airway patency actively maintained, O2 continued, SpO2 monitored."
                />
                <InfoGraphicStep
                  number="3"
                  title="Post-Seizure & Recovery"
                  color="bg-teal-600"
                  text="100% O2 continued. Airway supported until spontaneous ventilation. Hemodynamics assessed. Oxygenation stable, reflexes intact."
                />
                <InfoGraphicStep
                  number="4"
                  title="Documentation"
                  color="bg-slate-500"
                  text="Pre and Post Evaluation Notes must be sent to the covering psychiatrist for co-signature."
                />
              </div>
            </Section>
          </>
        ),
      },
      operations: {
        title: "Operations & Logistics",
        subtitle: "MH Rescue, Pharmacy, Contacts",
        icon: <Building className="w-6 h-6" />,
        color: "bg-amber-100 text-amber-700 border-amber-300",
        content: (
          <>
            <Section
              title="Logistics & Contacts"
              icon={<Building className="w-5 h-5" />}
              colorTheme="slate"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 mb-4">
                <li>
                  <strong>Parking:</strong> Located at the rear of the hospital
                  (Employee Entrance).
                </li>
                <li>
                  <strong>Oxygen:</strong> Supplied by portable tanks only. All
                  tanks MUST be shut off at the end of each day.
                </li>
              </ul>
              <MedTable
                headers={["Role", "Name", "Contact"]}
                rows={[
                  ["Psychiatrist", "Tony Ng, MD", "(917) 579-5797"],
                  ["Nurse Manager", "Megan Dube, RN", "(207) 907-0917"],
                  ["Admin Secretary", "Ida Reville", "(207) 974-9868"],
                ]}
              />
            </Section>
            <Section
              title="Pharmacy & MH Rescue"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="amber"
            >
              <WarningBox text="PHARMACY POLICY: No medications may be removed from Pyxis or drawn up until the patient has arrived on site AND is checked in." />
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm">
                  <strong className="block text-amber-900 border-b pb-1 mb-1">
                    Equipment Locations
                  </strong>
                  <p className="text-slate-700">
                    <strong>Bougie & Ambu Bag:</strong> Permanently attached to
                    anesthesia machine.
                    <br />
                    <strong>Airway Equip:</strong> ETT, stylet, blades stored in
                    Pyxis.
                    <br />
                    <strong>Code Cart:</strong> Just outside treatment room.
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm">
                  <strong className="block text-amber-900 border-b pb-1 mb-1">
                    MH Rescue Supplies
                  </strong>
                  <p className="text-slate-700">
                    <strong>Ryanodex & Cold IVF:</strong> Bottom drawer of
                    Pyxis.
                    <br />
                    <strong>Insulin:</strong> Mini-refrigerator behind Pyxis
                    (Call Pharmacy to deliver immediately!).
                  </p>
                </div>
              </div>
            </Section>
          </>
        ),
      },
    },
  },
  mainecoast: {
    id: "mainecoast",
    title: "Maine Coast",
    description:
      "Surgical guidelines for General, Orthopedics, OBGYN, Urology, and ENT.",
    icon: <Activity className="w-5 h-5" />,
    features: {
      general: {
        title: "General Surgery",
        subtitle: "PreOp & Surgeon Prefs",
        icon: <Users className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Typical Pre-Op Orders"
              icon={<Info className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Acetaminophen:</strong> 15 mg/kg up to a maximum of 1
                  gram
                </li>
                <li>
                  <strong>Famotidine:</strong> 20 mg
                </li>
                <li>
                  <strong>Scopolamine:</strong> Administer if patient is at high
                  risk for, or has history of, PONV
                </li>
                <li>
                  <strong>+/- Gabapentin:</strong> 300-500 mg
                </li>
              </ul>
            </Section>

            <Section
              title="Dr. Kairys Preferences"
              icon={<Briefcase className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Open Hernia:</strong> Typically managed under deep
                  MAC. For inguinal hernia, Exparel is utilized (eliminates need
                  for block).
                </li>
                <li>
                  <strong>Ex-Laps / Bowel:</strong> Prefers an ESP block over
                  thoracic epidural (easier post-op management).
                </li>
                <li>
                  <strong>ESP Block Details:</strong> High volume (20-30ml
                  bilaterally) of dilute 0.25% Bupivacaine or Ropivacaine at
                  T6-T10. Spreads ~3 dermatomes. Perform sitting pre-op or
                  lateral post-induction.
                </li>
                <li>
                  <strong>Endoscopies:</strong> Works efficiently. Alternates
                  two rooms. Keep rooms running quickly. Straight propofol
                  preferred to decrease recovery time.
                </li>
              </ul>
            </Section>

            <Section
              title="Dr. Jacobus Preferences"
              icon={<Briefcase className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Lap Hernia:</strong> Prefers GA with ETT.
                </li>
                <li>
                  <strong>Major Abdominal:</strong> Typically receive an ESP
                  block.
                </li>
                <li>
                  <strong>Endoscopy:</strong> Usually utilizes a single room.
                  Fewer cases and longer turnover. Limit narcotic/benzo use to
                  promote timely PACU discharge.
                </li>
                <li>
                  <strong>Breast Surgeries:</strong> PECs I/II block + Deep MAC.
                </li>
              </ul>
            </Section>

            <Section
              title="Dr. Harmon Preferences"
              icon={<Briefcase className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Endoscopy:</strong> Low volume (3-4 cases). Finishes
                  before 11:00 AM. Arrives early and ready to begin by ~7:15 AM.
                  Be ready to start early.
                </li>
                <li>
                  <strong>Open Hernia:</strong> Managed with Deep MAC.
                </li>
                <li>Rarely schedules cases that require GA.</li>
              </ul>
            </Section>
          </>
        ),
      },
      urology: {
        title: "Urology",
        subtitle: "Medications & Dr. Tabatabaei",
        icon: <Settings className="w-6 h-6" />,
        color: "bg-slate-100 text-slate-700 border-slate-300",
        content: (
          <>
            <Section
              title="Pre-Op Medications"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>Acetaminophen</li>
                <li>Famotidine (unless patient already taking PPI)</li>
                <li>Scopolamine (for high PONV risk or history)</li>
                <li>
                  Gabapentin (Optional, but Dr. Dunipace frequently orders this)
                </li>
              </ul>
            </Section>
            <Section
              title="Dr. Tabatabaei (Dr. Taba)"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="slate"
            >
              <p className="text-sm text-slate-700 mb-2">
                Currently the sole urologist in the area. Significant case
                backlog and increased OR time. Often flip room on Wednesdays.
                Efficient turnover is essential.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Anesthesia:</strong> Requests GA for all procedures
                  (LMA usually sufficient).
                </li>
                <li>
                  <strong>Movement:</strong> Some providers use deep MAC/TIVA
                  with LMA, but he{" "}
                  <span className="font-bold text-red-600">
                    DOES NOT tolerate any movement
                  </span>
                  . Keep this in mind.
                </li>
                <li>
                  <strong>Respirations:</strong> Often wants breath holds for
                  laser lithotripsy. Make sure you have control of respirations.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      ortho: {
        title: "Orthopedic Surgery",
        subtitle: "Total Joints & Trauma",
        icon: <Bone className="w-6 h-6" />,
        color: "bg-teal-100 text-teal-700 border-teal-300",
        content: (
          <>
            <Section
              title="Total Joints (Copithorne & Duffey)"
              icon={<Bone className="w-5 h-5" />}
              colorTheme="teal"
            >
              <p className="text-sm text-slate-700 font-bold mb-2">
                Pre-op Orders:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 mb-4">
                <li>1000 mg IV acetaminophen</li>
                <li>20 mg IV famotidine</li>
                <li>Scopolamine (if high risk for PONV)</li>
              </ul>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
                <strong className="text-slate-900 block mb-1">
                  TXA Guidelines
                </strong>
                <p className="text-sm text-slate-700">
                  Ordered by surgeon, administered by pre-op nurse.{" "}
                  <strong>
                    Anesthesia repeats the TXA dose when closing the joint
                    capsule.
                  </strong>
                </p>
                <ul className="list-disc pl-5 mt-1 text-sm text-slate-700">
                  <li>
                    <strong>Dr. Duffey:</strong> Standard 1000 mg dose.
                  </li>
                  <li>
                    <strong>Dr. Copithorne:</strong> Weight-based formula (Check
                    MAR for his pre-op dose, repeat that exact dose).
                  </li>
                </ul>
                <p className="text-xs text-slate-500 mt-1">
                  TXA is loaded into OR Pyxis in room 4 and Core Pyxis.
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500 mb-4">
                <strong className="text-red-900 block mb-1">
                  RECK Solution & Block Contraindication
                </strong>
                <p className="text-sm text-red-800">
                  Both surgeons inject RECK solution (30ml mix of ropivacaine,
                  epi, clonidine, ketorolac) into capsule.{" "}
                  <strong>This precludes a peripheral nerve block</strong> due
                  to cumulative ropivacaine dose (~125mg). If a pre-op block
                  (PENG/Fascia Iliaca) is indicated for pain control,
                  communicate with surgeon so RECK is NOT used concurrently.
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <strong className="text-blue-900 block mb-1">
                  Precedex Spinals (Preferred for Totals)
                </strong>
                <ul className="list-disc pl-5 text-sm text-blue-800">
                  <li>
                    Standard technique: Intrathecal precedex with hyperbaric
                    0.75% Marcaine.
                  </li>
                  <li>
                    <strong>Dose:</strong> 0.6 - 1.2 ml of 0.75% Marcaine + 5 -
                    6 mcg of Precedex.
                  </li>
                  <li>
                    Doses above 1.2ml Marcaine and 6mcg Precedex are discouraged
                    (risk of prolonged motor block). 0.8ml + 6mcg is adequate
                    for most.
                  </li>
                  <li>
                    Benefit: Analgesia comparable to intrathecal narcotics,
                    without pruritus.
                  </li>
                </ul>
              </div>
            </Section>

            <Section
              title="Orthopedic Trauma Blocks"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="amber"
            >
              <p className="text-sm text-slate-700 mb-2">
                Most trauma cases managed with peripheral nerve block + deep
                MAC. Toradol and dexamethasone OK if clinically indicated.
              </p>
              <MedTable
                headers={["Surgical Procedure", "Preferred Block"]}
                rows={[
                  [
                    "Clavicle",
                    "Superficial Cervical Plexus (w/ Interscalene for shoulder)",
                  ],
                  ["Shoulder / Prox Humerus", "Interscalene Brachial Plexus"],
                  ["Arm (below shoulder)", "Supraclavicular"],
                  ["Below Elbow", "Axillary"],
                  ["Femoral Neck / Hemi / THR", "PENG Block / Fascia Iliaca"],
                  [
                    "Anterior Knee / Patella / Quad Tendon",
                    "Femoral (AVOID for Total Knees - quad weakness)",
                  ],
                  [
                    "Foot / Lateral Ankle",
                    "Popliteal Sciatic (+ Adductor for total ankle)",
                  ],
                  ["Anterior Knee", "Adductor Canal"],
                ]}
              />
              <p className="text-xs text-slate-500 mt-2 italic">
                *IPACK or genicular nerve blocks are generally NOT performed
                (intracapsular RECK preferred). Always consult surgeon regarding
                block selection.
              </p>
            </Section>
          </>
        ),
      },
      ent_peds: {
        title: "ENT & Pediatrics",
        subtitle: "Dr. Patrick & Dr. Fraley",
        icon: <Baby className="w-6 h-6" />,
        color: "bg-purple-100 text-purple-700 border-purple-300",
        content: (
          <>
            <Section
              title="ENT (Dr. Patrick)"
              icon={<Wind className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <p className="text-sm text-slate-700 mb-2">
                Collaborative and communicative regarding case-specific needs.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Prefers <strong>10 mg dexamethasone</strong> for all airway,
                  sinus, and tonsil procedures.
                </li>
                <li>
                  Requests <strong>14-16 French OG tube</strong> after
                  tonsil/sinus for gastric decompression.
                </li>
                <li>Keep FiO2 &lt; 30% for airway and tonsil cases.</li>
                <li>
                  <strong>Laryngeal cases:</strong> Use large glidescope so he
                  can view glottic opening during intubation.
                </li>
                <li>
                  <strong>Difficult Airway (Trach/Subglottic):</strong> Setup
                  large glidescope + disposable fiberoptic. Ensure trach tray on
                  field.
                </li>
              </ul>
            </Section>
            <Section
              title="Pediatric Cases (Dr. Fraley)"
              icon={<Baby className="w-5 h-5" />}
              colorTheme="pink"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Under 6 years: Inhalational (gas) induction is standard.
                </li>
                <li>
                  Dr. Fraley often invites parent to accompany child to OR. Oral
                  versed not routinely administered unless highly anxious.
                </li>
                <li>
                  If CRNA prefers no parent or wants oral versed, discuss with
                  Dr. Fraley well in advance for consistency.
                </li>
                <li>Pediatric cart prepared in room by anesthesia techs.</li>
              </ul>
            </Section>
          </>
        ),
      },
      obgyn: {
        title: "OBGYN & Epidurals",
        subtitle: "Mercado, Culver, Wesley",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-pink-100 text-pink-700 border-pink-300",
        content: (
          <>
            <Section
              title="Medications & Procedures"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="pink"
            >
              <p className="text-sm text-slate-700 mb-2">
                Primary surgeons: Dr. Mercado, Dr. Culver, Dr. Wesley
                (C-sections as needed, elective Mon/Wed).
              </p>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-4 text-sm text-slate-700">
                <strong>Pre-Op:</strong> 1000mg IV acetaminophen, 20mg IV
                famotidine, Scopolamine patch. Gabapentin for larger procedures
                (hysterectomies).
                <br />
                <strong>Post-Op:</strong> 15-30mg Toradol.
              </div>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Hysteroscopies:</strong> Heavy MAC or GA with LMA.
                </li>
                <li>
                  <strong>Vaginal Hysterectomy:</strong> GETA + pre-induction
                  low-dose saddle block (0.3-0.5 ml 0.75% bupivacaine + 5mcg
                  precedex, w/ or w/o fentanyl). Keep patient upright 3-5 mins
                  post-injection. Covers vaginal incision pain (TAP/ESP don't
                  cover this effectively).
                </li>
                <li>
                  <strong>Total Abdominal Hysterectomy:</strong> ESP block.
                </li>
                <li>
                  <strong>C-Sections (ERAC):</strong> Famotidine pre-op. Spinal:
                  1-1.2 ml 0.75% bupivacaine + 5-6mcg precedex. Intra-op:
                  Decadron, Zofran, Vasopressors. IM hydroxyzine/ephedrine (25mg
                  each) effective for nausea. Oxytocin 30mg/500ml infusion (10mg
                  vials in Pyxis). Methergine/Hemabate in core Pyxis. Circulator
                  documents QBL (Do not document EBL). Post-op: IV Tylenol &
                  Toradol.
                </li>
              </ul>
            </Section>
            <Section
              title="Epidural Analgesia"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="purple"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Epidural cart in L&D med room (contains all supplies and
                  consent forms).
                </li>
                <li>
                  <strong className="text-red-600">
                    L&D Pyxis only has 2% Lidocaine.
                  </strong>{" "}
                  Obtain Bupivacaine for bolusing from the OR.
                </li>
                <li>
                  Pre-anesthesia evaluation and epidural placement note must be
                  documented (as at EMMC).
                </li>
                <li>
                  Order Epidural Analgesia for Labor power plan (select PCEA
                  option).
                </li>
                <li>
                  RN initiates infusion at 10 ml/hr (PCEA lockout settings) and
                  will discontinue/remove post-delivery.
                </li>
                <li>
                  CRNA does not need to remain in-house, but must be within
                  20-min physical response time and immediately available by
                  phone for troubleshooting.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
    },
  },
  maineeye: {
    id: "maineeye",
    title: "Maine Eye Center",
    description:
      "Ophthalmology anesthesia workflows, block techniques, and MAC/GA exclusion criteria.",
    icon: <Eye className="w-5 h-5" />,
    features: {
      facility: {
        title: "Facility & Workflow",
        subtitle: "ORs, Narcotics, Basics",
        icon: <Building className="w-6 h-6" />,
        color: "bg-slate-100 text-slate-700 border-slate-300",
        content: (
          <>
            <Section
              title="Location & Logistics"
              icon={<MapPin className="w-5 h-5" />}
              colorTheme="slate"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Maine Eye Surgery Center:</strong> 161 Marginal Way,
                  Portland Maine, 04101 (207-774-8277).
                </li>
                <li>
                  Employee parking behind building. Get badge from front desk.
                  Locker rooms across main hall.
                </li>
                <li>
                  4 Room OR (currently using 3). Drager anesthesia machines.
                  ~5000 cases/year.
                </li>
                <li>
                  Scheduled Monday &ndash; Thursday, 0730-1630. 30 minute lunch
                  built in.
                </li>
              </ul>
            </Section>
            <Section
              title="Morning Workflow & Narcotics"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Assignments on PACU board. Patient demographic sheets in file
                  holder on PACU support beam (fax with billing forms).
                </li>
                <li>
                  <strong>Narcotics:</strong> OR nurse asks what you want for
                  the day (ask for a little more than needed). Sign out in drug
                  log. You get a box + key.
                </li>
                <li>
                  Waste narcotics in attached container on bluebell with OR
                  nurse. Reconcile count at end of day and return key/box.
                </li>
              </ul>
            </Section>
            <Section
              title="Emergency Supplies"
              icon={<ShieldAlert className="w-5 h-5" />}
              colorTheme="rose"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  <strong>Code & MH Carts:</strong> Across from Room 1 / PACU.
                </li>
                <li>
                  <strong>Video Laryngoscope:</strong> Across from Room 1.
                </li>
                <li>
                  <strong>Lipids:</strong> Med Room PACU.
                </li>
                <li>
                  <strong>Succinylcholine / Zemuron:</strong> Workroom
                  Refrigerator near back office.
                </li>
                <li>
                  <strong>Ambu Bags:</strong> Back of machines.{" "}
                  <strong>Crisis Manual:</strong> Top of machine.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      blocks: {
        title: "Eye Blocks",
        subtitle: "Sub-tenon & Retrobulbar",
        icon: <Syringe className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <EyeAnatomyDiagram className="my-6" />

            <Section
              title="Sub-tenon Blocks"
              icon={<Eye className="w-5 h-5" />}
              colorTheme="blue"
            >
              <p className="text-sm text-slate-700 mb-2">
                Done AFTER draping. Frequently used for less invasive retina
                cases (Dr. Moore). Don't usually need extra sedation over what
                is given for case.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>50mcg Fentanyl + 1mg Versed upon entering room.</li>
                <li>
                  Tell patient they will feel 5-10 secs pressure then eye will
                  be numb.
                </li>
                <li>
                  If not sedated enough, additional Fentanyl/Versed after
                  draping prior to block. Top off as needed.
                </li>
              </ul>
            </Section>
            <Section
              title="Retrobulbar Blocks"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <p className="text-sm text-slate-700 mb-2">
                Done BEFORE draping. Will say "RET" on schedule. Extremely rare
                risk of total spinal.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>1mg Versed upon entering. O2 via NC at 4L+.</li>
                <li>Mini Time Out.</li>
                <li>Propofol (usually 50-70mg) pushed right before block.</li>
                <li>
                  Staff gently holds patient's head and arms. Wait for patient
                  to begin breathing well and start to wake up before giving
                  further meds.
                </li>
              </ul>
            </Section>
            <Section
              title="Scleral Buckles / Bigger PPV Cases"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="rose"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>Follow Retrobulbar block above.</li>
                <li>Give Zofran 4mg, Decadron 4-8mg, Toradol 15-30mg.</li>
                <li>
                  ~30min period before PPV. Give rest of Versed and some
                  Fentanyl. Surgeons want pt semi-awake for PPV.
                </li>
                <li>
                  Give 25mcg Fentanyl every time pt moves/talks during this
                  period. When they laser (nearing end), give extra Fentanyl
                  (~50mcg).
                </li>
                <li>
                  Tightening buckle at end is painful. Have Fentanyl onboard
                  (some use Propofol, but pts tend to get disinhibited and move
                  more). Total Fent dose usually 150-300mcg.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      surgeons: {
        title: "Surgeon Preferences",
        subtitle: "Retina, Plastics, Cataracts",
        icon: <Users className="w-6 h-6" />,
        color: "bg-teal-100 text-teal-700 border-teal-300",
        content: (
          <>
            <Section
              title="Retina"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="teal"
            >
              <div className="space-y-3">
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm">
                  <strong>Dr. Moore:</strong> Dislikes propofol. Uses
                  Fent/Versed. Does Sub-tenon blocks. Fast PPV cases. Likes
                  patients fairly awake (will check and wake them up).
                </div>
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm">
                  <strong>Dr. Fowler:</strong> Good sedation during block helps.
                  Propofol ok for block. Longer cases. Toradol ok.
                </div>
              </div>
            </Section>
            <Section
              title="Plastics"
              icon={<Stethoscope className="w-5 h-5" />}
              colorTheme="amber"
            >
              <div className="space-y-3 text-sm text-slate-700">
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm">
                  <strong>Dr. Wajda & Dr. Larochelle:</strong> Extremely
                  consistent. First thing: O2 4-6L, 1mg Versed. Marks patient,
                  then times out.
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      Push Propofol 50-100mg for block. Staff holds patient.
                      Patient sneezes/moves during local (they don't care).
                    </li>
                    <li>
                      Wait for pt to breathe well. Start Propofol gtt @
                      20mcg/kg/min.
                    </li>
                    <li>25mcg Fentanyl boluses if patient moves or talks.</li>
                    <li>
                      Shut off O2 during cautery. Shut off Propofol when moving
                      to sew second side.
                    </li>
                    <li>
                      If they want pt to wake up intraop (Larochelle checks
                      repair), they will tell you in advance. Give very little
                      sedation after blocks for these.
                    </li>
                  </ul>
                </div>
              </div>
            </Section>
            <Section
              title="Cataracts"
              icon={<Eye className="w-5 h-5" />}
              colorTheme="sky"
            >
              <p className="text-sm text-slate-700 mb-2">
                Conscious sedation (Versed 2mg +/- Fentanyl 25mcg increments
                until pt is where wanted. Many just use Versed).
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Dr. Bozorg (6-10m):</strong> Yamane combo cases with
                  Moore (he does sub-tenons block, PPV, then she does cataract).
                </li>
                <li>
                  <strong>Dr. Cady (8-12m):</strong> Glaucoma surgeries combined
                  (doesn't add much time).
                </li>
                <li>
                  <strong>Dr. Libby (10-15m):</strong> May take a while to get
                  into room, less production pressure. Retiring Dec 2025.
                </li>
                <li>
                  <strong>Dr. Larochelle (10-15m):</strong> New Oct 2025.
                  Rotates cataract days with plastic days.
                </li>
                <li>
                  <strong>Dr. Hahn (10-15m):</strong> New Nov 2025. Prefers
                  minimal sedation. Adv anterior chamber surgeries. Some surgery
                  under local w/o anesthesia involvement. Occasional blocks.
                  Rare GA.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      exclusion: {
        title: "Exclusion Criteria",
        subtitle: "MAC and GA Restrictions",
        icon: <ShieldAlert className="w-6 h-6" />,
        color: "bg-red-100 text-red-700 border-red-300",
        content: (
          <>
            <p className="text-sm text-slate-700 mb-4">
              Pre Op clinic will send certain patient charts for anesthesia
              review. These are in{" "}
              <strong>orange charts on the front desk</strong>. Return them
              ASAP.
            </p>

            <Section
              title="MAC Exclusion Criteria"
              icon={<AlertCircle className="w-5 h-5" />}
              colorTheme="red"
            >
              <MedTable
                headers={["Category", "Criteria for MAC Exclusion"]}
                rows={[
                  [
                    "Constitutional",
                    "Age < 12. BMI > 55 or Weight > 500 lbs. Inability to lie flat. Silicone allergy. Cannabis use day of surgery.",
                  ],
                  [
                    "Cardiovascular",
                    "CHF exacerbation < 30 days. Symptomatic arrhythmia. Unstable angina. AICD with planned monopolar electrocautery. Uncontrolled HTN. MI or PCI < 30 days. DVT/thrombus < 30 days. Cardiac Ablation < 30 days. Pacemaker/ICD implant < 30 days.",
                  ],
                  [
                    "Respiratory",
                    "Active respiratory distress. Active URI (COPD exac, pneumonia, fever, productive cough). PE < 3 months.",
                  ],
                  [
                    "Renal",
                    "Maintenance dialysis < 8 hours or > 48 hours preoperatively. Surgery day after dialysis is preferred.",
                  ],
                  [
                    "Diabetes",
                    "Uncontrolled Diabetes (Notify Anesthesia if BG > 300 DOS. Treatment determined individually).",
                  ],
                  [
                    "Neurological",
                    "CVA/TIA < 3 months. Concussion < 30 days. Seizure disorder unoptimized/noncompliant. Severe dementia/confusion (inability to cooperate).",
                  ],
                ]}
              />
            </Section>

            <Section
              title="General Anesthesia Exclusion Criteria"
              icon={<AlertCircle className="w-5 h-5" />}
              colorTheme="rose"
            >
              <MedTable
                headers={["Category", "Criteria for GA Exclusion"]}
                rows={[
                  [
                    "Constitutional",
                    "Any patient excluded from MAC anesthesia. Age > 95. Personal or 1st degree relative history of Malignant Hyperthermia.",
                  ],
                  [
                    "Cardiovascular",
                    "Ejection Fraction (EF) < 30%. Severe Aortic Stenosis. AAA or TAA > 5 centimeters.",
                  ],
                  [
                    "Respiratory",
                    "Chronic home oxygen use. Sleep Apnea non-compliant with treatments (unless anes consult/exam preop).",
                  ],
                  [
                    "Renal / Diabetes",
                    "Dialysis patients are excluded. Uncontrolled Diabetes (Notify if BG > 300).",
                  ],
                ]}
              />
            </Section>

            <Section
              title="Anesthesia Review Triggers"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="amber"
            >
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>BMI &gt; 50 or Stature under 147cm (4'10" - dwarfism).</li>
                <li>
                  Recent MI or CABG (&lt; 6 months). Seizure or Concussion (&lt;
                  3 months).
                </li>
                <li>
                  Cardiac Intervention: non-DES stents (1-3 months prior), Drug
                  eluting stents (1-6 months prior).
                </li>
                <li>S/P Esophagectomy (likely restrictions lying flat).</li>
                <li>
                  Major surgery &lt; 1 month prior. Head/Neck surgery or
                  radiation. History of difficult airway.
                </li>
                <li>
                  Personal or 1st degree relative history of MH (MAC only).
                  Personal history of serious anes complications.
                </li>
                <li>
                  OSA noncompliant with treatment. Phentermine or Amphetamine
                  use prior to MAC procedures.
                </li>
              </ul>
            </Section>

            <SummaryInfographic
              title="Pre-Op Decision Tree"
              steps={[
                {
                  icon: <Activity className="w-6 h-6" />,
                  text: "Recent Event?",
                  subtext: "Further symptoms = Delay. No symptoms = Proceed.",
                  color: "bg-blue-100 text-blue-600",
                },
                {
                  icon: <HeartPulse className="w-6 h-6" />,
                  text: "Cardiac Workup?",
                  subtext: "Positive = Clearance/Delay. Negative = Proceed.",
                  color: "bg-amber-100 text-amber-600",
                },
                {
                  icon: <CheckCircle2 className="w-6 h-6" />,
                  text: "Testing Results",
                  subtext: "Negative = Proceed. Pos/Pending = Clearance.",
                  color: "bg-emerald-100 text-emerald-600",
                },
              ]}
            />
          </>
        ),
      },
      billing: {
        title: "Submitting Paperwork",
        subtitle: "Billing & Copier Instructions",
        icon: <Printer className="w-6 h-6" />,
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
        content: (
          <>
            <Section
              title="Photocopier / Scanning Steps"
              icon={<Printer className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <div className="space-y-4">
                <InfoGraphicStep
                  number="1"
                  title="Scan Document"
                  color="bg-indigo-400"
                  text="Use the photocopier on the left in the back office beyond the workroom. Select 'Address Book', then select 'Advocate RCM' and scan."
                />
                <InfoGraphicStep
                  number="2"
                  title="Move to Computer"
                  color="bg-indigo-500"
                  text="Move to the computer on the other wall in the same room. Log in with User: Exam, Password: MaineEye!"
                />
                <InfoGraphicStep
                  number="3"
                  title="Open Advocate RCM"
                  color="bg-indigo-600"
                  text="Select the AdvocateRCM icon in the middle of the screen to open the transfer app."
                />
                <InfoGraphicStep
                  number="4"
                  title="Transfer Files"
                  color="bg-indigo-700"
                  text="Your scanned file will be in the left side of this app. Drag and drop all files from the left side to the right side."
                />
                <InfoGraphicStep
                  number="5"
                  title="Cleanup"
                  color="bg-rose-500"
                  text="Delete all files from the left side before closing the program. Place your physical paperwork on the top shelf of the bookshelf to the right of the computer."
                />
              </div>
            </Section>

            <Section
              title="Required Forms Reference"
              icon={<FileSignature className="w-5 h-5" />}
              colorTheme="slate"
            >
              <FormImageGallery />
            </Section>
          </>
        ),
      },
    },
  },
  pvh: {
    id: "pvh",
    title: "PVH Guidelines",
    description:
      "Guidance for General surgery, Urology, Podiatry constraints, and Nerve Block locations.",
    icon: <Building className="w-5 h-5" />,
    features: {
      gensurg: {
        title: "General & Endo",
        subtitle: "Deyo & Berberian",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <p className="text-sm text-slate-700 italic mb-4">
              * The following guidelines are designed to assist our PVH team in
              guiding their anesthetic plan and are not considered strict
              policy.
            </p>
            <Section
              title="General Surgery"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="blue"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Laparoscopic Hill:</strong> Lighted bougie is used,
                  will be provided for you in the OR. OR team will communicate
                  when to pass/retract the lighted bougie.
                </li>
                <li>
                  <strong>Open Umbilical Hernia:</strong> Dr. Deyo prefers
                  General (most use LMA), however MAC is an option if needed.
                  Make sure to discuss with surgeon before case start.
                </li>
              </ul>
            </Section>
            <Section
              title="Endoscopy Times"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <MedTable
                headers={["Surgeon", "Colonoscopy", "EGD"]}
                rows={[
                  ["Dr. Deyo", "45 mins - 1 hour", "30 - 45 mins"],
                  ["Dr. Berberian", "15 - 20 mins", "5 - 10 mins"],
                ]}
              />
            </Section>
          </>
        ),
      },
      podiatry: {
        title: "Podiatry",
        subtitle: "Constraints & Solutions",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-red-100 text-red-700 border-red-300",
        content: (
          <>
            <Section
              title="MPMA Bylaws Requirement"
              icon={<AlertCircle className="w-5 h-5" />}
              colorTheme="red"
            >
              <WarningBox text="Due to Maine Podiatric Medical Association (MPMA) bylaws, we CANNOT perform a general anesthetic with podiatry as our FIRST LINE plan without having another physician sign our anesthesia record (i.e. Dr. Deyo)." />
              <p className="text-sm text-slate-700 mt-3">
                Dr. Deyo has been willing to do this for us in the past, so the
                option is there if absolutely needed.
              </p>
            </Section>
            <Section
              title="The Spinal Solution (Mepivacaine)"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="teal"
            >
              <p className="text-sm text-slate-700 mb-2">
                Because of the above restrictions,{" "}
                <strong>2% mepivacaine</strong> has been added to our formulary
                for spinal anesthesia.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>
                  Consider using this as an option for podiatry cases (or any
                  case) in which a MAC is less than ideal.
                </li>
              </ul>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 mt-3 text-sm text-slate-700">
                <strong className="block text-slate-900 border-b pb-1 mb-1">
                  Clinical Example: Dr. O'Brien
                </strong>
                <p>
                  Dr. O'Brien prefers his Achilles Repair cases to be prone. We
                  prefer MAC cases to be supine or lateral, but never prone.
                  Going forward, <strong>spinal anesthesia</strong> should be
                  utilized for these cases.
                </p>
              </div>
            </Section>
          </>
        ),
      },
      blocks_uro_ortho: {
        title: "Blocks, Uro, Ortho",
        subtitle: "Kamra, Linehann & Logistics",
        icon: <Syringe className="w-6 h-6" />,
        color: "bg-emerald-100 text-emerald-700 border-emerald-300",
        content: (
          <>
            <Section
              title="Urology & Orthopedics"
              icon={<Users className="w-5 h-5" />}
              colorTheme="emerald"
            >
              <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <strong className="block text-emerald-900 border-b pb-1 mb-1">
                    Dr. Kamra (Urology)
                  </strong>
                  <p>
                    Will let you know what he needs DOS. He has always been
                    willing to work with a MAC unless paralysis is needed.
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded border border-slate-200">
                  <strong className="block text-emerald-900 border-b pb-1 mb-1">
                    Dr. Linehann (Orthopedics)
                  </strong>
                  <p>
                    Expected to have cases beginning in Jan/Feb. While it is
                    unclear exactly what types of orthopedic cases she will be
                    bringing, we are a full-service nerve block center.{" "}
                    <strong>
                      Be prepared to block anything that needs to be blocked.
                    </strong>
                  </p>
                </div>
              </div>
            </Section>
            <Section
              title="Nerve Block Logistics"
              icon={<MapPin className="w-5 h-5" />}
              colorTheme="teal"
            >
              <p className="text-sm text-slate-700 mb-4">
                Nerve blocks can be utilized for surgical cases as well as in
                the ED if needed. Equipment is dispersed in specific locations:
              </p>
              <div className="space-y-3">
                <InfoGraphicStep
                  number="1"
                  title="Block Box"
                  color="bg-teal-400"
                  text="Lives in the 'anesthesia office' (Dr. Deyo's dictation room)."
                />
                <InfoGraphicStep
                  number="2"
                  title="Ultrasound"
                  color="bg-teal-500"
                  text="Lives in Sue's office."
                />
                <InfoGraphicStep
                  number="3"
                  title="iPad (For US Connect)"
                  color="bg-teal-600"
                  text="Lives in the 'ICU'."
                />
              </div>
            </Section>
          </>
        ),
      },
    },
  },
  svh: {
    id: "svh",
    title: "SVH Guidelines",
    description:
      "Surgeon-specific preferences for Dr. Gibbs, Dr. Jett, and Podiatry.",
    icon: <Stethoscope className="w-5 h-5" />,
    features: {
      gibbs: {
        title: "Dr. Gibbs (General)",
        subtitle: "Lap Chole & Hernias",
        icon: <Stethoscope className="w-6 h-6" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
        content: (
          <>
            <Section
              title="Anesthesia Preferences"
              icon={<Info className="w-5 h-5" />}
              colorTheme="blue"
            >
              <WarningBox text="NO Toradol for his patients." />
              <ul className="list-disc pl-5 space-y-2 mt-3 text-sm text-slate-700">
                <li>General Anesthesia for most cases.</li>
                <li>
                  <strong>Lap Chole:</strong> Benefits from sub costal tap and
                  rectus sheath blocks.
                </li>
                <li>
                  <strong>Hernia Repairs:</strong> Open, larger than average
                  incision. Benefit from blocks.
                </li>
                <li>
                  Dr. Gibbs is fine with blocks as long as you are quick with
                  it.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      jett_knee: {
        title: "Dr. Jett (Knees)",
        subtitle: "Total Knees & Scopes",
        icon: <Bone className="w-6 h-6" />,
        color: "bg-teal-100 text-teal-700 border-teal-300",
        content: (
          <>
            <Section
              title="Total Knee Guidelines"
              icon={<Bone className="w-5 h-5" />}
              colorTheme="teal"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Blocks:</strong> Spinal plus adductor canal (and
                  genicular, skip lateral inferior puncture site to prevent foot
                  drop).
                </li>
                <li>
                  <strong>Spinal Mix:</strong> Mepivacaine with Precedex.
                </li>
                <li>
                  <strong>Spinal Dose:</strong> 1.2-1.6 ml based upon pt height.
                  3-5 mcg of Precedex depending on expected duration.
                </li>
              </ul>
            </Section>
            <Section
              title="Knee Arthroscopy"
              icon={<Activity className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  <strong>Ideal Blocks:</strong> Adductor canal, geniculars, +
                  IPACK.
                </li>
                <li>
                  <strong>Constraint:</strong> If you can perform these in less
                  than 10 minutes.
                </li>
                <li>
                  <strong>Alternative:</strong> If not, adductor canal plus
                  surgeon local gets adequate coverage.
                </li>
              </ul>
            </Section>
          </>
        ),
      },
      jett_arm: {
        title: "Dr. Jett (Upper Ext)",
        subtitle: "Arm & Hand Surgery",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-indigo-100 text-indigo-700 border-indigo-300",
        content: (
          <>
            <Section
              title="Block Selection"
              icon={<Syringe className="w-5 h-5" />}
              colorTheme="indigo"
            >
              <p className="text-sm text-slate-700 mb-3">
                Typically, Dr. Jett will designate in his office note if he
                wants a block for the case or not.
              </p>
              <MedTable
                headers={["Block Type", "Considerations / Notes"]}
                rows={[
                  [
                    "Infraclavicular",
                    "Personal favorite for all of his hand, elbow, and wrist cases. Provides a dense block that sets up quickly.",
                  ],
                  [
                    "Supraclavicular",
                    "Will often not have enough coverage near the wrist for the carpal tunnel portion of carpal/cubital with a block.",
                  ],
                  [
                    "Axillary",
                    "If you are not using epi in ax blocks, make sure you're not near toxic dosages.",
                  ],
                ]}
              />
            </Section>
          </>
        ),
      },
      podiatry: {
        title: "Podiatry (Ankles)",
        subtitle: "Fullwood & Workflow",
        icon: <Activity className="w-6 h-6" />,
        color: "bg-purple-100 text-purple-700 border-purple-300",
        content: (
          <>
            <Section
              title="General Podiatry Considerations"
              icon={<Info className="w-5 h-5" />}
              colorTheme="purple"
            >
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                <li>
                  If a tourniquet is going to be on the thigh, there is{" "}
                  <strong>zero sense in performing an adductor canal.</strong>
                </li>
                <li>
                  There are many ways to time a femoral block that won't last
                  past surgical duration that will impair ambulation. However,
                  these patients are on crutches and non-weight bearing on the
                  surgical leg anyway.
                </li>
                <li>
                  Around the two-hour mark it will become extremely difficult to
                  keep a pt deep enough as a MAC with a thigh tourniquet and no
                  fem block.
                </li>
              </ul>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 mt-3 text-sm text-slate-700">
                <strong className="block text-purple-900 border-b pb-1 mb-1">
                  Fullwood Podiatry
                </strong>
                <p>
                  If a pt will benefit and anesthesia is safer, then the pt will
                  be getting a block. Fullwood has changed his mind hundreds of
                  times on what cases and patients need blocks.{" "}
                  <strong>Just be quick and safe.</strong>
                </p>
              </div>
            </Section>
            <Section
              title="Total Ankle Workflow"
              icon={<Clock className="w-5 h-5" />}
              colorTheme="rose"
            >
              <p className="text-sm text-slate-700 mb-3">
                2-4 hours surgical time. We perform a CSE with Mepivacaine and
                Precedex. (Feel free to use bupivacaine, as these pts are
                non-weight bearing after surgery).
              </p>
              <div className="space-y-4">
                <InfoGraphicStep
                  number="1"
                  title="Pre-Op (PACU)"
                  color="bg-rose-400"
                  text="Perform CSE in the PACU prior to going in the room. If you do all blocks then spinal upon entering the room, you are likely slowing the day down."
                />
                <InfoGraphicStep
                  number="2"
                  title="Spinal Dosing"
                  color="bg-rose-500"
                  text="1 mg 0.75% Bupivacaine with 5-7 mcg Precedex. This will give you pain control for typically 12 hours."
                />
                <InfoGraphicStep
                  number="3"
                  title="Post-Op Blocks"
                  color="bg-rose-600"
                  text="Because of the 12hr pain control, you have plenty of time to get through cases and perform peripheral blocks at the END of the case, so you don't slow the room down."
                />
              </div>
            </Section>
          </>
        ),
      },
    },
  },
};

// --- MAIN APP ---
export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [activeFeature, setActiveFeature] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProtocolsDropdownOpen, setIsProtocolsDropdownOpen] = useState(false);
  const [isFacilitiesDropdownOpen, setIsFacilitiesDropdownOpen] =
    useState(false);
  const protocolsRef = useRef(null);
  const facilitiesRef = useRef(null);

  useEffect(() => {
    document.title = "TNA Resources";
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (protocolsRef.current && !protocolsRef.current.contains(e.target)) {
        setIsProtocolsDropdownOpen(false);
      }
      if (facilitiesRef.current && !facilitiesRef.current.contains(e.target)) {
        setIsFacilitiesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSectionChange = (id) => {
    setActiveSection(id);
    setActiveFeature(null);
    setIsMobileMenuOpen(false);
    setIsProtocolsDropdownOpen(false);
    setIsFacilitiesDropdownOpen(false);
  };

  const navBtnClass = (isActive) =>
    `flex items-center gap-2 px-5 py-3 md:py-2.5 rounded-2xl md:rounded-full transition-all text-xs font-bold ${
      isActive
        ? "bg-teal-500/20 text-teal-300 border border-teal-500/30 shadow-inner"
        : "text-slate-300 hover:bg-[#1F3A47]"
    }`;

  // Combine standard protocols and new facilities for lookup
  const allData = { ...protocolData, ...facilitiesData };
  const currentSection = activeSection ? allData[activeSection] : null;

  return (
    <div className="min-h-screen bg-[#2A4555] flex flex-col font-sans text-slate-100 selection:bg-teal-500/30 overflow-x-hidden">
      <header className="bg-[#1C3240] border-b border-[#395A6D] sticky top-0 z-50 shadow-2xl">
        <div className="p-4 md:px-8 max-w-[1600px] mx-auto flex items-center justify-between">
          <TrueNorthLogo className="w-40 md:w-64" />
          <button
            className="md:hidden p-2 bg-[#2A4555] rounded-xl shadow-lg border border-[#395A6D]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        <nav
          className={`bg-[#1A333E] border-t border-[#395A6D]/50 ${
            isMobileMenuOpen ? "block" : "hidden"
          } md:block`}
        >
          <div className="flex flex-col md:flex-row items-center gap-2 p-4 md:p-2 md:px-8 max-w-[1600px] mx-auto flex-wrap relative">
            <button
              onClick={() => handleSectionChange(null)}
              className={navBtnClass(activeSection === null)}
            >
              <Home className="w-4 h-4" /> Dashboard
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://docs.google.com/spreadsheets/d/1En1qbOqJ2My26ha6gKrwVPpbvpWQSYrUu9lQg6sDPLI/edit?gid=0#gid=0",
                  "_blank"
                )
              }
              className={navBtnClass(false)}
            >
              <Soup className="w-4 h-4" /> Breaks & Lunches Sheet
            </button>

            <div className="hidden md:block w-px h-6 bg-[#395A6D] mx-2"></div>

            {/* Protocols Dropdown */}
            <div className="relative w-full md:w-auto" ref={protocolsRef}>
              <button
                onClick={() => {
                  setIsProtocolsDropdownOpen(!isProtocolsDropdownOpen);
                  setIsFacilitiesDropdownOpen(false);
                }}
                className={navBtnClass(
                  activeSection && protocolData[activeSection]
                )}
              >
                <BookOpen className="w-4 h-4" /> Protocols{" "}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {isProtocolsDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full md:w-72 bg-[#1C3240] border border-[#395A6D] rounded-2xl shadow-2xl py-3 z-50 overflow-hidden">
                  {Object.values(protocolData).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSectionChange(s.id)}
                      className={`w-full px-5 py-4 text-left hover:bg-teal-500/10 text-xs font-bold border-b border-white/5 last:border-0 ${
                        activeSection === s.id
                          ? "text-teal-400 border-l-4 border-l-teal-400 bg-teal-400/5"
                          : "text-white"
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Other Facilities Dropdown */}
            <div className="relative w-full md:w-auto" ref={facilitiesRef}>
              <button
                onClick={() => {
                  setIsFacilitiesDropdownOpen(!isFacilitiesDropdownOpen);
                  setIsProtocolsDropdownOpen(false);
                }}
                className={navBtnClass(
                  activeSection && facilitiesData[activeSection]
                )}
              >
                <Building className="w-4 h-4" /> Facilities{" "}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {isFacilitiesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full md:w-72 bg-[#1C3240] border border-[#395A6D] rounded-2xl shadow-2xl py-3 z-50 overflow-hidden">
                  {Object.values(facilitiesData).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSectionChange(s.id)}
                      className={`w-full px-5 py-4 text-left hover:bg-teal-500/10 text-xs font-bold border-b border-white/5 last:border-0 ${
                        activeSection === s.id
                          ? "text-teal-400 border-l-4 border-l-teal-400 bg-teal-400/5"
                          : "text-white"
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 p-4 md:p-10 max-w-[1600px] mx-auto w-full h-full text-center">
        {activeSection === null ? (
          <div className="space-y-8 md:space-y-12 animate-in fade-in duration-700">
            <header className="bg-gradient-to-br from-[#1F3A47] to-[#14262E] p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] border border-[#395A6D] relative overflow-hidden shadow-2xl text-left">
              <h1 className="text-3xl md:text-7xl font-black tracking-tighter relative z-10 leading-none uppercase">
                Welcome to <br />
                <span className="text-teal-400 font-extrabold">
                  TNA Resources
                </span>
              </h1>
              <p className="mt-4 md:mt-8 text-slate-400 max-w-2xl text-sm md:text-xl relative z-10 font-medium">
                Your primary portal for clinical guidelines, facility
                orientation, and daily assignment management.
              </p>
              <Soup className="absolute -right-16 -bottom-16 w-64 h-64 md:w-80 md:h-80 text-white/5 pointer-events-none rotate-12" />
            </header>

            <div className="grid md:grid-cols-2 gap-4 md:gap-8">
              <button
                onClick={() =>
                  window.open(
                    "https://docs.google.com/spreadsheets/d/1En1qbOqJ2My26ha6gKrwVPpbvpWQSYrUu9lQg6sDPLI/edit?gid=0#gid=0",
                    "_blank"
                  )
                }
                className="p-6 md:p-10 rounded-3xl md:rounded-[3rem] bg-[#1F3A47] border border-blue-500/20 hover:border-blue-500 transition-all text-left shadow-xl group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full"></div>
                <Soup className="text-blue-400 mb-4 md:mb-6 group-hover:scale-110 transition-transform w-10 h-10 md:w-14 md:h-14 relative z-10" />
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight relative z-10">
                  Breaks & Lunches Sheet
                </h2>
                <p className="text-slate-400 text-sm md:text-lg mt-1 relative z-10">
                  Live tracking for staff assignments and break management.
                </p>
              </button>
              <button
                onClick={() => handleSectionChange("emmc-orientation")}
                className="p-6 md:p-10 rounded-3xl md:rounded-[3rem] bg-[#1F3A47] border border-indigo-500/20 hover:border-indigo-500 transition-all text-left shadow-xl group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full"></div>
                <Building className="text-indigo-400 mb-4 md:mb-6 group-hover:scale-110 transition-transform w-10 h-10 md:w-14 md:h-14 relative z-10" />
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight relative z-10">
                  EMMC Orientation
                </h2>
                <p className="text-slate-400 text-sm md:text-lg mt-1 relative z-10">
                  Core rules, routines, and main facility logistics.
                </p>
              </button>
            </div>

            {/* Protocol Grid Section */}
            <div className="pt-8 text-left">
              <h3 className="font-black text-slate-500 uppercase tracking-widest text-xs mb-6 pl-2">
                Clinical Protocols
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {Object.values(protocolData).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSectionChange(p.id)}
                    className="p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] bg-[#1F3A47] border border-white/5 hover:border-teal-500 transition-all shadow-xl group text-center flex flex-col items-center hover:-translate-y-2"
                  >
                    <div className="p-3 md:p-4 bg-black/20 rounded-2xl md:rounded-[1.5rem] mb-3 md:mb-4 text-teal-400 group-hover:scale-110 transition-transform shadow-inner">
                      {React.cloneElement(p.icon, {
                        className: "w-6 h-6 md:w-8 md:h-8",
                      })}
                    </div>
                    <div className="font-black text-[10px] md:text-sm uppercase tracking-tighter group-hover:text-teal-300">
                      {p.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Facility Guidelines Grid Section */}
            <div className="pt-8 text-left pb-16">
              <h3 className="font-black text-slate-500 uppercase tracking-widest text-xs mb-6 pl-2">
                Other Facilities
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {Object.values(facilitiesData)
                  .filter((s) => s.id !== "emmc-orientation")
                  .map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSectionChange(p.id)}
                      className="p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] bg-[#1C3240] border border-white/5 hover:border-teal-500 transition-all shadow-xl group text-center flex flex-col items-center hover:-translate-y-2"
                    >
                      <div className="p-3 md:p-4 bg-black/20 rounded-2xl md:rounded-[1.5rem] mb-3 md:mb-4 text-emerald-400 group-hover:scale-110 transition-transform shadow-inner">
                        {React.cloneElement(p.icon, {
                          className: "w-6 h-6 md:w-8 md:h-8",
                        })}
                      </div>
                      <div className="font-black text-[10px] md:text-sm uppercase tracking-tighter group-hover:text-emerald-300">
                        {p.title}
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20">
            <header className="bg-gradient-to-br from-[#1F3A47] to-[#1C3240] p-8 md:p-14 rounded-[2.5rem] md:rounded-[3.5rem] border border-[#395A6D] shadow-2xl text-left relative overflow-hidden">
              <div className="flex items-center gap-3 md:gap-5 mb-3 md:mb-4 relative z-10">
                <div className="p-3 md:p-4 bg-black/20 rounded-xl md:rounded-[1.5rem] text-teal-400 shadow-inner border border-white/5">
                  {React.cloneElement(currentSection.icon, {
                    className: "w-6 h-6 md:w-10 md:h-10",
                  })}
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">
                  {currentSection?.title}
                </h1>
              </div>
              <p className="text-slate-400 text-sm md:text-xl max-w-3xl relative z-10">
                {currentSection?.description}
              </p>
              <div className="absolute right-0 top-0 opacity-[0.03] -mr-20 -mt-20">
                {currentSection?.icon &&
                  React.cloneElement(currentSection.icon, { size: 380 })}
              </div>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-start text-left">
              {currentSection &&
                Object.values(currentSection.features || {}).map((f) => (
                  <div
                    key={f.title}
                    className={`rounded-3xl md:rounded-[2.5rem] border-2 transition-all overflow-hidden shadow-2xl ${
                      activeFeature === f.title
                        ? "col-span-full bg-white text-slate-900 border-teal-500"
                        : "bg-[#1F3A47] border-[#395A6D] hover:bg-[#1C3240]"
                    }`}
                  >
                    <button
                      onClick={() =>
                        setActiveFeature(
                          activeFeature === f.title ? null : f.title
                        )
                      }
                      className={`w-full p-6 md:p-8 text-left flex items-center justify-between transition-colors ${
                        activeFeature === f.title
                          ? "bg-[#1C3240] text-white"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-4 md:gap-5">
                        <div
                          className={`p-3 bg-black/20 rounded-xl md:rounded-2xl ${
                            activeFeature === f.title
                              ? "bg-teal-500 text-white shadow-inner"
                              : "text-slate-400"
                          }`}
                        >
                          {React.cloneElement(f.icon, {
                            className: "w-5 h-5 md:w-6 md:h-6",
                          })}
                        </div>
                        <div>
                          <div className="font-black text-lg md:text-xl uppercase tracking-tight">
                            {f.title}
                          </div>
                          <div className="text-[10px] md:text-xs opacity-60 font-bold">
                            {f.subtitle}
                          </div>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-6 h-6 md:w-7 md:h-7 transition-transform duration-500 ${
                          activeFeature === f.title ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {activeFeature === f.title && (
                      <div className="p-6 md:p-12 bg-slate-50 animate-in slide-in-from-top-2 border-t border-slate-200">
                        {f.content}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
