/* ==========================================================================
   PRAJNA Institutional Telemetry Dataset Provider (Fresh State Container)
   Cleaned of hardcoded mock records. Ready to ingest custom datasets.
   ========================================================================== */

import { Role } from '../services/api';

export interface Performer {
  rank?: number;
  name: string;
  title?: string;
  dept?: string;
  score?: number;
  recentActivity?: string;
  activePulse?: boolean;
  avatarBg?: string;
  cadre?: string;
}

export interface Department {
  deptName: string;
  school: string;
  status: 'green' | 'amber' | 'red';
  badgeText: string;
  readinessScore: number;
  fdpPercent: number;
  publications: number;
}

export interface CampusTile {
  schoolName: string;
  readiness: number;
  naacStatus: string;
  highlight: string;
  accent: string;
}

export interface KPI {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendType: 'readiness' | 'positive' | 'warning' | 'negative' | 'purple';
  footer: string;
  accent: string;
}

export interface PulseDataset {
  label: string;
  data: number[];
  borderColor: string;
  backgroundColor?: string;
  fill?: boolean;
}

export interface PulseData {
  labels: string[];
  datasets: PulseDataset[];
}

export interface TableData {
  title: string;
  subtitle: string;
  columns: string[];
  rows: any[];
}

export interface CustomData {
  performers: Performer[];
  departments: Department[];
  campusTiles: CampusTile[];
  kpis: Record<string, KPI[]>;
  pulse: PulseData;
  tableData: Record<string, TableData>;
  riskRadar: any[];
}

export interface RoleMeta {
  title: string;
  badge: string;
  accent: string;
  ticker: string;
}

export interface UserDatasets {
  performers?: Performer[];
  departments?: Department[];
  campusTiles?: CampusTile[];
  kpis?: Record<string, KPI[]>;
  pulse?: PulseData;
  tableData?: Record<string, TableData>;
  riskRadar?: any[];
}

