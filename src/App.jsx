import { useState } from 'react';
import {
  TrendingUp,
  Users,
  DollarSign,
  MapPin,
  Building2,
  Smartphone,
  Wifi,
  ExternalLink,
  Moon,
  Sun,
  Laptop,
  Globe,
  Activity,
  Zap,
  Clock,
  Info,
  Link as LinkIcon,
  HelpCircle,
  Codesandbox,
  BarChart2,
  PieChart as PieChartIcon,
  Briefcase,
  Layers,
  Search,
  Download,
  FileText,
  Lightbulb,
  Lock,
  User as UserIcon,

  LogOut,
  Bot,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  AlertTriangle
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
  ComposedChart,
  Scatter,
  RadialBarChart,
  RadialBar,
  LabelList
} from 'recharts';
import './App.css';

const THEME = {
  dark: {
    bg: '#0B0F19',
    card: 'bg-gray-800/80',
    cardBorder: 'border-gray-700',
    text: '#F3F4F6',
    textSecondary: '#9CA3AF',
    grid: '#374151',
    axis: '#9CA3AF',
    tooltip: { bg: '#1F2937', color: '#FFF', border: '#374151' },
    primary: '#8B5CF6'
  },
  light: {
    bg: '#F8FAFC',
    card: 'bg-white/80',
    cardBorder: 'border-slate-200',
    text: '#1E293B',
    textSecondary: '#64748B',
    grid: '#E2E8F0',
    axis: '#64748B',
    tooltip: { bg: '#FFFFFF', color: '#1E293B', border: '#E2E8F0' },
    primary: '#7C3AED'
  }
};

// --- DATASETS ---

// OVERVIEW DATA
const tourismEvolutionData = [
  { year: '2015', tourists: 10.2 },
  { year: '2016', tourists: 10.3 },
  { year: '2017', tourists: 11.3 },
  { year: '2018', tourists: 12.3 },
  { year: '2019', tourists: 12.9 },
  { year: '2020', tourists: 3.7 },
  { year: '2021', tourists: 3.7 },
  { year: '2022', tourists: 11.0 },
  { year: '2023', tourists: 14.5 },
  { year: '2024', tourists: 17.4 },
  { year: '2025', tourists: 18.5, predicted: true },
  { year: '2028', tourists: 22.0, predicted: true },
  { year: '2030', tourists: 26.0, predicted: true },
];

const nationalityData = [
  { name: 'France', value: 27.5, color: '#3B82F6' },
  { name: 'Espagne', value: 17, color: '#EF4444' },
  { name: 'Allemagne', value: 6, color: '#F59E0B' },
  { name: 'Royaume-Uni', value: 5.5, color: '#8B5CF6' },
  { name: 'Autres', value: 44, color: '#10B981' },
];

const techPenetrationData = [
  { name: 'Pénétration Internet', value: 109, color: '#8B5CF6' },
  { name: 'Parc Internet Mobile', value: 93, color: '#EC4899' },
  { name: 'Bancarisation', value: 55, color: '#10B981' },
  { name: 'Pénétration Mobile', value: 158, color: '#3B82F6' },
];

// HOTSPOTS (Using map coords)
const hotspots = [
  { name: 'Marrakech', x: 45, y: 40, intensity: 100 },
  { name: 'Agadir', x: 35, y: 50, intensity: 90 },
  { name: 'Fès', x: 58, y: 24, intensity: 80 },
  { name: 'Tanger', x: 53, y: 12, intensity: 85 },
  { name: 'Casablanca', x: 44, y: 26, intensity: 95 },
];

// INVESTMENT - GLOBAL
const globalMarketData = [
  { year: '2024', market: 0.71 },
  { year: '2025', market: 0.81 },
  { year: '2026', market: 0.94 },
  { year: '2028', market: 1.25 },
  { year: '2030', market: 1.68 },
  { year: '2032', market: 2.26 },
];

const vcFundingData = [
  { year: '2023', funding: 5.3, deals: 250 },
  { year: '2024', funding: 5.8, deals: 210 },
  { year: '2025', funding: 4.5, deals: 200 }, // Projection Q3 -> FY
];

const aiAdoptionData = [
  { name: "Utilisent l'IA", value: 41, fill: '#8B5CF6' },
  { name: 'Non intéressés', value: 43, fill: '#6B7280' },
  { name: 'Prévoient adoption', value: 16, fill: '#06B6D4' },
];

const hotelCapacityData = [
  { name: '5 Étoiles & Luxe', value: 28, color: '#EF4444' },
  { name: '4 Étoiles', value: 34, color: '#8B5CF6' },
  { name: '3 Étoiles', value: 22, color: '#3B82F6' },
  { name: 'Autres', value: 16, color: '#6B7280' },
];
const trendingSegmentsData = [
  { name: 'Apps Mobiles', growth: 18.5 },
  { name: 'Plateformes Booking', growth: 16 },
  { name: 'IoT Smart Tourism', growth: 15.7 },
  { name: 'IA Tourisme', growth: 27 },
  { name: 'Paiements Digitaux', growth: 15 },
];

// INVESTMENT - LOCAL
const initialCostsData = [
  { name: 'App Mobile', min: 50, max: 150 },
  { name: 'Booking Platf.', min: 200, max: 500 },
  { name: 'IoT Hôtels', min: 100, max: 300 },
  { name: 'IA/Data', min: 300, max: 800 },
];

// INVESTMENT - FOREIGN
const countryComparisonData = [
  { subject: 'Création Entr.', Maroc: 85, Tunisie: 60, Egypte: 50, Turquie: 70 },
  { subject: 'Protection Inv.', Maroc: 75, Tunisie: 65, Egypte: 55, Turquie: 65 },
  { subject: 'Infrastructure', Maroc: 80, Tunisie: 70, Egypte: 65, Turquie: 85 },
  { subject: 'Coût Main d\'œuvre', Maroc: 90, Tunisie: 85, Egypte: 95, Turquie: 60 },
  { subject: 'Stabilité Pol.', Maroc: 85, Tunisie: 50, Egypte: 45, Turquie: 55 },
];

const fdiData = [
  { year: '2018', France: 30, Emirats: 20, Espagne: 15, Qatar: 10 },
  { year: '2020', France: 25, Emirats: 25, Espagne: 12, Qatar: 15 },
  { year: '2022', France: 28, Emirats: 30, Espagne: 18, Qatar: 18 },
  { year: '2024', France: 32, Emirats: 35, Espagne: 20, Qatar: 25 },
];

const attractivenessRadar = [
  { subject: 'ROI Potentiel', Local: 70, Etranger: 85 },
  { subject: 'Facilité Entrée', Local: 90, Etranger: 60 },
  { subject: 'Risque', Local: 30, Etranger: 50 },
  { subject: 'Scalabilité', Local: 60, Etranger: 90 },
  { subject: 'Support Gouv.', Local: 95, Etranger: 95 },
];

const regionalInvestmentData = [
  { name: 'Casablanca-Settat', value: 32, type: 'MICE & Affaires', color: '#3B82F6' },
  { name: 'Marrakech-Safi', value: 30, type: 'Culturel & Luxe', color: '#EC4899' },
  { name: 'Rabat-Salé-Kénitra', value: 15, type: 'Institutionnel', color: '#8B5CF6' },
  { name: 'Souss-Massa', value: 13, type: 'Balnéaire & Éco', color: '#F59E0B' },
  { name: 'Autres Régions', value: 10, type: 'Désert & Nature', color: '#10B981' },
];

const majorProjectsData = {
  vision2030: {
    title: "Vision 2030 - Mondial FIFA",
    investment: "3-4 Mds EUR",
    target: "26M Touristes",
    airports: "19 Modernisés",
    desc: "Extension massive des capacités aéroportuaires et hôtelières.",
  },
  taghazout: {
    title: "Taghazout Bay",
    investment: "10 Mds MAD",
    capacity: "11 000 Lits",
    surface: "615 Ha",
    partners: "Madaëf (45%), Ithmar (25%)",
  },
  marrakech: {
    title: "Marrakech Smart City",
    lighting: "60 000 Points",
    energy: "-60% Facture",
    tech: "5G + Fibre",
    innovation: "Riads Intelligents",
  }
};

// IMPACT
const gdpContributionData = [
  { year: '2019', gdp: 6.8 },
  { year: '2020', gdp: 4.5 },
  { year: '2021', gdp: 5.0 },
  { year: '2023', gdp: 7.2 },
  { year: '2024', gdp: 7.3 },
];

const performanceComparisonData = [
  { name: 'Touristes (M)', '2019': 12.9, '2024': 17.4 },
  { name: 'Recettes (Mds)', '2019': 78.7, '2024': 112 },
  { name: 'Nuitées (M)', '2019': 25.2, '2024': 28.5 },
];

const jobCreationData = [
  { name: 'Directs', value: 827 },
  { name: 'Indirects', value: 1673 }, // Est. pour total ~2.5M
];

const roadmapGoalsData = [
  { subject: 'Touristes (M)', '2024': 17.4, 'Objectif 2026': 17.5, fullMark: 20 },
  { subject: 'Recettes (Mds)', '2024': 112, 'Objectif 2026': 120, fullMark: 150 },
  { subject: 'Emplois (K)', '2024': 827, 'Objectif 2026': 850, fullMark: 1000 },
];

