import React, { useState } from 'react';
import { Card, Tabs, Row, Col, Typography, Tooltip, Space } from 'antd';
import { TrophyOutlined, InfoCircleOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { InstitutionalData } from '../data/institutionalData';

const { Title, Text } = Typography;

interface TopPerformersDirectoryProps {
  onSelectPerformer: (performerName: string) => void;
}

const TopPerformersDirectory: React.FC<TopPerformersDirectoryProps> = ({ onSelectPerformer }) => {
  const [activeTab, setActiveTab] = useState('all');

  const performers = InstitutionalData.getTopPerformersByLevel(activeTab);

  const tabItems = [
    { key: 'all', label: 'All Cadres' },
    { key: 'professors', label: 'Professors' },
    { key: 'associate', label: 'Associate Profs' },
    { key: 'assistant', label: 'Assistant Profs' }
  ];

  const getRankBadgeColor = (rank: number | undefined) => {
    if (rank === 1) return { bg: '#fef3c7', color: '#b45309', border: '#fde68a' };
    if (rank === 2) return { bg: '#f1f5f9', color: '#334155', border: '#cbd5e1' };
    if (rank === 3) return { bg: '#ffedd5', color: '#c2410c', border: '#fed7aa' };
    return { bg: '#f3e8ff', color: '#6b21a8', border: '#e9d5ff' };
  };

  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
        marginBottom: '1.75rem'
      }}
      styles={{ body: { padding: '1.5rem 1.65rem' } }}
    >
      {/* Card Header with Tabs */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <Title level={4} style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrophyOutlined style={{ color: '#6b21a8' }} /> Top Performers Directory & Academic Excellence Index
          </Title>
          <Text type="secondary" style={{ fontSize: '0.85rem' }}>
            Ranked faculty directory filtered by academic level cadres with PRAJNA score telemetry, department, and recent achievements
          </Text>
        </div>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          type="card"
          size="small"
          style={{ marginBottom: 0 }}
        />
      </div>

      {/* Performers Cards Grid */}
      <Row gutter={[16, 16]}>
        {performers.map((p) => {
          const badgeStyle = getRankBadgeColor(p.rank);
          return (
            <Col xs={24} md={12} lg={8} key={p.rank}>
              <Card
                hoverable
                style={{
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                styles={{ body: { padding: '1.25rem' } }}
                onClick={() => onSelectPerformer(`Faculty Dossier: ${p.name}`)}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <Space size={12} align="start">
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: badgeStyle.bg,
                      color: badgeStyle.color,
                      border: `1px solid ${badgeStyle.border}`,
                      fontWeight: 800,
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      #{p.rank}
                    </div>
                    <div>
                      <Title level={5} style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{p.name}</Title>
                      <Text type="secondary" style={{ fontSize: '0.78rem' }}>{p.title}</Text>
                    </div>
                  </Space>

                  <Tooltip title="PRAJNA Index evaluates individual faculty research productivity, citation velocity, and mentorship impact">
                    <div style={{ textAlign: 'right', cursor: 'help' }}>
                      <Text style={{ fontSize: '1.35rem', fontWeight: 800, color: '#4338ca', display: 'block', lineHeight: 1 }}>{p.score}</Text>
                      <Text type="secondary" style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>
                        PRAJNA Index <InfoCircleOutlined style={{ fontSize: '0.65rem' }} />
                      </Text>
                    </div>
                  </Tooltip>
                </div>

                <div style={{ background: '#f1f5f9', padding: '0.85rem', borderRadius: 8, fontSize: '0.85rem', marginBottom: '0.85rem', lineHeight: 1.45 }}>
                  <strong>🏆 Recent Activity:</strong> {p.recentActivity}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
                  <span><EnvironmentOutlined /> {p.dept}</span>
                  <Text style={{ color: '#4338ca', fontWeight: 700 }}>{(p as any).school || ''}</Text>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Card>
  );
};

export default TopPerformersDirectory;
