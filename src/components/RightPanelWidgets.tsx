import React from 'react';
import { Card, Typography, Space, Tag, Avatar, Badge, Tooltip } from 'antd';
import {
  TrophyOutlined,
  WarningOutlined,
  InfoCircleOutlined,
  RightOutlined
} from '@ant-design/icons';
import { InstitutionalData } from '../data/institutionalData';
import { Role } from '../services/api';

const { Title, Text } = Typography;

interface RightPanelWidgetsProps {
  currentRole: Role;
  onTriggerAction: (actionName: string) => void;
}

const RightPanelWidgets: React.FC<RightPanelWidgetsProps> = ({ currentRole, onTriggerAction }) => {
  const topFaculty = InstitutionalData.getTopFaculty();
  const riskRadar = InstitutionalData.getRiskRadar();

  let actions: { title: string; sub: string; icon: string }[] = [];
  if (currentRole === 'director') {
    actions = [
      { title: "Review School Performance", sub: "Verify Criteria 1-5 sub-component scores across schools", icon: "🏫" },
      { title: "Departmental Grant Allocations", sub: "Approve ₹4.5 Cr lab equipment funding for CS & AI", icon: "🔬" },
      { title: "Global Ranking Benchmark", sub: "Compare against QS Asia Top 200 standards", icon: "🌐" }
    ];
  } else if (currentRole === 'provc') {
    actions = [
      { title: "Cross-Campus Audit Portal", sub: "Approve unified academic syllabus revisions", icon: "🌐" },
      { title: "Cross-Campus Exam Monitor", sub: "Review delayed semester evaluation results across campuses", icon: "🎓" },
      { title: "Inter-Campus Research CoE", sub: "Review joint faculty projects & workload audit", icon: "👨‍🏫" }
    ];
  } else {
    actions = [
      { title: "AQAR Final Readiness Verification", sub: "Seal data entries for Criteria 1 through 7", icon: "🛡️" },
      { title: "Schedule NAAC Academic Audit", sub: "Notify 12 departments for external NAAC peer audit", icon: "📅" },
      { title: "Student Feedback Analysis (SSS)", sub: "Analyze SSS feedback action taken reports", icon: "💬" }
    ];
  }

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      {/* Quick Action Workflows Card */}
      <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)' }} styles={{ body: { padding: '1.25rem' } }}>
        <Title level={5} style={{ margin: '0 0 0.85rem 0', fontSize: '0.95rem', fontWeight: 800 }}>
          Quick Action Workflows
        </Title>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          {actions.map((act, index) => (
            <Card
              key={index}
              hoverable
              size="small"
              style={{ borderRadius: 10, border: '1px solid #e2e8f0' }}
              styles={{ body: { padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.85rem' } }}
              onClick={() => onTriggerAction(act.title)}
            >
              <div style={{ width: 42, height: 42, borderRadius: 8, background: '#e0e7ff', color: '#4338ca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                {act.icon}
              </div>
              <div>
                <Text style={{ fontWeight: 800, fontSize: '0.925rem', display: 'block', color: '#0f172a' }}>{act.title}</Text>
                <Text type="secondary" style={{ fontSize: '0.78rem' }}>{act.sub}</Text>
              </div>
            </Card>
          ))}
        </Space>
      </Card>

      {/* Top 5 Faculty Performers Widget */}
      <Card style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)' }} styles={{ body: { padding: '1.25rem' } }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <Title level={5} style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <TrophyOutlined style={{ color: '#4338ca' }} /> Top 5 Faculty Performers
          </Title>
          <Tooltip title="PRAJNA Index evaluates research productivity, citation velocity, and mentorship impact">
            <Tag color="indigo" style={{ fontWeight: 800, cursor: 'help' }}>PRAJNA Index <InfoCircleOutlined /></Tag>
          </Tooltip>
        </div>

        <Space direction="vertical" size={10} style={{ width: '100%' }}>
          {topFaculty.map((f) => (
            <div
              key={f.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0.85rem',
                borderRadius: 8,
                background: '#f1f5f9',
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                transition: 'transform 0.18s ease'
              }}
              onClick={() => onTriggerAction(`Faculty Profile: ${f.name}`)}
            >
              <Space size={12} align="center">
                <Badge dot={f.activePulse} color="green" offset={[-2, 28]}>
                  <Avatar style={{ backgroundColor: f.avatarBg, fontWeight: 800, fontSize: '0.8rem' }}>
                    {f.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </Avatar>
                </Badge>
                <div>
                  <Text style={{ fontWeight: 800, fontSize: '0.9rem', display: 'block', color: '#0f172a' }}>{f.name}</Text>
                  <Text type="secondary" style={{ fontSize: '0.75rem' }}>{f.dept}</Text>
                  <Tag color="blue" style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: 2 }}>🏆 {f.achievement}</Tag>
                </div>
              </Space>

              <div style={{ textAlign: 'right' }}>
                <Text style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1d4ed8', display: 'block' }}>{f.score}</Text>
                <Text type="secondary" style={{ fontSize: '0.65rem', fontWeight: 800 }}>SCORE</Text>
              </div>
            </div>
          ))}
        </Space>
      </Card>

      {/* Institutional Risk Radar Widget */}
      <Card
        style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', borderTop: '5px solid #b91c1c' }}
        styles={{ body: { padding: '1.25rem' } }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <Title level={5} style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#b91c1c', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <WarningOutlined /> Institutional Risk Radar
          </Title>
          <Tooltip title="Units with overall readiness score falling below the 60/100 accreditation safety benchmark">
            <Tag color="error" style={{ fontWeight: 800, cursor: 'help' }}>Readiness &lt; 60 <InfoCircleOutlined /></Tag>
          </Tooltip>
        </div>

        <Space direction="vertical" size={10} style={{ width: '100%' }}>
          {riskRadar.map((r: any) => (
            <div
              key={r.id}
              style={{
                padding: '0.85rem',
                borderRadius: 8,
                background: '#fee2e2',
                border: '1px solid #fecaca',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <Text style={{ fontWeight: 800, fontSize: '0.9rem', display: 'block', color: '#0f172a' }}>{r.unitName}</Text>
                  <Text type="secondary" style={{ fontSize: '0.75rem' }}>{r.school}</Text>
                </div>
                <Tag color="red" style={{ fontWeight: 800, fontSize: '0.7rem' }}>{r.riskTag}</Tag>
              </div>

              <Text style={{ fontSize: '0.8rem', color: '#b91c1c', fontWeight: 600 }}>
                ⚠️ {r.riskReason}
              </Text>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.4rem', borderTop: '1px dashed #fca5a5' }}>
                <Text style={{ fontWeight: 800, color: '#b91c1c', fontSize: '0.8rem' }}>Score: {r.readiness} / 100</Text>
                <a style={{ fontWeight: 800, color: '#1d4ed8', fontSize: '0.8rem' }} onClick={() => onTriggerAction(`Risk Audit: ${r.unitName}`)}>
                  Audit Details <RightOutlined style={{ fontSize: '0.7rem' }} />
                </a>
              </div>
            </div>
          ))}
        </Space>
      </Card>
    </Space>
  );
};

export default RightPanelWidgets;