export const InstitutionalData = {
  activeYear: '2025-26',
  activeDept: 'all',
  activeCampus: 'main',

  // Custom datasets store (in-memory container for user-provided data)
  customData: {
    performers: [] as Performer[],
    departments: [] as Department[],
    campusTiles: [] as CampusTile[],
    kpis: {} as Record<string, KPI[]>,
    pulse: { labels: [], datasets: [] } as PulseData,
    tableData: {} as Record<string, TableData>,
    riskRadar: [] as any[]
  },

  roles: {
    director: {
      title: "Director's School & Department Suite",
      badge: "Director View",
      accent: "#0d6b63",
      ticker: "System Ready: Standby for custom institutional telemetry ingestion."
    },
    provc: {
      title: "Pro VC Cross-Campus Governance",
      badge: "Pro VC View",
      accent: "#0a564f",
      ticker: "System Ready: Standby for custom campus telemetry ingestion."
    },
    iqac: {
      title: "IQAC NAAC Quality & Accreditation Portal",
      badge: "IQAC View",
      accent: "#b49e7a",
      ticker: "System Ready: Standby for custom AQAR & NAAC dataset ingestion."
    }
  } as Record<Role, RoleMeta>,

  // Method to inject fresh user datasets dynamically
  loadUserDataSets: function(userDatasets: UserDatasets) {
    if (userDatasets.performers) this.customData.performers = userDatasets.performers;
    if (userDatasets.departments) this.customData.departments = userDatasets.departments;
    if (userDatasets.campusTiles) this.customData.campusTiles = userDatasets.campusTiles;
    if (userDatasets.kpis) this.customData.kpis = userDatasets.kpis;
    if (userDatasets.pulse) this.customData.pulse = userDatasets.pulse;
    if (userDatasets.tableData) this.customData.tableData = userDatasets.tableData;
    if (userDatasets.riskRadar) this.customData.riskRadar = userDatasets.riskRadar;
  },

  getTopPerformersByLevel: function(level?: string): Performer[] {
    if (this.customData.performers.length > 0) {
      if (!level || level === 'all') return this.customData.performers;
      return this.customData.performers.filter(p => p.cadre === level);
    }
    return [];
  },

  getFacultyPulseData: function(): PulseData {
    if (this.customData.pulse.labels && this.customData.pulse.labels.length > 0) {
      return this.customData.pulse;
    }
    return {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [
        { label: 'Scopus Publications', data: [0, 0, 0, 0], borderColor: '#1d4ed8', backgroundColor: 'rgba(29, 78, 216, 0.1)', fill: true },
        { label: 'FDP Completions', data: [0, 0, 0, 0], borderColor: '#15803d', fill: false }
      ]
    };
  },

  getRiskRadar: function(): any[] {
    return this.customData.riskRadar || [];
  },

  getCampusTiles: function(): CampusTile[] {
    return this.customData.campusTiles || [];
  },

  getTopFaculty: function() {
    return this.getTopPerformersByLevel('all').slice(0, 5).map(p => ({
      id: p.rank ? p.rank.toString() : '1',
      name: p.name,
      title: p.title || '',
      dept: p.dept || '',
      score: p.score || 0,
      achievement: p.recentActivity || '',
      activePulse: p.activePulse || false,
      avatarBg: p.avatarBg || '#1d4ed8'
    }));
  },

  getDepartmentCards: function(): Department[] {
    return this.customData.departments || [];
  },

  getDepartmentReadinessTimeData: function(timeRange?: string): PulseData {
    const depts = this.getDepartmentCards();
    const labels = depts.map(d => d.deptName);
    const dataValues = depts.map(d => d.readinessScore || 0);

    return {
      labels: labels.length > 0 ? labels : ['Pending Input'],
      datasets: [
        {
          label: 'Department Readiness Score (0-100)',
          data: dataValues.length > 0 ? dataValues : [0],
          borderColor: '#0d6b63',
          backgroundColor: '#0d6b63'
        }
      ]
    };
  },

  getKPIs: function(role: Role): KPI[] {
    if (this.customData.kpis[role]) {
      return this.customData.kpis[role];
    }
    // Clean default placeholders awaiting user data
    return [
      { id: 'kpi1', title: 'Telemetry Indicator 1', value: '--', trend: 'Standby', trendType: 'readiness', footer: 'Awaiting Dataset Input', accent: '#0d6b63' },
      { id: 'kpi2', title: 'Telemetry Indicator 2', value: '--', trend: 'Standby', trendType: 'readiness', footer: 'Awaiting Dataset Input', accent: '#15803d' },
      { id: 'kpi3', title: 'Telemetry Indicator 3', value: '--', trend: 'Standby', trendType: 'readiness', footer: 'Awaiting Dataset Input', accent: '#b49e7a' },
      { id: 'kpi4', title: 'Telemetry Indicator 4', value: '--', trend: 'Standby', trendType: 'readiness', footer: 'Awaiting Dataset Input', accent: '#b45309' }
    ];
  },

  getChartData: function(role: Role) {
    const defaultTimeData = this.getDepartmentReadinessTimeData('year');
    return {
      main: {
        title: "Academic Readiness Scorecard",
        subtitle: "Awaiting User Telemetry Dataset",
        type: 'bar',
        labels: defaultTimeData.labels,
        datasets: defaultTimeData.datasets
      },
      secondary: {
        title: "Distribution Metrics",
        subtitle: "Awaiting User Telemetry Dataset",
        type: 'doughnut',
        labels: ['Data Stream A', 'Data Stream B'],
        datasets: [{ data: [50, 50], backgroundColor: ['#0d6b63', '#15803d'] }]
      }
    };
  },

  getTableData: function(role: Role): TableData {
    if (this.customData.tableData[role]) {
      return this.customData.tableData[role];
    }
    return {
      title: "Strategic Governance Matrix",
      subtitle: "Awaiting user dataset upload or API synchronization",
      columns: ['Unit / Entity', 'Indicator A', 'Indicator B', 'Status'],
      rows: []
    };
  }
};
