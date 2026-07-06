import React from 'react';
import { Card, Row, Col, Typography, Button, Space, Tooltip, Tag, message } from 'antd';
import {
  RobotOutlined,
  FilePdfOutlined,
  MailOutlined,
  CopyOutlined,
  InfoCircleOutlined,
  ArrowUpOutlined
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

interface WeeklyExecutiveSummaryProps {
  onOpenEmailModal: () => void;
}

const WeeklyExecutiveSummary: React.FC<WeeklyExecutiveSummaryProps> = ({ onOpenEmailModal }) => {
  const handleDownloadPdf = () => {
    message.loading({ content: 'Generating Weekly Executive Summary PDF Dossier...', key: 'pdf' });
    setTimeout(() => {
      message.success({ content: 'PDF Dossier downloaded: PRAJNA_Weekly_Summary_June29.pdf', key: 'pdf' });
    }, 1200);
  };

  const handleCopyText = () => {
    const text = "Executive Brief: Institutional readiness velocity surged by +3.4% this week following the completion of AQAR Criteria 1–5 internal peer reviews. Research output remained exceptionally strong with 35 new Scopus-indexed papers published. Faculty development participation reached 100% compliance across all core departments with 34 completed FDP certifications.";
    navigator.clipboard.writeText(text);
    message.success('Executive Summary text copied to clipboard!');
  };

  return (
    <Card
      style={{
        borderRadius: 16,
        borderLeft: '6px solid #4338ca',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
        marginBottom: '1.75rem',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
      }}
      styles={{ body: { padding: '1.5rem 1.75rem' } }}
    >
      {/* Summary Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.85rem', borderBottom: '1px solid #e2e8f0', marginBottom: '1.25rem' }}>
        <Space size={12} align="center">
          <Tag color="purple" style={{ borderRadius: 20, padding: '0.2rem 0.65rem', fontWeight: 800, fontSize: '0.75rem' }}>
            <RobotOutlined /> PRAJNA AI Synthesis
          </Tag>
          <Title level={4} style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>Weekly Executive Governance Summary</Title>
        </Space>

        <Space size={8}>
          <Button icon={<FilePdfOutlined />} onClick={handleDownloadPdf} style={{ fontWeight: 700, fontSize: '0.825rem' }}>
            Download PDF
          </Button>
          <Button icon={<MailOutlined />} onClick={onOpenEmailModal} style={{ fontWeight: 700, fontSize: '0.825rem' }}>
            Email Summary
          </Button>
          <Button icon={<CopyOutlined />} onClick={handleCopyText} style={{ fontWeight: 700, fontSize: '0.825rem' }}>
            Copy Text
          </Button>
        </Space>
      </div>

      {/* Content Grid: AI Text Box + Metric Cards */}
      <Row gutter={[24, 16]} align="middle">
        <Col xs={24} lg={11}>
          <div style={{ background: '#f1f5f9', padding: '1.2rem 1.35rem', borderRadius: 12, border: '1px solid #e2e8f0' }}>
            <Paragraph style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.65, color: '#0f172a' }}>
              <strong>Executive Brief:</strong> Institutional readiness velocity surged by{' '}
              <Tooltip title="Readiness score is a weighted composite: FDP Rate (30%), Publications (40%), and Grants (30%)">
                <Text type="success" style={{ fontWeight: 800, cursor: 'help' }}>+3.4% <InfoCircleOutlined style={{ fontSize: '0.75rem' }} /></Text>
              </Tooltip>{' '}
              this week following the completion of AQAR Criteria 1–5 internal peer reviews. Research output remained exceptionally strong with{' '}
              <Tooltip title="Peer-reviewed research publications indexed in Scopus Q1/Q2 databases">
                <Text style={{ fontWeight: 800, color: '#1d4ed8', cursor: 'help' }}>35 new Scopus-indexed papers <InfoCircleOutlined style={{ fontSize: '0.75rem' }} /></Text>
              </Tooltip>{' '}
              published. Faculty development participation reached 100% compliance across all core departments with 34 completed FDP certifications.
            </Paragraph>
          </div>
        </Col>

        <Col xs={24} lg={13}>
          <Row gutter={[12, 12]}>
            <Col span={6}>
              <Tooltip title="Readiness is calculated as a weighted average: FDP (30%), Scopus (40%), Grants (30%)">
                <Card size="small" style={{ borderRadius: 10, textAlign: 'center', cursor: 'help' }}>
                  <Text type="secondary" style={{ fontSize: '0.75rem', fontWeight: 800 }}>DELTA READINESS <InfoCircleOutlined /></Text>
                  <Title level={3} style={{ margin: '0.2rem 0', color: '#15803d', fontWeight: 800, fontSize: '1.35rem' }}>
                    +3.4% <ArrowUpOutlined style={{ fontSize: '1rem' }} />
                  </Title>
                  <Text style={{ fontSize: '0.72rem', color: '#475569', fontWeight: 600 }}>Exceeds Benchmark</Text>
                </Card>
              </Tooltip>
            </Col>

            <Col span={6}>
              <Tooltip title="Total Scopus Q1/Q2 research papers indexed in current evaluation window">
                <Card size="small" style={{ borderRadius: 10, textAlign: 'center', cursor: 'help' }}>
                  <Text type="secondary" style={{ fontSize: '0.75rem', fontWeight: 800 }}>NEW PUBLICATIONS <InfoCircleOutlined /></Text>
                  <Title level={3} style={{ margin: '0.2rem 0', color: '#1d4ed8', fontWeight: 800, fontSize: '1.35rem' }}>
                    35 Papers
                  </Title>
                  <Text style={{ fontSize: '0.72rem', color: '#475569', fontWeight: 600 }}>Scopus Q1/Q2</Text>
                </Card>
              </Tooltip>
            </Col>

            <Col span={6}>
              <Tooltip title="Percentage of department faculty completing mandatory pedagogy training">
                <Card size="small" style={{ borderRadius: 10, textAlign: 'center', cursor: 'help' }}>
                  <Text type="secondary" style={{ fontSize: '0.75rem', fontWeight: 800 }}>COMPLETED FDPS <InfoCircleOutlined /></Text>
                  <Title level={3} style={{ margin: '0.2rem 0', color: '#15803d', fontWeight: 800, fontSize: '1.35rem' }}>
                    34 Faculty
                  </Title>
                  <Text style={{ fontSize: '0.72rem', color: '#475569', fontWeight: 600 }}>100% Compliance</Text>
                </Card>
              </Tooltip>
            </Col>

            <Col span={6}>
              <Tooltip title="Extramural research funding disbursed from DST, SERB, and industry sponsors">
                <Card size="small" style={{ borderRadius: 10, textAlign: 'center', cursor: 'help' }}>
                  <Text type="secondary" style={{ fontSize: '0.75rem', fontWeight: 800 }}>GRANT VELOCITY <InfoCircleOutlined /></Text>
                  <Title level={3} style={{ margin: '0.2rem 0', color: '#6b21a8', fontWeight: 800, fontSize: '1.35rem' }}>
                    ₹ 4.5 Cr
                  </Title>
                  <Text style={{ fontSize: '0.72rem', color: '#475569', fontWeight: 600 }}>DST/SERB Sanctions</Text>
                </Card>
              </Tooltip>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};

export default WeeklyExecutiveSummary;
