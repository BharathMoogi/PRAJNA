import React from 'react';
import { Card, Row, Col, Typography, Space, Button } from 'antd';
import { LineChartOutlined } from '@ant-design/icons';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  ArcElement,
  Title as ChartTitle,
  Tooltip as ChartTooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2';
import { InstitutionalData } from '../data/institutionalData';
import { Role } from '../services/api';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  ArcElement,
  ChartTitle,
  ChartTooltip,
  Legend,
  Filler
);

const { Title: AntTitle, Text } = Typography;

interface AnalyticsChartsProps {
  currentRole: Role;
  timeFilter: string;
  setTimeFilter: (filter: string) => void;
}

const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ currentRole, timeFilter, setTimeFilter }) => {
  const chartData = InstitutionalData.getChartData(currentRole);
  const pulseData = InstitutionalData.getFacultyPulseData();

  const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 650, easing: 'easeOutQuart' as const },
    plugins: {
      legend: { position: 'top' as const, align: 'end' as const, labels: { usePointStyle: true, font: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' as const } } }
    }
  };

  const mainOptions: any = {
    ...commonChartOptions,
    scales: chartData.main.type === 'radar' ? {
      r: { angleLines: { color: '#e2e8f0' }, grid: { color: '#e2e8f0' }, suggestedMin: 2.5, suggestedMax: 4.0 }
    } : {
      x: { grid: { display: false } },
      y: { grid: { color: '#f1f5f9' }, border: { dash: [4, 4] } }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '1.75rem' }}>
      {/* Analytics Row: Main Chart + Secondary Chart */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card
            style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', height: '100%' }}
            styles={{ body: { padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' } }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div>
                <AntTitle level={4} style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{chartData.main.title}</AntTitle>
                <Text type="secondary" style={{ fontSize: '0.85rem' }}>{chartData.main.subtitle}</Text>
              </div>

              {currentRole === 'director' && (
                <Space size={4} style={{ background: '#f1f5f9', padding: 3, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                  <Button size="small" type={timeFilter === 'month' ? 'primary' : 'text'} onClick={() => setTimeFilter('month')} style={{ fontWeight: 700, fontSize: '0.75rem' }}>30 Days</Button>
                  <Button size="small" type={timeFilter === 'quarter' ? 'primary' : 'text'} onClick={() => setTimeFilter('quarter')} style={{ fontWeight: 700, fontSize: '0.75rem' }}>Quarter</Button>
                  <Button size="small" type={timeFilter === 'year' ? 'primary' : 'text'} onClick={() => setTimeFilter('year')} style={{ fontWeight: 700, fontSize: '0.75rem' }}>Year</Button>
                </Space>
              )}
            </div>

            <div style={{ position: 'relative', height: 320, width: '100%' }}>
              {chartData.main.type === 'bar' && <Bar data={chartData.main as any} options={mainOptions} />}
              {chartData.main.type === 'radar' && <Radar data={chartData.main as any} options={mainOptions} />}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', height: '100%' }}
            styles={{ body: { padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' } }}
          >
            <div style={{ marginBottom: '1.25rem' }}>
              <AntTitle level={4} style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{chartData.secondary.title}</AntTitle>
              <Text type="secondary" style={{ fontSize: '0.85rem' }}>{chartData.secondary.subtitle}</Text>
            </div>

            <div style={{ position: 'relative', height: 320, width: '100%' }}>
              <Doughnut data={chartData.secondary as any} options={{ ...commonChartOptions, cutout: '72%' }} />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Shared Widget: Faculty Activity Pulse (Multi-Series Line Chart) */}
      <Card
        style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)' }}
        styles={{ body: { padding: '1.5rem' } }}
      >
        <div style={{ marginBottom: '1.25rem' }}>
          <AntTitle level={4} style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <LineChartOutlined style={{ color: '#1d4ed8' }} /> Faculty Activity Pulse (Weekly Velocity)
          </AntTitle>
          <Text type="secondary" style={{ fontSize: '0.85rem' }}>
            Weekly multi-series track of academic events: Scopus Publications, FDP Completions, and Grants/Achievements
          </Text>
        </div>

        <div style={{ position: 'relative', height: 260, width: '100%' }}>
          <Line data={pulseData as any} options={commonChartOptions} />
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsCharts;
