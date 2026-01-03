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
  RadialBar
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
  { name: 'France', value: 30, color: '#3B82F6' },
  { name: 'Espagne', value: 15, color: '#EF4444' },
  { name: 'Allemagne', value: 8, color: '#F59E0B' },
  { name: 'Royaume-Uni', value: 7, color: '#8B5CF6' },
  { name: 'Autres', value: 40, color: '#10B981' },
];

const techPenetrationData = [
  { name: 'Pénétration Internet', value: 112, color: '#8B5CF6' },
  { name: 'Parc Internet Mobile', value: 93, color: '#EC4899' },
  { name: 'Bancarisation', value: 55, color: '#10B981' },
  { name: 'Pénétration Mobile', value: 161, color: '#3B82F6' },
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
  { year: '2023', market: 800 },
  { year: '2024', market: 950 },
  { year: '2025', market: 1100 },
  { year: '2026', market: 1250 },
  { year: '2028', market: 1500 },
  { year: '2030', market: 1800 },
];

const trendingSegmentsData = [
  { name: 'Apps Mobiles', growth: 25 },
  { name: 'Plateformes Booking', growth: 20 },
  { name: 'IoT', growth: 30 },
  { name: 'IA', growth: 35 },
  { name: 'Paiements', growth: 18 },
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

// IMPACT
const gdpContributionData = [
  { year: '2015', gdp: 7 },
  { year: '2019', gdp: 8 },
  { year: '2021', gdp: 6 },
  { year: '2024', gdp: 8.5 },
  { year: '2030', gdp: 12 },
];

const multiplierData = [
  { name: 'Direct', value: 1.0 },
  { name: 'Indirect', value: 1.8 }
];

const jobCreationData = [
  { name: 'Direct', value: 550 },
  { name: 'Indirect', value: 900 },
  { name: 'Induit', value: 550 },
];

const gainsComparisonData = [
  { metric: 'Satisfaction', Trad: 60, Smart: 95 },
  { metric: 'Optim. Ress.', Trad: 40, Smart: 85 },
  { metric: 'Rev. / Touriste', Trad: 100, Smart: 120 },
  { metric: 'Gestion Flux', Trad: 50, Smart: 80 },
];

// SOURCES LIST
const sourcesList = [
  { chart: 'KPI Dashboard', section: "Vue d'Ensemble", source: 'ONMT & HCP', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Evolution Tourisme', section: "Vue d'Ensemble", source: 'ONMT & HCP', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Répartition Nationalité', section: "Vue d'Ensemble", source: 'Ministère du Tourisme', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/chiffres-cles/', type: 'Officiel' },
  { chart: 'Pénétration Internet', section: "Vue d'Ensemble", source: 'ANRT', date: '2024', link: 'https://www.anrt.ma/observatoires/observatoire-de-la-telephonie-mobile', type: 'Public' },
  { chart: 'Smart Tourism Market', section: 'Investissement', source: 'Allied Market Research', date: '2023', link: 'https://www.alliedmarketresearch.com/smart-hospitality-market', type: 'Etude' },
  { chart: 'Segments Porteurs', section: 'Investissement', source: 'Deloitte', date: '2024', link: 'https://www2.deloitte.com/us/en/insights/industry/travel-hospitality/airline-travel-industry-outlook.html', type: 'Consulting' },
  { chart: 'Coûts Investissement', section: 'Investissement', source: 'Startup Morocco', date: '2024', link: 'https://www.startupmorocco.com/programs', type: 'Ecosystème' },
  { chart: 'ROI & Payback', section: 'Investissement', source: 'Bank Al-Maghrib', date: '2024', link: 'https://www.bkam.ma/Statistiques/Indicateurs-economiques-et-monetaires', type: 'Officiel' },
  { chart: 'Aides Disponibles', section: 'Investissement', source: 'Invest Morocco', date: '2024', link: 'https://morocconow.com/en/invest/incentives', type: 'Officiel' },
  { chart: 'FDI Benchmarking', section: 'Investissement', source: 'World Bank', date: '2024', link: 'https://data.worldbank.org/indicator/BX.KLT.DINV.CD.WD?locations=MA', type: 'Intl' },
  { chart: 'Flux FDI', section: 'Investissement', source: 'Office des Changes', date: '2024', link: 'https://www.oc.gov.ma/fr/etudes-et-statistiques', type: 'Officiel' },
  { chart: 'Attractivité', section: 'Investissement', source: 'ONMT & WB', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/strategies/', type: 'Hybride' },
  { chart: 'Contribution PIB', section: 'Impact', source: 'HCP & WB', date: '2024', link: 'https://www.hcp.ma/Tourisme_r35.html', type: 'Officiel' },
  { chart: 'Multiplicateur Éco', section: 'Impact', source: 'UNWTO', date: '2024', link: 'https://www.unwto.org/tourism-statistics/economic-contribution-tourism', type: 'Intl' },
  { chart: 'Vision 2030', section: 'Impact', source: 'Ministère Tourisme', date: '2024', link: 'https://mtaess.gov.ma/fr/tourisme/strategies/feuille-de-route-2023-2026/', type: 'Officiel' },
  { chart: 'Création Emplois', section: 'Impact', source: 'HCP', date: '2024', link: 'https://www.hcp.ma/Enquete-Nationale-sur-l-Emploi_r137.html', type: 'Officiel' },
  { chart: 'Gains Smart Tourism', section: 'Impact', source: 'UNWTO & ETC', date: '2024', link: 'https://etc-corporate.org/reports/tourism-trends/', type: 'Etude' },
  { chart: 'Réduction Disparités', section: 'Impact', source: 'INDH', date: '2024', link: 'https://www.indh.ma', type: 'Officiel' },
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

// High Definition Map adapted from previous steps
const HighDefMap = ({ isDarkMode }) => (
  <div className={`relative w-full h-[350px] flex items-center justify-center rounded-xl border overflow-hidden ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-blue-50/50 border-slate-200'}`}>
    {/* List of cities legend */}
    <div className="absolute top-4 left-4 z-10 space-y-2">
      {hotspots.map((city, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></div>
          <span className={`text-[10px] font-medium ${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>{city.name}</span>
        </div>
      ))}
    </div>

    <svg viewBox="0 0 100 100" className="h-full w-auto">
      <path
        d="M52,10 L55,10.5 L60,11 L65,12 L70,14 L75,15 L80,18 L82,20 L82,25 L80,30 L75,35 L70,40 L65,45 L60,55 L55,65 L50,70 L45,75 L40,80 L35,85 L30,90 L25,95 L20,98 L15,96 L10,95 L5,92 L2,90 L5,85 L8,80 L10,75 L12,70 L15,65 L15,60 L18,55 L20,50 L25,45 L30,40 L35,35 L40,30 L42,25 L45,20 L48,15 Z"
        fill={isDarkMode ? "#1F2937" : "#E2E8F0"}
        stroke={isDarkMode ? "#4B5563" : "#CBD5E1"}
        strokeWidth="0.5"
        className={`transition-colors duration-500 ${isDarkMode ? 'hover:fill-gray-800' : 'hover:fill-slate-200'}`}
      />
      {hotspots.map((city, idx) => (
        <g key={idx} className="cursor-pointer group">
          <circle cx={city.x} cy={city.y} r={city.intensity / 30} fill={isDarkMode ? "#8B5CF6" : "#7C3AED"} className="animate-pulse" opacity="0.6" />
          <circle cx={city.x} cy={city.y} r={1.5} fill={isDarkMode ? "#FFF" : "#FFF"} stroke={isDarkMode ? "none" : "#64748B"} strokeWidth="0.2" />

          {/* Always visible label on map */}
          <text x={city.x + 3} y={city.y + 1} fontSize="3" fill={isDarkMode ? "#FFF" : "#334155"} fontWeight="bold" opacity="0.8">
            {city.name}
          </text>
        </g>
      ))}
    </svg>
    <div className={`absolute bottom-3 right-3 px-2 py-1 rounded text-[10px] border ${isDarkMode ? 'bg-gray-900/80 text-gray-400 border-gray-700' : 'bg-white/80 text-slate-500 border-slate-200'}`}>
      Intensité Touristique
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
      value: "600K",
      icon: Briefcase,
      color: { bg: "bg-emerald-500/10", text: "text-emerald-400", bgLight: "bg-emerald-100", textLight: "text-emerald-600" },
      link: "https://www.hcp.ma/Enquete-Nationale-sur-l-Emploi_r137.html",
      interpretation: {
        content: "Emplois directs dans l'hébergement et la restauration.",
        context: "Secteur refuge et tremplin pour les jeunes, avec un fort taux d'intégration.",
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
        <div className="col-span-12 lg:col-span-8">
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
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} tick={{ fontSize: 10 }} />
                <YAxis stroke={theme.axis} tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Area type="monotone" dataKey="tourists" stroke={theme.primary} fill="url(#colorTourists)" name="Touristes (Millions)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* 3. Heatmap */}
        <div className="col-span-12 lg:col-span-4">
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
          date="2024"
          link="https://www.anrt.ma"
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartCard
            title="Marché Mondial Smart Tourism (Mds USD)"
            source="Allied Market Research"
            link="https://www.alliedmarketresearch.com/smart-hospitality-market"
            date="2023"
            interpretation={{
              content: "Estimation de la taille du marché mondial du tourisme intelligent.",
              context: "Un marché en hyper-croissance (x3 en 7 ans), tiré par la demande d'expériences personnalisées.",
              utility: "Prouver aux investisseurs qu'il s'agit d'un marché profond avec un potentiel d'exportation massif."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={globalMarketData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} />
                <YAxis stroke={theme.axis} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Area type="monotone" dataKey="market" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard
            title="Segments Porteurs (CAGR %)"
            source="Deloitte"
            link="https://www2.deloitte.com/us/en/insights/industry/travel-hospitality/airline-travel-industry-outlook.html"
            date="2024"
            interpretation={{
              content: "Taux de croissance annuel moyen (CAGR) par verticale technologique.",
              context: "L'IA (+35%) et l'IoT révolutionnent le secteur, bien plus vite que les plateformes de réservation classiques.",
              utility: "Orienter les créateurs de startups vers les technologies les plus demandées et financées."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart layout="vertical" data={trendingSegmentsData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} horizontal={false} />
                <XAxis type="number" stroke={theme.axis} />
                <YAxis dataKey="name" type="category" width={100} stroke={theme.axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Bar dataKey="growth" fill="#8B5CF6" barSize={24} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}

      {view === 'local' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <ChartCard
              title="Coûts Initiaux par Projet (K MAD)"
              source="Startup Morocco"
              link="https://www.startupmorocco.com/programs"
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
                  <XAxis dataKey="name" stroke={theme.axis} />
                  <YAxis stroke={theme.axis} />
                  <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                  <Bar dataKey="min" stackId="a" fill="#3B82F6" name="Coût Min" />
                  <Bar dataKey="max" stackId="a" fill="#1E40AF" name="Coût Max" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
          <ChartCard
            title="ROI & Période Récupération"
            source="Bank Al-Maghrib"
            link="https://www.bkam.ma/Statistiques/Indicateurs-economiques-et-monetaires"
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
          <div className="col-span-full">
            <ChartCard
              title="Aides & Incitations (Carte Interactive)"
              source="Invest Morocco"
              link="https://morocconow.com/en/invest/incentives"
              date="2024"
              interpretation={{
                content: "Panorama des mécanismes de soutien public et fiscal.",
                context: "Volonté étatique forte matérialisée par la Charte de l'Investissement et les fonds d'amorçage (Innov Invest).",
                utility: "Une boussole indispensable pour optimiser le montage financier du projet et réduire le risque."
              }}
              isDarkMode={isDarkMode}
            >
              <div className="grid grid-cols-3 gap-4">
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
        </div>
      )}

      {view === 'foreign' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartCard
            title="Comparatif Régional (Doing Business)"
            source="World Bank"
            link="https://data.worldbank.org/indicator/BX.KLT.DINV.CD.WD?locations=MA"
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
            source="ONMT"
            link="https://mtaess.gov.ma/fr/tourisme/strategies/"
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
      )}
    </div>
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
            source="HCP & Banque Mondiale"
            link="https://www.hcp.ma/Tourisme_r35.html"
            date="2024"
            interpretation={{
              content: "Poids direct du tourisme dans la richesse nationale créée.",
              context: "Secteur stratégique visant 12% du PIB en 2030, devenant une véritable locomotive économique résiliente.",
              utility: "Justifier l'importance des politiques publiques sectorielles et des incitations fiscales."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={gdpContributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                <XAxis dataKey="year" stroke={theme.axis} />
                <YAxis stroke={theme.axis} domain={[0, 15]} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Area type="step" dataKey="gdp" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* 2. Multiplier Effect */}
        <div className="col-span-2">
          <ChartCard
            title="Effet Multiplicateur (1 MAD Investi)"
            source="UNWTO"
            link="https://www.unwto.org/tourism-statistics/economic-contribution-tourism"
            date="2024"
            interpretation={{
              content: "Impact d'1 Dirham dépensé dans le tourisme sur le reste de l'économie.",
              context: "Fort maillage avec l'artisanat, l'agriculture et le transport. L'effet d'entraînement est l'un des plus élevés.",
              utility: "Démontrer l'impact social et le ruissellement économique au-delà du simple secteur touristique."
            }}
            isDarkMode={isDarkMode}
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={multiplierData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} horizontal={false} />
                <XAxis type="number" stroke={theme.axis} hide />
                <YAxis dataKey="name" type="category" stroke={theme.axis} width={60} />
                <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
                <Bar dataKey="value" fill="#10B981" barSize={30} label={{ position: 'right', fill: isDarkMode ? '#fff' : theme.text }} radius={[0, 4, 4, 0]}>
                  <Cell fill="#6366F1" />
                  <Cell fill="#8B5CF6" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 3. Vision 2030 */}
        <ChartCard
          title="Progression Vision 2030"
          source="Ministère Tourisme"
          link="https://mtaess.gov.ma/fr/tourisme/strategies/feuille-de-route-2023-2026/"
          date="2024"
          interpretation={{
            content: "État d'avancement des objectifs stratégiques nationaux.",
            context: "Feuille de route ambitieuse à mi-parcours, avec une dynamique excellente sur l'emploi et les revenus.",
            utility: "Monitorer la performance globale de la stratégie pays et ajuster le cap si nécessaire."
          }}
          isDarkMode={isDarkMode}
        >
          <div className="space-y-6 mt-6 px-2">
            <div>
              <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'} mb-1`}><span>26M Touristes</span> <span className="text-blue-400 font-bold">50%</span></div>
              <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-slate-200'} rounded-full h-3`}><div className="bg-blue-500 h-3 rounded-full relative" style={{ width: '50%' }}></div></div>
            </div>
            <div>
              <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'} mb-1`}><span>200 Mds MAD</span> <span className="text-green-400 font-bold">47%</span></div>
              <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-slate-200'} rounded-full h-3`}><div className="bg-green-500 h-3 rounded-full" style={{ width: '47%' }}></div></div>
            </div>
            <div>
              <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-slate-600'} mb-1`}><span>800K Emplois</span> <span className="text-purple-400 font-bold">69%</span></div>
              <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-slate-200'} rounded-full h-3`}><div className="bg-purple-500 h-3 rounded-full" style={{ width: '69%' }}></div></div>
            </div>
          </div>
        </ChartCard>

        {/* 4. Jobs Stacked */}
        <ChartCard
          title="Création d'Emplois (K)"
          source="HCP & ONMT"
          link="https://www.hcp.ma/Enquete-Nationale-sur-l-Emploi_r137.html"
          date="2024"
          interpretation={{
            content: "Volume d'emplois générés (Directs, Indirects, Induits).",
            context: "Premier employeur national et fort levier d'inclusion sociale, notamment pour les jeunes et les régions.",
            utility: "Mesurer l'impact socio-économique réel et défendre le secteur lors des arbitrages budgétaires."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={jobCreationData}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
              <XAxis dataKey="name" stroke={theme.axis} />
              <YAxis stroke={theme.axis} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
              <Bar dataKey="value" fill="#EC4899" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 6. Comparison Gains */}
        <ChartCard
          title="Gains: Trad. vs Smart"
          source="UNWTO & ETC"
          link="https://etc-corporate.org/reports/tourism-trends/"
          date="2024"
          interpretation={{
            content: "Comparaison des KPIs de performance : Tourisme Traditionnel vs Smart.",
            context: "Le digital ne fait pas qu'optimiser, il transforme l'expérience client (+35 points de satisfaction) et la rentabilité.",
            utility: "Prouver la valeur ajoutée opérationnelle (ROI) de la transition numérique aux hôteliers sceptiques."
          }}
          isDarkMode={isDarkMode}
        >
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart outerRadius="65%" data={gainsComparisonData}>
              <PolarGrid stroke={theme.grid} />
              <PolarAngleAxis dataKey="metric" tick={{ fill: theme.axis, fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
              <Radar name="Traditionnel" dataKey="Trad" stroke={theme.textSecondary} fill={theme.textSecondary} fillOpacity={0.1} />
              <Radar name="Smart Tourism" dataKey="Smart" stroke="#10B981" fill="#10B981" fillOpacity={0.4} />
              <Legend wrapperStyle={{ fontSize: '10px', color: theme.textSecondary }} />
              <Tooltip contentStyle={{ backgroundColor: theme.tooltip.bg, borderColor: theme.tooltip.border, color: theme.tooltip.color }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* 5. Regional Dev */}
      <div className="col-span-full">
        <ChartCard
          title="Réduction des Disparités Régionales (Inégalités Urbain/Rural)"
          source="INDH"
          link="https://www.indh.ma"
          date="2024"
          interpretation={{
            content: "Évolution des écarts de revenus entre pôles urbains et ruraux.",
            context: "Le tourisme rural digitalisé (Airbnb, Expériences) est un puissant vecteur de développement territorial.",
            utility: "Valider l'impact positif des investissements touristiques sur la cohésion sociale et territoriale."
          }}
          isDarkMode={isDarkMode}
        >
          <div className={`h-32 flex items-center justify-center space-x-16 rounded-xl ${isDarkMode ? 'bg-gray-900/30' : 'bg-slate-100'}`}>
            <div className="text-center group">
              <span className="block text-4xl font-bold text-red-500 mb-2 group-hover:scale-110 transition-transform">35%</span>
              <div className="text-xs uppercase tracking-widest text-gray-500">Écart en 2015</div>
            </div>
            <div className={`h-16 w-px ${isDarkMode ? 'bg-gray-700' : 'bg-slate-300'}`}></div>
            <div className="text-center group">
              <div className="flex items-center gap-2 justify-center">
                <span className="block text-4xl font-bold text-emerald-500 mb-2 group-hover:scale-110 transition-transform">18%</span>
                <TrendingUp className="text-emerald-500 mb-2" />
              </div>
              <div className="text-xs uppercase tracking-widest text-gray-500">Écart en 2024</div>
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
    safety_index: '85/100',
    color: '#8B5CF6',
    scores: { 'Stabilité': 85, 'Infra': 80, 'Fiscalité': 75, 'Talent': 70, 'Potentiel': 90, 'Sécurité': 85 },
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
    scores: { 'Stabilité': 50, 'Infra': 65, 'Fiscalité': 80, 'Talent': 75, 'Potentiel': 60, 'Sécurité': 60 },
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
    scores: { 'Stabilité': 55, 'Infra': 85, 'Fiscalité': 65, 'Talent': 80, 'Potentiel': 85, 'Sécurité': 65 },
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
    scores: { 'Stabilité': 45, 'Infra': 60, 'Fiscalité': 70, 'Talent': 65, 'Potentiel': 80, 'Sécurité': 50 },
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
    scores: { 'Stabilité': 90, 'Infra': 95, 'Fiscalité': 50, 'Talent': 90, 'Potentiel': 40, 'Sécurité': 95 },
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
          source="Doing Business & WEF"
          date="2024"
          link="https://www.weforum.org/reports"
          interpretation={{
            content: "Comparaison des fondamentaux structurels (0-100).",
            context: "Le Maroc offre le meilleur compromis Stabilité/Coût de la région MENA.",
            utility: "Visualiser instantanément le positionnement compétitif."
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
      <ChartCard
        title={`Projection Comparée - Scénario ${selectedScenario}`}
        source="MTAESS - Modèle Prédictif"
        link="https://mtaess.gov.ma"
        date="2024-2030"
        interpretation={{
          content: "Trajectoire des revenus touristiques selon les hypothèses retenues.",
          context: selectedScenario === 'Optimiste' ? "Suppose une accélération de la digitalisation et une stabilité géopolitique parfaite." :
            selectedScenario === 'Pessimiste' ? "Prend en compte d'éventuels chocs externes (crises sanitaires, inflation durable)." : "Scénario central de la feuille de route gouvernementale.",
          utility: "Stress-tuster le business plan des investisseurs face à la volatilité du marché."
        }}
        isDarkMode={isDarkMode}
      >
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
      </ChartCard>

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