// SOURCES LIST
const sourcesList = [
  { chart: 'KPI Dashboard', section: "Vue d'Ensemble", source: 'ONMT & HCP', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Evolution Tourisme', section: "Vue d'Ensemble", source: 'ONMT & HCP', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Répartition Nationalité', section: "Vue d'Ensemble", source: 'Ministère du Tourisme', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Pénétration Internet', section: "Vue d'Ensemble", source: 'ANRT', date: '2024', link: 'https://www.anrt.ma/observatoires/observatoire-de-la-telephonie-mobile', type: 'Public' },
  { chart: 'Smart Tourism Market', section: 'Investissement', source: 'Fortune Business Insights', date: '2024', link: 'https://www.fortunebusinessinsights.com/smart-tourism-market-104810', type: 'Etude' },
  { chart: 'TravelTech VC Funding', section: 'Investissement', source: 'Phocuswright Research', date: '2025', link: 'https://www.phocuswire.com/2025-travel-startup-funding-phocuswright-research', type: 'Etude' },
  { chart: 'Adoption IA Hôtellerie', section: 'Investissement', source: 'HES-SO Valais', date: '2025', link: 'https://tourobs.ch/comment-lia-transforme-ou-pas-lhotellerie-europeenne/', type: 'Etude' },
  { chart: 'Parc Hôtelier', section: 'Investissement', source: 'Observatoire du Tourisme', date: '2024', link: 'https://www.challenge.ma/investissement-touristique-2025-lannee-du-tournant-strategique-314951/', type: 'Presse' },
  { chart: 'Coûts Initiaux', section: 'Investissement', source: 'Startup Morocco', date: '2024', link: 'https://www.archiplan.ma/post/investir-au-maroc-2025', type: 'Ecosystème' },
  { chart: 'ROI & Payback', section: 'Investissement', source: 'Bank Al-Maghrib', date: '2024', link: 'https://onlineasset.com/investir-maroc/', type: 'Finance' },
  { chart: 'Aides & Incitations', section: 'Investissement', source: 'Ministère du Tourisme', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/mesures-incitatives/', type: 'Officiel' },
  { chart: 'Comparatif Régional', section: 'Investissement', source: 'UN Tourism', date: '2024', link: 'https://www.untourism.int/fr/investissements/tourisme-faire-des-affaires-investir-en-maroc', type: 'Intl' },
  { chart: 'Attractivité', section: 'Investissement', source: 'UN Tourism', date: '2024', link: 'https://www.untourism.int/fr/investissements/tourisme-faire-des-affaires-investir-en-maroc', type: 'Intl' },
  { chart: 'Contribution PIB', section: 'Impact', source: 'HCP', date: '2024', link: 'https://www.hcp.ma/Note-d-information-Compte-satellite-du-tourisme-de-2024-Base-2014_a4222.html', type: 'Officiel' },
  { chart: 'Progression Vision 2030', section: 'Impact', source: 'Ministère du Tourisme', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/feuille-de-route/', type: 'Officiel' },
  { chart: 'Objectifs 2026', section: 'Impact', source: 'Chef du Gouvernement', date: '2024', link: 'https://www.cg.gov.ma/fr/node/11072', type: 'Officiel' },
  { chart: 'Budget 2023-2026', section: 'Impact', source: 'Gouvernement', date: '2023', link: 'https://www.cg.gov.ma/fr/node/11072', type: 'Officiel' },
];


// --- UI COMPONENTS ---

const SourceLink = ({ source, link, date, isDarkMode }) => (
  <div className={`flex items-center gap-2 mt-2 justify-between w-full border-t pt-2 ${isDarkMode ? 'border-gray-700/50' : 'border-slate-200/50'}`}>
    <div className="flex items-center gap-2">
      <div className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded border ${isDarkMode ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>Source Vérifiée</div>
      <span className={`text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-slate-500'}`}>{source} • {date}</span>
    </div>
    <a href={link} target="_blank" rel="noreferrer" className="text-violet-500 hover:text-violet-600 flex items-center gap-1 text-[10px] font-medium transition-colors group">
      <LinkIcon size={10} className="group-hover:rotate-45 transition-transform" /> Accéder
    </a>
  </div>
);

const InterpretationButton = ({ text, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isDetailed = typeof text === 'object';
  const theme = isDarkMode ? THEME.dark : THEME.light;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-1 px-2 py-0.5 rounded-full transition-all text-[10px] font-medium border ${isDarkMode ? 'bg-violet-500/20 text-violet-300 hover:bg-violet-500 hover:text-white border-violet-500/30' : 'bg-violet-100 text-violet-700 hover:bg-violet-600 hover:text-white border-violet-200'}`}
      >
        <Lightbulb size={10} />
        <span>Analyse</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className={`absolute inset-0 transition-opacity ${isDarkMode ? 'bg-black/60' : 'bg-slate-900/40'} backdrop-blur-sm`}
            onClick={() => setIsOpen(false)}
          ></div>
          <div className={`relative p-6 rounded-2xl shadow-2xl max-w-lg w-full animate-in fade-in zoom-in-95 duration-200 border ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-slate-200'}`}>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-current transition-colors"
            >
              <div className={`w-6 h-6 flex items-center justify-center rounded-full ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-slate-100 hover:bg-slate-200'}`}>×</div>
            </button>

            <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              <Lightbulb className="text-yellow-400" size={20} />
              Analyse & Interprétation
            </h3>

            {isDetailed ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="flex items-center gap-2 text-violet-500 font-bold text-xs uppercase tracking-wider mb-2">
                    <Activity size={14} /> Contenu
                  </span>
                  <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>{text.content}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-blue-500/5 border-blue-500/10' : 'bg-blue-50 border-blue-100'}`}>
                    <span className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-wider mb-2">
                      <Globe size={14} /> Contexte
                    </span>
                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>{text.context}</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-emerald-50 border-emerald-100'}`}>
                    <span className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-wider mb-2">
                      <Zap size={14} /> Utilité Stratégique
                    </span>
                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>{text.utility}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-slate-50 border-slate-200'}`}>
                <p className={`text-sm leading-relaxed italic border-l-4 border-violet-500 pl-4 ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                  "{text}"
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'}`}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const MethodologyButton = ({ scenario, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const methodologies = {
    Pessimiste: {
      cagr_revenue: '8-10%',
      cagr_tourists: '4-5%',
      formula: 'Revenu(n) ≈ 112 × (1.085)^(n-2024)',
      assumptions: [
        'Instabilité régionale persistante (géopolitique MENA)',
        'Inflation durable impactant le pouvoir d\'achat',
        'Retards dans les projets d\'infrastructures',
        'Dépendance forte aux marchés traditionnels (France, Espagne)'
      ],
      target_2030: '180 Mds MAD, 22M touristes'
    },
    Realiste: {
      cagr_revenue: '14-15%',
      cagr_tourists: '7-8%',
      formula: 'Revenu(n) ≈ 112 × (1.145)^(n-2024)',
      assumptions: [
        'Mise en œuvre réussie de la feuille de route 2023-2026',
        'Synergies Coupe du Monde 2030 (infrastructures, notoriété)',
        'Digitalisation progressive du secteur',
        'Diversification modérée des marchés émetteurs'
      ],
      target_2030: '250 Mds MAD, 26M touristes (Vision 2030 officielle)'
    },
    Optimiste: {
      cagr_revenue: '21-22%',
      cagr_tourists: '12-13%',
      formula: 'Revenu(n) ≈ 112 × (1.215)^(n-2024)',
      assumptions: [
        'Accélération massive de la transformation digitale',
        'Positionnement comme hub aérien régional',
        'Leadership africain en tourisme durable',
        'Percée sur les marchés à forte valeur ajoutée (Asie, Amérique du Nord)'
      ],
      target_2030: '350 Mds MAD, 34M touristes'
    }
  };

  const data = methodologies[scenario];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-1 px-2 py-0.5 rounded-full transition-all text-[10px] font-medium border ${isDarkMode ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500 hover:text-white border-blue-500/30' : 'bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white border-blue-200'}`}
      >
        <FileText size={10} />
        <span>Calcul</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className={`absolute inset-0 transition-opacity ${isDarkMode ? 'bg-black/60' : 'bg-slate-900/40'} backdrop-blur-sm`}
            onClick={() => setIsOpen(false)}
          ></div>
          <div className={`relative p-6 rounded-2xl shadow-2xl max-w-2xl w-full animate-in fade-in zoom-in-95 duration-200 border ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-slate-200'}`}>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-current transition-colors"
            >
              <div className={`w-6 h-6 flex items-center justify-center rounded-full ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-slate-100 hover:bg-slate-200'}`}>×</div>
            </button>

            <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              <FileText className="text-blue-400" size={20} />
              Méthodologie de Calcul - Scénario {scenario}
            </h3>

            <div className="space-y-4">
              {/* CAGR */}
              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-slate-50 border-slate-200'}`}>
                <span className="flex items-center gap-2 text-violet-500 font-bold text-xs uppercase tracking-wider mb-2">
                  <Activity size={14} /> Taux de Croissance Annuel Composé (CAGR)
                </span>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-1`}>Revenus</div>
                    <div className="text-2xl font-bold text-blue-500">{data.cagr_revenue}</div>
                  </div>
                  <div>
                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-1`}>Touristes</div>
                    <div className="text-2xl font-bold text-purple-500">{data.cagr_tourists}</div>
                  </div>
                </div>
              </div>

              {/* Formula */}
              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-blue-500/5 border-blue-500/10' : 'bg-blue-50 border-blue-100'}`}>
                <span className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-wider mb-2">
                  <BarChart2 size={14} /> Formule Appliquée
                </span>
                <code className={`block mt-2 p-3 rounded font-mono text-xs ${isDarkMode ? 'bg-gray-900 text-emerald-400' : 'bg-white text-emerald-700'} border ${isDarkMode ? 'border-gray-700' : 'border-slate-200'}`}>
                  {data.formula}
                </code>
                <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>
                  Base 2024 : 112 Mds MAD de revenus touristiques
                </p>
              </div>

              {/* Assumptions */}
              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-emerald-50 border-emerald-100'}`}>
                <span className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-wider mb-3">
                  <Zap size={14} /> Hypothèses Structurantes
                </span>
                <ul className="space-y-2">
                  {data.assumptions.map((assumption, i) => (
                    <li key={i} className={`flex items-start gap-2 text-xs ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
                      <span>{assumption}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target */}
              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gradient-to-r from-violet-500/10 to-blue-500/10 border-violet-500/20' : 'bg-gradient-to-r from-violet-50 to-blue-50 border-violet-200'}`}>
                <span className="flex items-center gap-2 text-violet-500 font-bold text-xs uppercase tracking-wider mb-2">
                  <Target size={14} /> Objectif 2030
                </span>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {data.target_2030}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'}`}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const ChartCard = ({ title, children, source, link, date, interpretation, fullWidth = false, isDarkMode }) => (
  <div className={`${isDarkMode ? 'bg-gray-800/80 border-gray-700 shadow-[0_8px_30px_rgb(0,0,0,0.12)]' : 'bg-white border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'} backdrop-blur border p-4 rounded-xl shadow-lg flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300 ${fullWidth ? 'col-span-full' : ''}`}>
    <div className="flex justify-between items-start mb-3 h-8">
      <div className="flex items-center">
        <h3 className={`font-bold text-sm flex items-center gap-2 ${isDarkMode ? 'text-gray-100' : 'text-slate-800'}`}>
          {title}
        </h3>
        {interpretation && <InterpretationButton text={interpretation} isDarkMode={isDarkMode} />}
      </div>
    </div>
    <div className="flex-grow w-full">
      {children}
    </div>
    <SourceLink source={source} link={link} date={date} isDarkMode={isDarkMode} />
  </div>
);

// High Definition Map with real Morocco geography
const HighDefMap = ({ isDarkMode }) => (
  <div className={`relative w-full h-[350px] flex items-center justify-center rounded-xl border overflow-hidden ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-blue-50/50 border-slate-200'}`}>
    {/* Real Morocco Map Background */}
    <img
      src="/morocco-map.png"
      alt="Carte du Maroc avec hotspots touristiques"
      className="absolute inset-0 w-full h-full object-contain opacity-100 scale-110" // Increased scale and opacity
    />

    {/* Legend with Intensity Values - Moved to Right for better visibility */}
    <div className="absolute top-4 right-4 z-10 space-y-2 backdrop-blur-md bg-black/40 p-4 rounded-xl border border-violet-500/30 shadow-2xl w-48">
      <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${isDarkMode ? 'text-violet-300' : 'text-violet-600'}`}>
        Hotspots Touristiques
      </div>
      {hotspots.map((city, idx) => (
        <div key={idx} className="space-y-1">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse shadow-[0_0_8px_rgba(139,92,246,0.8)]"></div>
              <span className={`text-[10px] font-bold ${isDarkMode ? 'text-gray-100' : 'text-slate-800'}`}>
                {city.name}
              </span>
            </div>
            <span className="text-[10px] font-bold text-violet-400">{city.intensity}/100</span>
          </div>
          <div className="w-full h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(167,139,250,0.5)]"
              style={{ width: `${city.intensity}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>

    <div className={`absolute bottom-3 left-3 px-2 py-1 rounded text-[10px] border backdrop-blur-sm ${isDarkMode ? 'bg-gray-900/60 text-gray-500 border-gray-800' : 'bg-white/60 text-slate-400 border-slate-200'}`}>
      Carte Géographique Réelle
    </div>
  </div>
);


// --- TABS CONTENT ---

const KPICard = ({ title, value, icon: Icon, color, link, interpretation, isDarkMode }) => (
  <div className={`relative group border p-5 rounded-xl flex items-center gap-4 transition-all hover:shadow-lg hover:shadow-violet-500/10 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700/50 hover:border-violet-500/30' : 'bg-white border-slate-200 hover:border-violet-300'}`}>
    <div className={`p-3 rounded-lg ${isDarkMode ? color.bg : color.bgLight} ${isDarkMode ? color.text : color.textLight}`}>
      <Icon size={24} />
    </div>
    <div className="flex-grow">
      <div className="flex items-center justify-between">
        <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{value}</div>
        <div className="flex gap-2">
          {interpretation && <InterpretationButton text={interpretation} isDarkMode={isDarkMode} />}
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-violet-400 transition-colors p-1" title="Voir la source">
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
      <div className={`text-xs font-medium uppercase tracking-wide ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>{title}</div>
    </div>
  </div>
);

function OverviewTab({ isDarkMode }) {
  const theme = isDarkMode ? THEME.dark : THEME.light;
  const kpiData = [
    {
      title: "Touristes (2024)",
      value: "17.4M",
      icon: Users,
      color: { bg: "bg-violet-500/10", text: "text-violet-400", bgLight: "bg-violet-100", textLight: "text-violet-600" },
      link: "https://mtaess.gov.ma/fr/tourisme/chiffres-cles/",
      interpretation: {
        content: "Volume total des arrivées aux postes frontières en 2024.",
        context: "Record historique (+12% vs 2023), drivé par la diaspora et l'effet 'Maroc' post-Mondial.",
        utility: "Indicateur primaire pour le dimensionnement des capacités d'accueil."
      }
    },
    {
      title: "Revenus (MAD)",
      value: "112 Mds",
      icon: DollarSign,
      color: { bg: "bg-blue-500/10", text: "text-blue-400", bgLight: "bg-blue-100", textLight: "text-blue-600" },
      link: "https://www.oc.gov.ma/fr/etudes-et-statistiques",
      interpretation: {
        content: "Recettes voyages en devises étrangères.",
        context: "Première source de devises du Royaume, essentielle à la stabilité du Dirham.",
        utility: "Mesure l'impact économique réel au-delà du simple flux physique."
      }
    },
    {
      title: "Emplois Directs",
      value: "827K",
      icon: Briefcase,
      color: { bg: "bg-emerald-500/10", text: "text-emerald-400", bgLight: "bg-emerald-100", textLight: "text-emerald-600" },
      link: "https://mtaess.gov.ma/fr/tourisme/chiffres-cles/",
      interpretation: {
        content: "Emplois directs dans le secteur touristique (hôtels, restaurants, agences).",
        context: "827K emplois directs officiels en 2024, premier employeur national avec 2.5M d'emplois totaux (directs + indirects).",
        utility: "Argument clé pour les politiques de formation et subventions RH."
      }
    },
    {
      title: "Couverture 4G/5G",
      value: "99%",
      icon: Wifi,
      color: { bg: "bg-purple-500/10", text: "text-purple-400", bgLight: "bg-purple-100", textLight: "text-purple-600" },
      link: "https://www.anrt.ma/observatoires/observatoire-de-la-telephonie-mobile",
      interpretation: {
        content: "Couverture population par les réseaux mobiles haut débit.",
        context: "Le Maroc leader africain, garantissant une connectivité 'Always-On' pour les touristes.",
        utility: "Pré-requis validé pour le déploiement d'apps touristiques temps réel."
      }
    }
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-500">

      {/* 1. HERO KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} isDarkMode={isDarkMode} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* 2. Evolution Chart */}
        {/* 2. Evolution Chart - Reduced width (approx 40-45%) */}
        <div className="col-span-12 lg:col-span-5">
          <ChartCard
            title="Trajectoire Touristique 2015-2030"
            source="HCP & ONMT"
            date="2024"
            link="https://mtaess.gov.ma/fr/tourisme/chiffres-cles/"
            interpretation={{
              content: "Évolution annuelle des arrivées touristiques.",
              context: "Post-COVID, une reprise vigoureuse menée par la diaspora et les nouveaux marchés, dépassant les objectifs 2024.",
              utility: "Valider la tendance de croissance structurelle pour calibrer les futurs investissements hôteliers."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={tourismEvolutionData}>
                <defs>
                  <linearGradient id="colorTourists" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={theme.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={theme.primary} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={theme.textSecondary} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={theme.textSecondary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} tick={{ fontSize: 10 }} />
                <YAxis stroke={theme.axis} tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />

                {/* Gray zone for predictions (2025-2030) */}
                <Area
                  type="monotone"
                  dataKey={(entry) => entry.predicted ? entry.tourists : null}
                  stroke="transparent"
                  fill="url(#colorPrediction)"
                  connectNulls={false}
                />

                {/* Main area - solid for actual, dashed for predictions */}
                <Area
                  type="monotone"
                  dataKey="tourists"
                  stroke={theme.primary}
                  strokeWidth={2}
                  strokeDasharray={(entry) => entry.predicted ? "5 5" : "0"}
                  fill="url(#colorTourists)"
                  name="Touristes (Millions)"
                >
                  <LabelList dataKey="tourists" position="top" style={{ fontSize: 10, fill: theme.text, fontWeight: 'bold' }} />
                </Area>

                {/* Vision 2030 Reference Line */}
                <Line
                  y={26}
                  stroke="#10B981"
                  strokeWidth={2}
                  strokeDasharray="3 6"
                  dot={false}
                  name="Objectif Vision 2030"
                />
              </AreaChart>
            </ResponsiveContainer>

            {/* Legend for COVID-19 and Vision 2030 */}
            <div className={`mt-3 pt-3 border-t flex flex-wrap gap-4 text-[10px] ${isDarkMode ? 'border-gray-700' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className={isDarkMode ? 'text-gray-400' : 'text-slate-500'}>2020-2021: Impact COVID-19</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-0.5 ${isDarkMode ? 'bg-gray-500' : 'bg-slate-400'}`} style={{ borderTop: '2px dashed' }}></div>
                <span className={isDarkMode ? 'text-gray-400' : 'text-slate-500'}>Projections 2025-2030</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-emerald-500" style={{ borderTop: '2px dashed' }}></div>
                <span className={isDarkMode ? 'text-gray-400' : 'text-slate-500'}>Objectif Vision 2030: 26M</span>
              </div>
            </div>
          </ChartCard>
        </div>

        {/* 3. Heatmap */}
        {/* 3. Hotspots List - Expanded width (approx 55-60%) */}
        <div className="col-span-12 lg:col-span-7">
          <ChartCard
            title="Hotspots Touristiques"
            source="Ministère du Tourisme"
            date="2024"
            link="https://mtaess.gov.ma/fr/tourisme/chiffres-cles/"
            interpretation={{
              content: "Carte de chaleur dynamique des zones les plus visitées.",
              context: "Forte concentration historique sur l'axe Marrakech-Agadir, mais émergence rapide de Dakhla comme hub sport/nature.",
              utility: "Identifier les zones saturées pour orienter les flux vers les arrière-pays et les nouvelles destinations."
            }}
            isDarkMode={isDarkMode}
          >
            <HighDefMap isDarkMode={isDarkMode} />
          </ChartCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 4. Pie Chart */}
        <ChartCard
          title="Répartition par Nationalité"
          source="Ministère du Tourisme"
          date="2024"
          link="https://mtaess.gov.ma/fr/tourisme/chiffres-cles/"
          interpretation={{
            content: "Part de marché par pays d'origine des visiteurs.",
            context: "Dépendance historique forte au marché français (30%), nécessité stratégique de percer sur les marchés anglophones (UK, US).",
            utility: "Orienter les campagnes marketing digitales ciblées par géographie."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={nationalityData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {nationalityData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
              <Legend layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ color: theme.textSecondary }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 5. Gauge */}
        <ChartCard
          title="Infrastructure & Connectivité"
          source="ANRT"
          date="T3 2024"
          link="https://www.anrt.ma/sites/default/files/2024-11/Observatoire%20ANRT%20-%20Internet%20-%20T3%202024.pdf"
          interpretation={{
            content: "Taux d'équipement numérique de la population et des territoires.",
            context: "Avec 99% de couverture 4G/5G, le Maroc est prêt pour le déploiement massif de solutions mobiles (e-booking, AR/VR en ville).",
            utility: "Confirmer la faisabilité technique immédiate des solutions 'Smart' sans infrastructure additionnelle majeure."
          }}
          isDarkMode={isDarkMode}
        >
          <div className="flex flex-col justify-center h-[250px] space-y-5 px-2">
            {techPenetrationData.map((item, idx) => (
              <div key={idx} className="w-full">
                <div className={`flex justify-between text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-1`}>
                  <span>{item.name}</span>
                  <span style={{ color: item.color }}>{item.value}%</span>
                </div>
                <div className={`w-full ${isDarkMode ? 'bg-gray-700/50' : 'bg-slate-200'} rounded-full h-2.5`}>
                  <div
                    className="h-2.5 rounded-full relative transition-all duration-1000"
                    style={{ width: `${Math.min(item.value, 100)}%`, backgroundColor: item.color }}
                  >
                    {item.value > 100 && <span className="absolute -right-2 -top-1 w-2 h-2 rounded-full bg-white animate-ping"></span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}

function InvestmentTab({ isDarkMode }) {
  const [view, setView] = useState('global');
  const theme = isDarkMode ? THEME.dark : THEME.light;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className={`flex justify-between items-center ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200'} p-2 rounded-xl border`}>
        <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'} px-2`}>Opportunités</h2>
        <div className={`flex ${isDarkMode ? 'bg-gray-900' : 'bg-slate-100'} rounded-lg p-1`}>
          <button onClick={() => setView('global')} className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${view === 'global' ? 'bg-violet-600 text-white' : isDarkMode ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Globale 🌐</button>
          <button onClick={() => setView('local')} className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${view === 'local' ? 'bg-violet-600 text-white' : isDarkMode ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Locaux 🇲🇦</button>
          <button onClick={() => setView('foreign')} className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${view === 'foreign' ? 'bg-violet-600 text-white' : isDarkMode ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Étrangers 🌍</button>
        </div>
      </div>

      {view === 'global' && (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Market Size */}
          <ChartCard
            title="Marché Mondial Smart Tourism (Mds USD)"
            source="Fortune Business Insights • 2024"
            link="https://www.fortunebusinessinsights.com/smart-tourism-market-104810"
            date="2024-2032"
            interpretation={{
              content: "Croissance soutenue (CAGR 15.5%) : $0.7B (2024) ➔ $2.2B (2032).",
              context: "Le segment 'Business' domine (70% part de marché). L'Europe reste leader, suivie de près par l'Amérique du Nord.",
              utility: "Valider le potentiel de scalabilité des startups marocaines à l'international."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={globalMarketData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} style={{ fontSize: 10 }} />
                <YAxis stroke={theme.axis} style={{ fontSize: 10 }} tickFormatter={(value) => `$${value}B`} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Area type="monotone" dataKey="market" stroke="#10B981" fill="#10B981" fillOpacity={0.2} name="Taille (Mds $)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* VC Funding */}
          <ChartCard
            title="Global TravelTech VC Funding (Mds USD)"
            source="Phocuswright • The AI-Native Edge • 2025"
            link="https://www.phocuswire.com/2025-travel-startup-funding-phocuswright-research"
            date="2023-2025"
            interpretation={{
              content: "Légère reprise en 2024 ($5.8B) mais risque de creux en 2025.",
              context: "Niveaux historiquement bas (vs $16B en 2021). Le marché cherche son second souffle post-hype, malgré l'essor de l'IA (AI-Native).",
              utility: "Un marché plus sélectif : prime à la rentabilité immédiate et à l'innovation de rupture (IA)."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={vcFundingData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} style={{ fontSize: 10 }} />
                <YAxis yAxisId="left" stroke={theme.axis} style={{ fontSize: 10 }} tickFormatter={(value) => `$${value}B`} />
                <YAxis yAxisId="right" orientation="right" stroke={theme.axis} style={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} verticalAlign="top" />
                <Bar yAxisId="left" dataKey="funding" fill="#8B5CF6" name="Volume (Mds $)" radius={[4, 4, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="deals" stroke="#F59E0B" strokeWidth={2} name="Nombre Deals" dot={{ r: 3 }} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* AI Adoption */}
          <ChartCard
            title="Adoption IA Hôtellerie 2025"
            source="HES-SO Valais • Tourobs • 2025"
            link="https://tourobs.ch/comment-lia-transforme-ou-pas-lhotellerie-europeenne/"
            date="2025"
            interpretation={{
              content: "41% des hôtels utilisent l'IA, mais une fracture numérique persiste.",
              context: "Source HES-SO Valais (1500 hôtels). 43% des hôteliers n'utilisent pas d'outils IA, contre 16% en phase de planification.",
              utility: "Cibler les 16% d'indécis pour la conversion SaaS."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={aiAdoptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {aiAdoptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>


      )}

      {view === 'local' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 1. Parc Hôtelier */}
          <ChartCard
            title="Parc Hôtelier par Catégorie 2024"
            source="Observatoire du Tourisme • Tendance 2024"
            link="https://www.challenge.ma/investissement-touristique-2025-lannee-du-tournant-strategique-314951/"
            date="2024"
            interpretation={{
              content: "Montée en gamme confirmée (28% Luxe, 34% 4*).",
              context: "La stratégie nationale privilégie le haut de gamme pour maximiser les recettes. Le segment 3* reste stable.",
              utility: "Identifier les opportunités dans le segment mid-scale ou luxury."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={hotelCapacityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {hotelCapacityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 2. Coûts Initiaux */}
          <ChartCard
            title="Coûts Initiaux par Projet (K MAD)"
            source="Startup Morocco"
            link="https://www.archiplan.ma/post/investir-au-maroc-2025"
            date="2024"
            interpretation={{
              content: "Fourchette de budget nécessaire pour lancer un MVP (Produit Minimum Viable).",
              context: "Ticket d'entrée faible pour le mobile (<150K MAD), permettant l'entrepreneuriat jeune. L'IA demande plus de capital.",
              utility: "Aider les entrepreneurs à calibrer leurs premières levées de fonds (Love Money / Business Angels)."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={initialCostsData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="name" stroke={theme.axis} style={{ fontSize: 10 }} />
                <YAxis stroke={theme.axis} style={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Bar dataKey="min" stackId="a" fill="#3B82F6" name="Coût Min" />
                <Bar dataKey="max" stackId="a" fill="#1E40AF" name="Coût Max" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 3. ROI */}
          <ChartCard
            title="ROI & Période Récupération"
            source="Bank Al-Maghrib"
            link="https://onlineasset.com/investir-maroc/"
            date="2024"
            interpretation={{
              content: "Indicateurs financiers clés : Retour sur Investissement et Délai de Récupération.",
              context: "Un secteur à rentabilité rapide (3 ans) comparé à l'immobilier hôtelier classique (8-12 ans).",
              utility: "Argumentaire 'massue' pour convaincre les banques et fonds d'investissement."
            }}
            isDarkMode={isDarkMode}
          >
            <div className="flex flex-col items-center justify-center h-[250px] gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-emerald-400 mb-1">20%</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">ROI Moyen Annuel</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-1">3 Ans</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">Récupération Moy.</div>
              </div>
            </div>
          </ChartCard>

          {/* 4. Aides - Full Width */}
          <div className="col-span-full">
            <ChartCard
              title="Aides & Incitations (Carte Interactive)"
              source="Ministère du Tourisme - Mesures Incitatives"
              link="https://mtaess.gov.ma/fr/tourisme/mesures-incitatives/"
              date="2024"
              interpretation={{
                content: "Panorama des mécanismes de soutien public et fiscal.",
                context: "Volonté étatique forte matérialisée par la Charte de l'Investissement et les fonds d'amorçage (Innov Invest).",
                utility: "Une boussole indispensable pour optimiser le montage financier du projet et réduire le risque."
              }}
              isDarkMode={isDarkMode}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`${isDarkMode ? 'bg-gray-900/40 border-gray-700 hover:bg-gray-800' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'} p-5 rounded-xl border transition-colors`}>
                  <h4 className="text-violet-400 font-bold mb-2 text-lg">INDH</h4>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'} text-sm leading-relaxed`}>Boost social : Financement jusqu'à <strong>500K MAD</strong> pour les projets à fort impact local.</p>
                </div>
                <div className={`${isDarkMode ? 'bg-gray-900/40 border-gray-700 hover:bg-gray-800' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'} p-5 rounded-xl border transition-colors`}>
                  <h4 className="text-blue-400 font-bold mb-2 text-lg">Fiscalité</h4>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'} text-sm leading-relaxed`}>Zone franche : <strong>0% IS</strong> pendant 5 ans pour les statuts CFC et start-ups innovantes.</p>
                </div>
                <div className={`${isDarkMode ? 'bg-gray-900/40 border-gray-700 hover:bg-gray-800' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'} p-5 rounded-xl border transition-colors`}>
                  <h4 className="text-emerald-400 font-bold mb-2 text-lg">Innov Invest</h4>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'} text-sm leading-relaxed`}>Amorçage : Subventions de <strong>50K à 200K MAD</strong> pour le prototypage rapide (CCG).</p>
                </div>
              </div>
            </ChartCard>
          </div>

          {/* 4. Regional Distribution & Major Projects */}
          <div className="col-span-full grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* Regional Pie Chart */}
            <div className="lg:col-span-1">
              <ChartCard
                title="Répartition Régionale Invest. 2025"
                source="Portail Sud Maroc"
                link="https://portailsudmaroc.com"
                date="2025"
                interpretation={{
                  content: "Concentration des investissements par pôle touristique.",
                  context: "Casablanca (32%) et Marrakech (30%) captent l'essentiel pour le MICE et le Luxe. Agadir monte en puissance (13%).",
                  utility: "Identifier les zones saturées vs opportunités émergentes."
                }}
                isDarkMode={isDarkMode}
              >
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={regionalInvestmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {regionalInvestmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                    <Legend wrapperStyle={{ fontSize: '10px' }} layout="vertical" align="right" verticalAlign="middle" />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Project Spotlights */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Taghazout */}
              <div className={`p-4 rounded-xl border relative overflow-hidden group hover:shadow-lg transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-200'}`}>
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Codesandbox size={80} className="text-blue-500" />
                </div>
                <h3 className="font-bold text-lg mb-1 flex items-center gap-2 text-blue-500"><Codesandbox size={18} /> {majorProjectsData.taghazout.title}</h3>
                <div className="space-y-2 mt-4 text-sm relative z-10">
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Investissement</span>
                    <span className="font-bold">{majorProjectsData.taghazout.investment}</span>
                  </div>
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Capacité</span>
                    <span className="font-bold">{majorProjectsData.taghazout.capacity}</span>
                  </div>
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Surface</span>
                    <span className="font-bold">{majorProjectsData.taghazout.surface}</span>
                  </div>
                  <div className="pt-1">
                    <span className="text-xs text-gray-500 block mb-0.5">Partenaires Clés</span>
                    <span className="font-mono text-xs bg-blue-500/10 text-blue-500 px-1.5 py-0.5 rounded">{majorProjectsData.taghazout.partners}</span>
                  </div>
                </div>
              </div>

              {/* Marrakech Smart City */}
              <div className={`p-4 rounded-xl border relative overflow-hidden group hover:shadow-lg transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-200'}`}>
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Zap size={80} className="text-yellow-500" />
                </div>
                <h3 className="font-bold text-lg mb-1 flex items-center gap-2 text-yellow-500"><Zap size={18} /> {majorProjectsData.marrakech.title}</h3>
                <div className="space-y-2 mt-4 text-sm relative z-10">
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Éclairage</span>
                    <span className="font-bold">{majorProjectsData.marrakech.lighting}</span>
                  </div>
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Économie Énergie</span>
                    <span className="font-bold text-green-500">{majorProjectsData.marrakech.energy}</span>
                  </div>
                  <div className="flex justify-between border-b border-dashed border-gray-600/30 pb-1">
                    <span className="text-gray-500">Connectivité</span>
                    <span className="font-bold">{majorProjectsData.marrakech.tech}</span>
                  </div>
                  <div className="pt-1">
                    <span className="text-xs text-gray-500 block mb-0.5">Innovation</span>
                    <span className="font-mono text-xs bg-yellow-500/10 text-yellow-600 px-1.5 py-0.5 rounded">{majorProjectsData.marrakech.innovation}</span>
                  </div>
                </div>
              </div>

              {/* Vision 2030 Card (Full Width in Grid) */}
              <div className={`col-span-1 md:col-span-2 p-4 rounded-xl border relative overflow-hidden group bg-gradient-to-br ${isDarkMode ? 'from-violet-900/40 to-fuchsia-900/40 border-violet-500/30' : 'from-violet-50 to-fuchsia-50 border-violet-200'}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Globe size={100} className="text-violet-500" />
                </div>
                <div className="flex flex-col md:flex-row gap-4 items-center relative z-10">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl mb-1 flex items-center gap-2 text-violet-500"><Globe size={20} /> {majorProjectsData.vision2030.title}</h3>
                    <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>{majorProjectsData.vision2030.desc}</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-violet-500/20 text-violet-400 rounded text-xs font-bold">{majorProjectsData.vision2030.investment}</span>
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs font-bold">{majorProjectsData.vision2030.target}</span>
                    </div>
                  </div>
                  <div className={`hidden md:block w-px h-16 ${isDarkMode ? 'bg-violet-500/30' : 'bg-violet-200'}`}></div>
                  <div className="text-center md:text-right">
                    <span className="block text-3xl font-bold text-fuchsia-500">{majorProjectsData.vision2030.airports}</span>
                    <span className="text-xs uppercase tracking-wider text-gray-500">Aéroports Modernisés</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
      }

      {
        view === 'foreign' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChartCard
              title="Comparatif Régional (Doing Business)"
              source="UN Tourism • Investir au Maroc"
              link="https://www.untourism.int/fr/investissements/tourisme-faire-des-affaires-investir-en-maroc"
              date="2024"
              interpretation={{
                content: "Positionnement compétitif du Maroc vs concurrents régionaux (Doing Business).",
                context: "Le Maroc se distingue par la qualité de ses infrastructures et sa stabilité politique, un atout clé face à l'instabilité ailleurs.",
                utility: "Convaincre les QG internationaux d'établir leur hub régional à Casablanca."
              }}
              isDarkMode={isDarkMode}
            >
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart outerRadius="70%" data={countryComparisonData}>
                  <PolarGrid stroke={theme.grid} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: theme.axis, fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="Maroc" dataKey="Maroc" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
                  <Radar name="Tunisie" dataKey="Tunisie" stroke="#F59E0B" fillOpacity={0} />
                  <Radar name="Turquie" dataKey="Turquie" stroke="#10B981" fillOpacity={0} />
                  <Legend wrapperStyle={{ color: theme.textSecondary }} />
                  <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Attractivité: Local vs Étranger"
              source="UN Tourism • Investir au Maroc"
              link="https://www.untourism.int/fr/investissements/tourisme-faire-des-affaires-investir-en-maroc"
              date="2024"
              interpretation={{
                content: "Perception des facteurs clés de succès par type d'investisseur.",
                context: "Les étrangers cherchent la scalabilité (marché export), les locaux cherchent la sécurité et l'accès au marché public.",
                utility: "Adapter le pitch de vente (Equity Story) selon l'origine du fonds visé."
              }}
              isDarkMode={isDarkMode}
            >
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart outerRadius="70%" data={attractivenessRadar}>
                  <PolarGrid stroke={theme.grid} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: theme.axis, fontSize: 10 }} />
                  <PolarRadiusAxis />
                  <Radar name="Inv. Local" dataKey="Local" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                  <Radar name="Inv. Étranger" dataKey="Etranger" stroke="#EC4899" fill="#EC4899" fillOpacity={0.3} />
                  <Legend wrapperStyle={{ color: theme.textSecondary }} />
                  <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            <div className="col-span-full">
              <ChartCard
                title="Origine des FDI (2018-2024)"
                source="Office des Changes"
                link="https://www.oc.gov.ma/fr/etudes-et-statistiques"
                date="2024"
                interpretation={{
                  content: "Origine géographique des flux d'investissements directs étrangers (IDE).",
                  context: "La France reste le partenaire historique, mais une montée en puissance des capitaux du Golfe (Emirats, Qatar) est stratégique.",
                  utility: "Cibler les roadshows de levée de fonds vers les nouvelles zones de capitaux."
                }}
                isDarkMode={isDarkMode}
              >
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={fdiData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                    <XAxis dataKey="year" stroke={theme.axis} />
                    <YAxis stroke={theme.axis} />
                    <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                    <Legend wrapperStyle={{ color: theme.textSecondary }} />
                    <Bar dataKey="France" stackId="a" fill="#3B82F6" />
                    <Bar dataKey="Espagne" stackId="a" fill="#EF4444" />
                    <Bar dataKey="Emirats" stackId="a" fill="#10B981" />
                    <Bar dataKey="Qatar" stackId="a" fill="#8B5CF6" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )
      }
    </div >
  );
}

function ImpactTab({ isDarkMode }) {
  const theme = isDarkMode ? THEME.dark : THEME.light;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. GDP Contrib */}
        <div className="col-span-2">
          <ChartCard
            title="Contribution au PIB (%)"
            source="HCP"
            link="https://www.hcp.ma/Note-d-information-Compte-satellite-du-tourisme-de-2024-Base-2014_a4222.html"
            date="2024"
            interpretation={{
              content: "Poids direct du tourisme dans la richesse nationale créée.",
              context: "Stabilisation autour de 7.3% en 2024, marquant une reprise complète post-pandémie.",
              utility: "Indicateur macro-économique clé pour le PLF (Projet de Loi de Finances)."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={gdpContributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} />
                <YAxis stroke={theme.axis} domain={[0, 10]} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Area type="monotone" dataKey="gdp" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* 2. Performance Comparison */}
        <div className="col-span-2">
          <ChartCard
            title="Performance: 2024 vs 2019 (Ref)"
            source="Ministère du Tourisme"
            link="https://mtaess.gov.ma/fr/tourisme/chiffres-cles/"
            date="2024"
            interpretation={{
              content: "Comparaison des indicateurs clés avec l'année de référence pré-COVID.",
              context: "Dépassement significatif des niveaux 2019 (+35% arrivées), validant la résilience du secteur.",
              utility: "Confirmer le changement d'échelle du secteur touristique marocain."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="name" stroke={theme.axis} style={{ fontSize: 10 }} />
                <YAxis stroke={theme.axis} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="2019" fill={theme.textSecondary} name="2019 (Ref)" />
                <Bar dataKey="2024" fill="#10B981" name="2024 (Record)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 3. Vision 2030 */}
        <ChartCard
          title="Progression Vision 2030"
          source="Ministère du Tourisme - Feuille de Route"
          link="https://mtaess.gov.ma/fr/tourisme/feuille-de-route/"
          date="2024"
          interpretation={{
            content: "Avancement vers les objectifs stratégiques de la Vision 2030.",
            context: "Avec 17.4M de touristes, le Maroc est à 67% de son objectif décennal (26M), en avance sur le planning.",
            utility: "Maintenir la mobilisation des acteurs publics et privés."
          }}
          isDarkMode={isDarkMode}
        >
          <div className="space-y-6 mt-6 px-2">
            <div>
              <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'} mb-1`}><span>Objectif: 26M Touristes</span> <span className="text-blue-400 font-bold">67%</span></div>
              <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-slate-200'} rounded-full h-3`}><div className="bg-blue-500 h-3 rounded-full relative" style={{ width: '67%' }}></div></div>
              <div className="text-[10px] text-right mt-1 text-gray-500">Réalisé: 17.4M</div>
            </div>
            <div>
              <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'} mb-1`}><span>Capacité: 350K Lits</span> <span className="text-purple-400 font-bold">82%</span></div>
              <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-slate-200'} rounded-full h-3`}><div className="bg-purple-500 h-3 rounded-full" style={{ width: '82%' }}></div></div>
              <div className="text-[10px] text-right mt-1 text-gray-500">Actuel: ~290K</div>
            </div>
          </div>
        </ChartCard>

        {/* 4. Jobs Stacked */}
        <ChartCard
          title="Création d'Emplois (K)"
          source="HCP & Ministère"
          link="https://mtaess.gov.ma/fr/tourisme/chiffres-cles/"
          date="2024"
          interpretation={{
            content: "Volume d'emplois générés (Directs et Indirects).",
            context: "827K emplois directs recensés en 2024. Le secteur fait vivre environ 2.5 millions de familles au total.",
            utility: "Impact social majeur et premier employeur de la jeunesse."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={jobCreationData}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
              <XAxis dataKey="name" stroke={theme.axis} />
              <YAxis stroke={theme.axis} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
              <Bar dataKey="value" fill="#EC4899" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="value" position="top" style={{ fontSize: 10, fill: theme.text, fontWeight: 'bold' }} formatter={(value) => `${value}K`} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 6. Roadmap Goals */}
        <ChartCard
          title="Objectifs Feuille de Route 2026"
          source="Chef du Gouvernement - Convention 2023-2026"
          link="https://www.cg.gov.ma/fr/node/11072"
          date="2024"
          interpretation={{
            content: "État des lieux par rapport aux objectifs court-terme (2026).",
            context: "L'objectif d'arrivées est quasi-atteint (17.4M vs 17.5M). L'effort doit se porter sur la recette moyenne et l'emploi.",
            utility: "Focus opérationnel pour les deux prochaines années."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart outerRadius="65%" data={roadmapGoalsData}>
              <PolarGrid stroke={theme.grid} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: theme.axis, fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} />
              <Radar name="Réalisé 2024" dataKey="2024" stroke="#10B981" fill="#10B981" fillOpacity={0.4} />
              <Radar name="Objectif 2026" dataKey="Objectif 2026" stroke={theme.textSecondary} fill={theme.textSecondary} fillOpacity={0.1} />
              <Legend wrapperStyle={{ fontSize: '10px', color: theme.textSecondary }} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 5. Budget */}
      <div className="col-span-full">
        <ChartCard
          title="Budget Stratégique 2023-2026"
          source="Gouvernement du Maroc"
          link="https://www.cg.gov.ma/fr/node/11072"
          date="2023-2026"
          interpretation={{
            content: "Enveloppe budgétaire dédiée à la nouvelle feuille de route.",
            context: "6.1 Milliards DH investis massivement dans la promotion, l'aérien et l'offre, pour sécuriser la croissance.",
            utility: "Garantie de l'engagement de l'État aux côtés des investisseurs privés."
          }}
          isDarkMode={isDarkMode}
        >
          <div className={`h-32 flex items-center justify-center space-x-16 rounded-xl ${isDarkMode ? 'bg-gray-900/30' : 'bg-slate-100'}`}>
            <div className="text-center group">
              <div className="flex items-center gap-2 justify-center">
                <span className="block text-5xl font-bold text-violet-500 mb-2 group-hover:scale-110 transition-transform">6.1</span>
                <span className="text-xl font-bold text-violet-400 self-end mb-4">MMDH</span>
              </div>
              <div className="text-xs uppercase tracking-widest text-gray-500">Investissement Public</div>
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}

function SourcesTab({ isDarkMode }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSources = sourcesList.filter(s =>
    s.chart.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className={`flex justify-between items-end p-6 rounded-2xl border ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div>
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Sources de Données & Méthodologie</h2>
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mt-2 max-w-xl`}>
            Toutes les données présentées dans ce tableau de bord proviennent d'organismes officiels et d'études reconnues.
            La transparence est au cœur de notre démarche d'analyse.
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Rechercher un indicateur..."
            className={`pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none w-72 shadow-inner border transition-colors ${isDarkMode ? 'bg-gray-900 border-gray-700 text-white placeholder:text-gray-600' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400'}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className={`rounded-2xl overflow-hidden border shadow-xl ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200'}`}>
        <table className={`w-full text-left text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
          <thead className={`font-bold uppercase tracking-wider text-xs ${isDarkMode ? 'bg-gray-900 text-gray-400' : 'bg-slate-50 text-slate-500'}`}>
            <tr>
              <th className="p-5">Graphique / KPI</th>
              <th className="p-5">Section</th>
              <th className="p-5">Source Principale</th>
              <th className="p-5">Date</th>
              <th className="p-5">Type</th>
              <th className="p-5 text-right">Accès</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDarkMode ? 'divide-gray-700/50' : 'divide-slate-100'}`}>
            {filteredSources.map((row, idx) => (
              <tr key={idx} className={`transition-colors group ${isDarkMode ? 'hover:bg-gray-700/30' : 'hover:bg-slate-50'}`}>
                <td className={`p-5 font-medium transition-colors ${isDarkMode ? 'text-white group-hover:text-violet-300' : 'text-slate-900 group-hover:text-violet-600'}`}>{row.chart}</td>
                <td className="p-5"><span className={`px-2 py-1 rounded border text-xs ${isDarkMode ? 'bg-gray-700/50 border-gray-600/50' : 'bg-slate-100 border-slate-200'}`}>{row.section}</span></td>
                <td className="p-5 flex items-center gap-2">
                  {row.source}
                  {row.type === 'Officiel' && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Source Officielle"></div>}
                </td>
                <td className="p-5 font-mono text-gray-400">{row.date}</td>
                <td className="p-5"><span className={`text-[10px] uppercase font-bold px-2 py-1 rounded border ${row.type === 'Officiel' ? (isDarkMode ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200') : (isDarkMode ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border-indigo-200')}`}>{row.type}</span></td>
                <td className="p-5 text-right">
                  <a href={row.link} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all text-xs font-medium ${isDarkMode ? 'bg-gray-700 hover:bg-violet-600 text-white' : 'bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-600'}`}>
                    <ExternalLink size={12} /> Ouvrir
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredSources.length === 0 && (
          <div className="p-12 text-center text-gray-500 flex flex-col items-center">
            <Search size={48} className="mb-4 opacity-20" />
            <p>Aucun résultat trouvé pour "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

// --- COMPARATOR DATA & LOGIC ---

// --- COMPARATOR DATA & LOGIC ---

const countriesData = [
  {
    name: 'Maroc',
    flag: '🇲🇦',
    tourists: '17.4M',
    revenue: '11.2',
    growth: '+12%',
    gdp_share: '7.5%',
    spend_per_tourist: '800$',
    hotel_invest: '2.5 Mds',
    safety_index: '82/100',
    color: '#8B5CF6',
    scores: { 'Stabilité': 85, 'Infra': 70, 'Fiscalité': 75, 'Talent': 60, 'Potentiel': 95, 'Sécurité': 82 },
    kpis: { Tourists: 17.4, Growth: 12, Revenue: 11.2, TaxRate: 20 },
  },
  {
    name: 'Tunisie',
    flag: '🇹🇳',
    tourists: '9.4M',
    revenue: '4.5',
    growth: '+5%',
    gdp_share: '6.0%',
    spend_per_tourist: '650$',
    hotel_invest: '0.8 Mds',
    safety_index: '60/100',
    color: '#F59E0B',
    scores: { 'Stabilité': 55, 'Infra': 60, 'Fiscalité': 80, 'Talent': 65, 'Potentiel': 65, 'Sécurité': 60 },
    kpis: { Tourists: 9.4, Growth: 5, Revenue: 4.5, TaxRate: 15 },
  },
  {
    name: 'Turquie',
    flag: '🇹🇷',
    tourists: '50.5M',
    revenue: '40.0',
    growth: '+8%',
    gdp_share: '8.0%',
    spend_per_tourist: '950$',
    hotel_invest: '5.0 Mds',
    safety_index: '65/100',
    color: '#10B981',
    scores: { 'Stabilité': 55, 'Infra': 85, 'Fiscalité': 80, 'Talent': 75, 'Potentiel': 85, 'Sécurité': 65 },
    kpis: { Tourists: 50.5, Growth: 8, Revenue: 40.0, TaxRate: 23 },
  },
  {
    name: 'Egypte',
    flag: '🇪🇬',
    tourists: '14.9M',
    revenue: '13.0',
    growth: '+25%',
    gdp_share: '7.0%',
    spend_per_tourist: '870$',
    hotel_invest: '3.0 Mds',
    safety_index: '50/100',
    color: '#EF4444',
    scores: { 'Stabilité': 45, 'Infra': 65, 'Fiscalité': 85, 'Talent': 65, 'Potentiel': 90, 'Sécurité': 50 },
    kpis: { Tourists: 14.9, Growth: 25, Revenue: 13.0, TaxRate: 22.5 },
  },
  {
    name: 'Espagne',
    flag: '🇪🇸',
    tourists: '85.0M',
    revenue: '92.0',
    growth: '+2%',
    gdp_share: '12.0%',
    spend_per_tourist: '1080$',
    hotel_invest: '10.0 Mds',
    safety_index: '95/100',
    color: '#3B82F6',
    scores: { 'Stabilité': 95, 'Infra': 95, 'Fiscalité': 50, 'Talent': 90, 'Potentiel': 40, 'Sécurité': 95 },
    kpis: { Tourists: 85.0, Growth: 2, Revenue: 92.0, TaxRate: 25 },
  }
];

function ComparatorTab({ isDarkMode }) {
  const [selectedCountries, setSelectedCountries] = useState(['Maroc', 'Turquie']);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const theme = isDarkMode ? THEME.dark : THEME.light;

  const toggleCountry = (country) => {
    if (selectedCountries.includes(country)) {
      if (selectedCountries.length > 1) { // Keep at least one
        setSelectedCountries(selectedCountries.filter(c => c !== country));
      }
    } else {
      if (selectedCountries.length < 3) {
        setSelectedCountries([...selectedCountries, country]);
      }
    }
  };

  const radarData = Object.keys(countriesData.find(c => c.name === 'Maroc').scores).map(axis => {
    const obj = { subject: axis };
    selectedCountries.forEach(cName => {
      const country = countriesData.find(d => d.name === cName);
      if (country) obj[cName] = country.scores[axis];
    });
    return obj;
  });

  const swot = { strengths: [], weaknesses: [] };
  const maroc = countriesData.find(c => c.name === 'Maroc');
  selectedCountries.forEach(cName => {
    if (cName === 'Maroc') return;
    const other = countriesData.find(d => d.name === cName);
    if (!other) return;
    if (maroc.scores['Stabilité'] > other.scores['Stabilité'] + 10) swot.strengths.push(`Stabilité politique supérieure à ${cName}`);
    if (maroc.scores['Potentiel'] > other.scores['Potentiel']) swot.strengths.push(`Plus fort potentiel de croissance que ${cName}`);
    if (maroc.kpis.TaxRate < other.kpis.TaxRate) swot.strengths.push(`Cadre fiscal plus attractif que ${cName}`);
    if (maroc.scores['Infra'] < other.scores['Infra']) swot.weaknesses.push(`Retard infrastructurel vs ${cName}`);
    if (maroc.scores['Talent'] < other.scores['Talent']) swot.weaknesses.push(`Vivier de talents plus restreint que ${cName}`);
  });


  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Selector */}
      <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200 shadow-sm'}`}>
        <h3 className={`text-sm font-bold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-3`}>Sélectionner les pays à comparer (Max 3)</h3>
        <div className="flex flex-wrap gap-2">
          {countriesData.map(country => (
            <button
              key={country.name}
              onClick={() => toggleCountry(country.name)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${selectedCountries.includes(country.name)
                ? 'bg-violet-600 text-white border-violet-500 shadow-lg shadow-violet-500/20'
                : isDarkMode ? 'bg-gray-700/50 text-gray-300 border-gray-600 hover:bg-gray-700' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
            >
              {country.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar */}
        <ChartCard
          title="Analyse Qualitative 360°"
          source="WEF TTDI 2024"
          date="2024"
          link="https://www.weforum.org/publications/travel-tourism-development-index-2024/"
          interpretation={{
            content: "Comparaison des piliers compétitifs (Score WEF normalisé 0-100).",
            context: "Dans l'Index WEF 2024, le Maroc (Rang 82) se distingue par sa Sécurité (5.75/7) et sa politique Priorité Tourisme, devançant ses concurrents régionaux sur la stabilité.",
            utility: "Visualiser les écarts structurels réels pour cibler les réformes prioritaires (Talents, Digital)."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart outerRadius="70%" data={radarData}>
              <PolarGrid stroke={theme.grid} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: theme.axis, fontSize: 10, fontWeight: 'bold' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
              {selectedCountries.map(cName => {
                const country = countriesData.find(d => d.name === cName);
                return (
                  <Radar key={cName} name={cName} dataKey={cName} stroke={country.color} fill={country.color} fillOpacity={0.2} />
                );
              })}
              <Legend wrapperStyle={{ color: theme.textSecondary }} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* SWOT */}
        <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700/50' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'}`}>
          <h3 className={`font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}><Lightbulb size={18} className="text-yellow-400" /> IA Analyst</h3>
          <div className="space-y-4">
            <div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1"><TrendingUp size={12} /> Avantages</div>
              {swot.strengths.length > 0 ? (
                <ul className="space-y-2">
                  {swot.strengths.map((s, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm p-2 rounded border ${isDarkMode ? 'text-gray-300 bg-emerald-500/5 border-emerald-500/10' : 'text-slate-700 bg-emerald-50 border-emerald-200'}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5"></div>
                      {s}
                    </li>
                  ))}
                </ul>
              ) : <div className="text-sm text-gray-500 italic">Aucun avantage majeur détecté.</div>}
            </div>
            <div>
              <div className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1"><Info size={12} /> Vigilance</div>
              {swot.weaknesses.length > 0 ? (
                <ul className="space-y-2">
                  {swot.weaknesses.map((s, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm p-2 rounded border ${isDarkMode ? 'text-gray-300 bg-orange-500/5 border-orange-500/10' : 'text-slate-700 bg-orange-50 border-orange-200'}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5"></div>
                      {s}
                    </li>
                  ))}
                </ul>
              ) : <div className="text-sm text-gray-500 italic">Aucune faiblesse majeure détectée.</div>}
            </div>
          </div>
        </div>
      </div>

      <div className={`overflow-hidden rounded-2xl border shadow-xl ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200'}`}>
        <table className={`w-full text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
          <thead>
            <tr className={isDarkMode ? 'bg-gray-900/80' : 'bg-slate-50'}>
              <th className={`p-4 text-left font-medium ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>Indicateur Clé</th>
              {selectedCountries.map(c => (
                <th key={c} className={`p-4 text-center font-bold text-lg ${c === 'Maroc' ? 'text-violet-500' : (isDarkMode ? 'text-white' : 'text-slate-800')}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${isDarkMode ? 'divide-gray-700/50' : 'divide-slate-200/50'}`}>
            {[
              { label: "Arrivées Touristes", key: 'tourists' },
              { label: "Revenus (Mds $)", key: 'revenue' },
              { label: "Croissance 2023-24", key: 'growth', color: true },
              { label: "Contribution PIB", key: 'gdp_share' },
              { label: "Dépense Moyenne", key: 'spend_per_tourist' },
              { label: "Investissement Hotelier", key: 'hotel_invest' },
              { label: "Index Sécurité", key: 'safety_index' },
            ].map((row, idx) => (
              <tr key={idx} className={`transition-colors ${isDarkMode ? 'hover:bg-gray-700/20' : 'hover:bg-slate-50'}`}>
                <td className={`p-4 font-medium ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>{row.label}</td>
                {selectedCountries.map(c => {
                  const countryData = countriesData.find(d => d.name === c);
                  return (
                    <td key={c} className={`p-4 text-center group ${c === 'Maroc' ? (isDarkMode ? 'bg-violet-500/5' : 'bg-violet-50/50') : ''}`}>
                      <span className={`font-bold ${row.color ? 'text-emerald-400' : (isDarkMode ? 'text-white' : 'text-slate-900')}`}>
                        {countryData[row.key]}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- SIMULATOR TAB ---

const scenariosData = {
  Pessimiste: {
    revenues: 180,
    jobs: '850K',
    gdp: '9.5%',
    risks: "Instabilité régionale, inflation persistante, retards d'infrastructures.",
    opps: "Développement du tourisme interne, diversification niches.",
    color: '#EF4444',
    data: [
      { year: '2024', revenu: 112, touristes: 17.4 },
      { year: '2025', revenu: 120, touristes: 18.0 },
      { year: '2026', revenu: 135, touristes: 19.0 },
      { year: '2027', revenu: 150, touristes: 20.0 },
      { year: '2028', revenu: 165, touristes: 21.0 },
      { year: '2029', revenu: 175, touristes: 21.5 },
      { year: '2030', revenu: 180, touristes: 22.0 },
    ],
  },
  Realiste: {
    revenues: 250,
    jobs: '1.1M',
    gdp: '11.0%',
    risks: "Dépendance marchés émetteurs, formation talents.",
    opps: "Synergies Mondial 2030, montée en gamme.",
    color: '#3B82F6',
    data: [
      { year: '2024', revenu: 112, touristes: 17.4 },
      { year: '2025', revenu: 130, touristes: 18.5 },
      { year: '2026', revenu: 160, touristes: 20.0 },
      { year: '2027', revenu: 190, touristes: 22.0 },
      { year: '2028', revenu: 220, touristes: 24.0 },
      { year: '2029', revenu: 240, touristes: 25.5 },
      { year: '2030', revenu: 250, touristes: 26.0 },
    ],
  },
  Optimiste: {
    revenues: 350,
    jobs: '1.5M',
    gdp: '13.0%',
    risks: "Surchauffe, pression ressources.",
    opps: "Leader tourisme durable, hub aérien.",
    color: '#10B981',
    data: [
      { year: '2024', revenu: 112, touristes: 17.4 },
      { year: '2025', revenu: 145, touristes: 19.5 },
      { year: '2026', revenu: 190, touristes: 22.5 },
      { year: '2027', revenu: 240, touristes: 26.0 },
      { year: '2028', revenu: 290, touristes: 29.5 },
      { year: '2029', revenu: 330, touristes: 32.0 },
      { year: '2030', revenu: 350, touristes: 34.0 },
    ],
  },
};

function SimulatorTab({ isDarkMode }) {
  const [selectedScenario, setSelectedScenario] = useState('Realiste');
  const theme = isDarkMode ? THEME.dark : THEME.light;

  const currentScenario = scenariosData[selectedScenario];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Scene Selector */}
      <div className="flex justify-center">
        <div className={`flex ${isDarkMode ? 'bg-gray-800 p-1' : 'bg-slate-200 p-1'} rounded-xl shadow-lg`}>
          {Object.keys(scenariosData).map((key) => (
            <button
              key={key}
              onClick={() => setSelectedScenario(key)}
              className={`px-6 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${selectedScenario === key
                ? (key === 'Optimiste' ? 'bg-emerald-600 text-white shadow-emerald-500/25' :
                  key === 'Pessimiste' ? 'bg-red-600 text-white shadow-red-500/25' :
                    'bg-blue-600 text-white shadow-blue-500/25') + ' shadow-lg scale-105'
                : isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
            >
              Scénario {key}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Numbers for Scenario */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-6 rounded-2xl border relative overflow-hidden group ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={64} className="text-blue-500" />
          </div>
          <div className={`text-sm font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-2`}>Revenus 2030 (Proj.)</div>
          <div className="text-4xl font-bold text-blue-500">{currentScenario.revenues} Mds MAD</div>
          <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-slate-400'} mt-2`}> Impact Direct devises</div>
        </div>
        <div className={`p-6 rounded-2xl border relative overflow-hidden group ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users size={64} className="text-purple-500" />
          </div>
          <div className={`text-sm font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-2`}>Emplois Totaux</div>
          <div className="text-4xl font-bold text-purple-500">{currentScenario.jobs}</div>
          <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-slate-400'} mt-2`}> Création nette vs 2024</div>
        </div>
        <div className={`p-6 rounded-2xl border relative overflow-hidden group ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp size={64} className="text-emerald-500" />
          </div>
          <div className={`text-sm font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-slate-500'} mb-2`}>Contribution PIB</div>
          <div className="text-4xl font-bold text-emerald-500">{currentScenario.gdp}</div>
          <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-slate-400'} mt-2`}> Objectif national: 12%</div>
        </div>
      </div>

      {/* Chart */}
      <div className={`${isDarkMode ? 'bg-gray-800/80 border-gray-700 shadow-[0_8px_30px_rgb(0,0,0,0.12)]' : 'bg-white border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'} backdrop-blur border p-4 rounded-xl shadow-lg flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300`}>
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <h3 className={`font-bold text-sm ${isDarkMode ? 'text-gray-100' : 'text-slate-800'}`}>
              Projection Comparée - Scénario {selectedScenario}
            </h3>
            <MethodologyButton scenario={selectedScenario} isDarkMode={isDarkMode} />
            <InterpretationButton
              text={{
                content: "Trajectoire des revenus touristiques selon les hypothèses retenues.",
                context: selectedScenario === 'Optimiste' ? "Suppose une accélération de la digitalisation et une stabilité géopolitique parfaite." :
                  selectedScenario === 'Pessimiste' ? "Prend en compte d'éventuels chocs externes (crises sanitaires, inflation durable)." : "Scénario central de la feuille de route gouvernementale.",
                utility: "Stress-tester le business plan des investisseurs face à la volatilité du marché."
              }}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
        <div className="flex-grow w-full">
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={currentScenario.data}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
              <XAxis dataKey="year" stroke={theme.axis} />
              <YAxis yAxisId="left" stroke={theme.axis} />
              <YAxis yAxisId="right" orientation="right" stroke={theme.axis} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
              <Legend wrapperStyle={{ color: theme.textSecondary }} />
              <Bar yAxisId="left" dataKey="revenu" fill={currentScenario.color} name="Revenus (Mds DH)" barSize={40} radius={[4, 4, 0, 0]} fillOpacity={0.8} />
              <Line yAxisId="right" type="monotone" dataKey="touristes" stroke="#9CA3AF" name="Touristes (Millions)" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <SourceLink source="MTAESS - Modèle Prédictif" link="https://mtaess.gov.ma" date="2024-2030" isDarkMode={isDarkMode} />
      </div>

      {/* Risks & Opps Text */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-red-900/10 border-red-500/20 h-full' : 'bg-red-50 border-red-200 h-full'}`}>
          <h4 className="text-red-500 font-bold mb-3 flex items-center gap-2 text-lg">
            <AlertTriangle className="animate-pulse" /> Risques Identifiés
          </h4>
          <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>{currentScenario.risks}</p>
        </div>
        <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-emerald-900/10 border-emerald-500/20 h-full' : 'bg-emerald-50 border-emerald-200 h-full'}`}>
          <h4 className="text-emerald-500 font-bold mb-3 flex items-center gap-2 text-lg">
            <Zap className="animate-pulse" /> Opportunités Clés
          </h4>
          <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>{currentScenario.opps}</p>
        </div>
      </div>
    </div>
  );
}




// --- MAIN APP ---

const Login = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      onLogin(true);
    } else {
      setError('Identifiants incorrects');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-2xl w-96 relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/20 ring-1 ring-white/10 backdrop-blur-xl p-4">
            <img src="/logo-dark.png" alt="Smart Tourism Logo" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-1">Smart Tourism</h2>
        <p className="text-gray-400 text-center text-xs uppercase tracking-widest mb-8">Maroc Dashboard</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Utilisateur</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-3 text-gray-500" size={16} />
              <input
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-700 text-white pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all placeholder:text-gray-600"
                placeholder="Nom d'utilisateur"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500" size={16} />
              <input
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-700 text-white pl-10 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all placeholder:text-gray-600"
                placeholder="Mot de passe"
              />
            </div>
          </div>

          {error && <div className="text-red-400 text-xs text-center bg-red-500/10 p-2 rounded border border-red-500/20">{error}</div>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-violet-500/25 transition-all transform hover:-translate-y-0.5"
          >
            Se Connecter
          </button>
        </form>
      </div>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const navItems = [
    { id: 'overview', label: "Vue d'Ensemble", icon: MapPin },
    { id: 'investment', label: "Investissement", icon: DollarSign },
    { id: 'impact', label: "Impact", icon: TrendingUp },
    { id: 'sources', label: "Sources", icon: LinkIcon },
    { id: 'comparator', label: "Comparateur", icon: Layers },
    { id: 'simulator', label: "Simulateur", icon: Activity },
  ];

  if (!isAuthenticated) return <Login onLogin={setIsAuthenticated} />;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-[#0B0F19] text-gray-100 selection:bg-violet-500/30' : 'bg-slate-100 text-slate-900 selection:bg-violet-500/30'}`}>

      {/* Header / Nav */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${isDarkMode ? 'border-gray-800 bg-[#0B0F19]/90 supports-[backdrop-filter]:bg-[#0B0F19]/60' : 'border-slate-200 bg-white/80 supports-[backdrop-filter]:bg-white/60'}`}>
        <div className="w-full px-6 flex justify-between items-center py-4">
          <div className="flex items-center gap-3">

            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-violet-500/0 rounded-xl blur-lg animate-pulse"></div>
              <img src={isDarkMode ? "/logo-dark.png" : "/logo-light.png"} alt="Logo" className="w-10 h-10 object-contain relative z-10" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400 leading-tight">
                Smart Tourism
              </h1>
              <div className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-bold">Maroc Dashboard</div>
            </div>
          </div>

          <nav className={`hidden md:flex p-1.5 rounded-xl border shadow-inner overflow-x-auto ${isDarkMode ? 'bg-gray-900/80 border-gray-800/60' : 'bg-slate-200/50 border-slate-200/60'}`}>
            {navItems.map(tab => {
              const isSpecial = tab.id === 'comparator' || tab.id === 'simulator';
              const isActive = activeTab === tab.id;

              let buttonClass = "flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ease-out border border-transparent whitespace-nowrap ";

              if (isActive) {
                buttonClass += "bg-violet-600 text-white shadow-md border-violet-500/50";
              } else if (isSpecial) {
                buttonClass += "bg-gradient-to-r from-pink-900/50 to-rose-900/50 text-pink-200 border-pink-500/30 hover:bg-pink-800/50 hover:text-white hover:border-pink-400";
              } else {
                buttonClass += isDarkMode ? "text-gray-400 hover:text-white hover:bg-gray-800" : "text-slate-500 hover:text-slate-900 hover:bg-white";
              }

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={buttonClass}
                >
                  <tab.icon size={16} className={isSpecial && !isActive ? 'text-pink-400' : ''} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700 text-yellow-400 hover:bg-gray-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              title={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${isDarkMode ? 'text-gray-300 bg-gray-800 hover:bg-gray-700 border-gray-700' : 'text-slate-600 bg-white hover:bg-slate-50 border-slate-200'}`}>
              <Download size={14} />
              <span>Export</span>
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors border border-red-500/20"
              title="Se déconnecter"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Content for Max Space Exploitation */}
      <main className="w-full px-6 py-6 pb-20">
        {activeTab === 'overview' && <OverviewTab isDarkMode={isDarkMode} />}
        {activeTab === 'investment' && <InvestmentTab isDarkMode={isDarkMode} />}
        {activeTab === 'impact' && <ImpactTab isDarkMode={isDarkMode} />}
        {activeTab === 'sources' && <SourcesTab isDarkMode={isDarkMode} />}
        {activeTab === 'comparator' && <ComparatorTab isDarkMode={isDarkMode} />}
        {activeTab === 'simulator' && <SimulatorTab isDarkMode={isDarkMode} />}
      </main>

    </div>
  );
}

export default App;
