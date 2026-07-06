import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Row, Col, Card, Modal, Checkbox, Input, Button, Tag, Space, Typography, Tooltip, Alert, message } from 'antd';
import { InfoCircleOutlined, ThunderboltFilled, SafetyCertificateFilled } from '@ant-design/icons';
import SidebarNav from './components/SidebarNav';
import HeaderBar from './components/HeaderBar';
import WeeklyExecutiveSummary from './components/WeeklyExecutiveSummary';
import TopPerformersDirectory from './components/TopPerformersDirectory';
import AnalyticsCharts from './components/AnalyticsCharts';
import StrategicMatrixTable from './components/StrategicMatrixTable';
import RightPanelWidgets from './components/RightPanelWidgets';
import RoleProtectedRoute from './components/RoleProtectedRoute';
import { InstitutionalData } from './data/institutionalData';
import { AuthService, Role } from './services/api';
import { ConfigProvider } from 'antd';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

interface DashboardViewProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
  timeFilter: string;
  setTimeFilter: (filter: string) => void;
  handleOpenModal: (title: string, content: React.ReactNode) => void;
  handleTriggerAction: (title: string) => void;
  handleExportDossier: () => void;
  handleOpenEmailModal: () => void;
  handleOpenS3Modal: (deptName: string) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({
  currentRole,
  activeNav,
  setActiveNav,
  timeFilter,
  setTimeFilter,
  handleTriggerAction,
  handleOpenEmailModal,
  handleOpenS3Modal
}) => {
  const roleMeta = InstitutionalData.roles[currentRole];
  const kpis = InstitutionalData.getKPIs(currentRole);
  const deptCards = InstitutionalData.getDepartmentCards();
  const campusTiles = InstitutionalData.getCampusTiles();

  return (
    <Content style={{ padding: '2rem', maxWidth: 1600, margin: '0 auto', width: '100%' }}>
      {/* Cognito JWT Status Alert */}
      <Alert
        message={<Text style={{ fontWeight: 700, color: '#4338ca', fontSize: '0.825rem' }}>🔒 AWS Cognito JWT Authenticated session: Token claims verified for <code>{AuthService.getJwtClaims(currentRole).userGroup}</code></Text>}
        type="info"
        showIcon
        icon={<SafetyCertificateFilled style={{ color: '#4338ca' }} />}
        style={{ marginBottom: '1rem', borderRadius: 10, background: '#e0e7ff', borderColor: '#c7d2fe' }}
      />

      {/* Announcement Ticker */}
      <Alert
        message={<Text style={{ fontWeight: 600, color: '#0f172a' }}>⚡ {roleMeta.ticker}</Text>}
        type="warning"
        showIcon
        icon={<ThunderboltFilled style={{ color: '#6b21a8' }} />}
        style={{ marginBottom: '1.5rem', borderRadius: 12, background: '#f3e8ff', borderColor: '#e9d5ff' }}
      />

      {/* Role-Specific Hero Cards */}
      {(activeNav === 'overview' || activeNav === 'schools' || activeNav === 'naac') && (
        <>
          {currentRole === 'director' && (
            <Card style={{ borderRadius: 16, borderLeft: '6px solid #0d6b63', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', marginBottom: '1.75rem', background: 'linear-gradient(135deg, #ffffff 0%, #fbf9f4 100%)' }}>
              <Row align="middle" gutter={[24, 16]}>
                <Col xs={24} md={10}>
                  <Title level={3} style={{ margin: 0, fontWeight: 800 }}>School of Engineering & Technology</Title>
                  <Text type="secondary" style={{ fontSize: '0.9rem' }}>Autonomous Faculty • Vizag Campus • 4,850 Enrolled Students</Text>
                </Col>
                <Col xs={12} md={7}>
                  <Tooltip title="Overall school readiness score based on aggregate departmental telemetry (Scale 0-100)">
                    <div style={{ background: '#f1f5f9', padding: '0.95rem 1.35rem', borderRadius: 12, display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'help' }}>
                      <Text style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0d6b63', lineHeight: 1 }}>94</Text>
                      <div>
                        <Text style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#475569', display: 'block' }}>Overall Readiness <InfoCircleOutlined /></Text>
                        <Text style={{ fontSize: '0.85rem', fontWeight: 700, color: '#15803d' }}>Out of 100 • Excellent</Text>
                      </div>
                    </div>
                  </Tooltip>
                </Col>
                <Col xs={12} md={7}>
                  <Tooltip title="NAAC Accreditation Grade calculated against official 3.84 CGPA criteria benchmarks">
                    <div style={{ cursor: 'help' }}>
                      <Text style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#475569', display: 'block', marginBottom: 4 }}>Accreditation Status <InfoCircleOutlined /></Text>
                      <Tag color="purple" style={{ borderRadius: 20, padding: '0.45rem 0.95rem', fontSize: '0.9rem', fontWeight: 800 }}>
                        🏆 Grade A++ Ready (3.84 CGPA)
                      </Tag>
                    </div>
                  </Tooltip>
                </Col>
              </Row>
            </Card>
          )}

          {currentRole === 'iqac' && (
            <Card style={{ borderRadius: 16, borderLeft: '6px solid #0d6b63', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', marginBottom: '1.75rem', background: 'linear-gradient(135deg, #ffffff 0%, #f4ebd8 100%)' }}>
              <Row align="middle" gutter={[24, 16]}>
                <Col xs={24} md={10}>
                  <Title level={3} style={{ margin: 0, fontWeight: 800 }}>School of Science & Accreditation Portal</Title>
                  <Text type="secondary" style={{ fontSize: '0.9rem' }}>Real-time verification of Criteria C1–C7 quantitative metrics and peer team audit readiness.</Text>
                </Col>
                <Col xs={12} md={7}>
                  <Tooltip title="NAAC inspection score derived from quantitative telemetry across Criteria C1–C7 benchmarks">
                    <div style={{ background: '#ffffff', padding: '1.1rem 1.65rem', borderRadius: 12, border: '1px solid #e9d5ff', display: 'flex', alignItems: 'center', gap: '1.25rem', cursor: 'help' }}>
                      <Text style={{ fontSize: '2.85rem', fontWeight: 800, color: '#0d6b63', lineHeight: 1 }}>92</Text>
                      <div>
                        <Text style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#475569', display: 'block' }}>Inspection Score <InfoCircleOutlined /></Text>
                        <Text style={{ fontSize: '0.9rem', fontWeight: 800, color: '#15803d' }}>Grade A++ Verified</Text>
                      </div>
                    </div>
                  </Tooltip>
                </Col>
                <Col xs={12} md={7}>
                  <Tooltip title="Projected CGPA calculated from institutional telemetry aligned with NAAC peer team scoring models">
                    <div style={{ background: '#ffffff', padding: '1.1rem 1.35rem', borderRadius: 12, border: '1px solid #e2e8f0', cursor: 'help' }}>
                      <Text style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#475569', display: 'block' }}>Projected CGPA <InfoCircleOutlined /></Text>
                      <Text style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0d6b63', display: 'block' }}>3.72 / 4.0</Text>
                      <Text style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: 700 }}>Top 1% Zone Benchmark</Text>
                    </div>
                  </Tooltip>
                </Col>
              </Row>
            </Card>
          )}

          {currentRole === 'provc' && (
            <div style={{ marginBottom: '1.75rem' }}>
              <Row gutter={[16, 16]}>
                {campusTiles.map((t, index) => (
                  <Col xs={24} sm={12} lg={6} key={index}>
                    <Card hoverable style={{ borderRadius: 12, borderLeft: `5px solid ${t.accent}` }} styles={{ body: { padding: '1.35rem' } }} onClick={() => handleTriggerAction(`Campus Audit: ${t.schoolName}`)}>
                      <Title level={5} style={{ margin: '0 0 0.75rem 0', fontWeight: 800 }}>{t.schoolName}</Title>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f1f5f9', padding: '0.75rem', borderRadius: 8, marginBottom: '0.75rem' }}>
                        <div>
                          <Text style={{ fontSize: '1.35rem', fontWeight: 800, display: 'block', lineHeight: 1 }}>{t.readiness}/100</Text>
                          <Text type="secondary" style={{ fontSize: '0.7rem', fontWeight: 800 }}>READINESS</Text>
                        </div>
                        <Tag color="purple" style={{ fontWeight: 800 }}>{t.naacStatus}</Tag>
                      </div>
                      <Tag color="blue" style={{ width: '100%', textAlign: 'center', fontWeight: 700, padding: '0.2rem' }}>⚡ {t.highlight}</Tag>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          )}
        </>
      )}

      {/* Department Cards Grid for Director View */}
      {currentRole === 'director' && (activeNav === 'departments' || activeNav === 'overview') && (
        <div style={{ marginBottom: '1.75rem' }}>
          <Title level={4} style={{ margin: '0 0 1rem 0', fontWeight: 800 }}>Departmental Performance Grid</Title>
          <Row gutter={[16, 16]}>
            {deptCards.map((d, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <Card hoverable style={{ borderRadius: 12, borderTop: `4px solid ${d.status === 'green' ? '#15803d' : (d.status === 'amber' ? '#b45309' : '#b91c1c')}` }} styles={{ body: { padding: '1.25rem' } }} onClick={() => handleTriggerAction(`${d.deptName} Detailed Audit`)}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div>
                      <Title level={5} style={{ margin: 0, fontWeight: 800 }}>{d.deptName}</Title>
                      <Text type="secondary" style={{ fontSize: '0.78rem' }}>{d.school}</Text>
                    </div>
                    <Tag color={d.status === 'green' ? 'green' : (d.status === 'amber' ? 'warning' : 'red')} style={{ fontWeight: 800 }}>{d.badgeText}</Tag>
                  </div>
                  <Row gutter={8} style={{ background: '#f1f5f9', padding: '0.75rem', borderRadius: 8 }}>
                    <Col span={8}>
                      <Text type="secondary" style={{ fontSize: '0.68rem', fontWeight: 800, display: 'block' }}>READINESS</Text>
                      <Text style={{ fontWeight: 800, fontSize: '1rem' }}>{d.readinessScore}/100</Text>
                    </Col>
                    <Col span={8}>
                      <Text type="secondary" style={{ fontSize: '0.68rem', fontWeight: 800, display: 'block' }}>FDP RATE</Text>
                      <Text style={{ fontWeight: 800, fontSize: '1rem' }}>{d.fdpPercent}%</Text>
                    </Col>
                    <Col span={8}>
                      <Text type="secondary" style={{ fontSize: '0.68rem', fontWeight: 800, display: 'block' }}>PAPERS</Text>
                      <Text style={{ fontWeight: 800, fontSize: '1rem' }}>{d.publications}</Text>
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* KPI Summary Cards Grid */}
      {activeNav === 'overview' && (
        <Row gutter={[16, 16]} style={{ marginBottom: '1.75rem' }}>
          {kpis.map((kpi) => (
            <Col xs={24} sm={12} lg={6} key={kpi.id}>
              <Card hoverable style={{ borderRadius: 12, borderTop: `5px solid ${kpi.accent}` }} styles={{ body: { padding: '1.35rem' } }}>
                <Text type="secondary" style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase' as const, display: 'block', marginBottom: '0.5rem' }}>
                  {kpi.title} <InfoCircleOutlined style={{ fontSize: '0.7rem' }} />
                </Text>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <Text style={{ fontSize: '2.05rem', fontWeight: 800, lineHeight: 1, color: '#0f172a' }}>{kpi.value}</Text>
                  <Tag color={kpi.trendType === 'positive' ? 'green' : (kpi.trendType === 'warning' ? 'warning' : 'purple')} style={{ fontWeight: 800 }}>
                    {kpi.trend}
                  </Tag>
                </div>
                <Text type="secondary" style={{ fontSize: '0.8rem', fontWeight: 600 }}>{kpi.footer}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Weekly Summary Component */}
      {(activeNav === 'summary' || activeNav === 'overview') && (
        <WeeklyExecutiveSummary onOpenEmailModal={handleOpenEmailModal} />
      )}

      {/* Top Performers Directory Component */}
      {(activeNav === 'performers' || activeNav === 'overview') && (
        <TopPerformersDirectory onSelectPerformer={handleTriggerAction} />
      )}

      {/* Analytics Charts Component */}
      {(activeNav === 'faculty' || activeNav === 'overview') && (
        <AnalyticsCharts
          currentRole={currentRole}
          timeFilter={timeFilter}
          setTimeFilter={setTimeFilter}
        />
      )}

      {/* Strategic Matrix Table & Right Widgets */}
      {activeNav === 'overview' ? (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={15}>
            <StrategicMatrixTable currentRole={currentRole} onOpenS3Modal={handleOpenS3Modal} />
          </Col>
          <Col xs={24} lg={9}>
            <RightPanelWidgets currentRole={currentRole} onTriggerAction={handleTriggerAction} />
          </Col>
        </Row>
      ) : (
        <Row gutter={[24, 24]}>
          {(activeNav === 'schools' || activeNav === 'departments' || activeNav === 'naac') && (
            <Col span={24}>
              <StrategicMatrixTable currentRole={currentRole} onOpenS3Modal={handleOpenS3Modal} />
            </Col>
          )}
          {activeNav === 'faculty' && (
            <Col span={24}>
              <RightPanelWidgets currentRole={currentRole} onTriggerAction={handleTriggerAction} />
            </Col>
          )}
        </Row>
      )}
    </Content>
  );
};

const AppContent = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [currentRole, setCurrentRole] = useState<Role>('director');
  const [activeNav, setActiveNav] = useState('overview');
  const [timeFilter, setTimeFilter] = useState('year');
  const [modalConfig, setModalConfig] = useState<{ visible: boolean; title: string; content: React.ReactNode }>({ visible: false, title: '', content: null });

  // Sync route path with role state
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/provc')) {
      setCurrentRole('provc');
      AuthService.setActiveRoleToken('provc');
    } else if (path.includes('/iqac')) {
      setCurrentRole('iqac');
      AuthService.setActiveRoleToken('iqac');
    } else {
      setCurrentRole('director');
      AuthService.setActiveRoleToken('director');
    }
  }, [location.pathname]);

  const handleRoleChange = (role: Role) => {
    setCurrentRole(role);
    AuthService.setActiveRoleToken(role);
    navigate(`/${role}`);
  };

  const handleOpenModal = (title: string, content: React.ReactNode) => {
    setModalConfig({ visible: true, title, content });
  };

  const handleCloseModal = () => {
    setModalConfig(prev => ({ ...prev, visible: false }));
  };

  const handleTriggerAction = (title: string) => {
    handleOpenModal(title, (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Paragraph style={{ color: '#475569', margin: 0, fontSize: '0.95rem' }}>
          You have selected <strong>{title}</strong>. Loading academic workspace records...
        </Paragraph>
        <div style={{ background: '#f1f5f9', padding: '1.1rem', borderRadius: 8, border: '1px solid #e2e8f0', color: '#0f172a', fontFamily: 'monospace', fontSize: '0.875rem' }}>
          &gt; Status: System active<br />
          &gt; Record ID: PRJ-AUD-{Math.floor(1000 + Math.random() * 9000)}<br />
          &gt; Academic Readiness: Verified<br />
          &gt; JWT Issuer: cognito-idp.us-east-1.amazonaws.com<br />
          &gt; Last Updated: Today, {new Date().toLocaleTimeString()}
        </div>
        <Button type="primary" style={{ width: '100%', borderRadius: 6, fontWeight: 700, padding: '0.65rem' }} onClick={handleCloseModal}>
          Acknowledge & Proceed
        </Button>
      </div>
    ));
  };

  const handleExportDossier = () => {
    handleOpenModal("Executive Academic Dossier Generator", (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Paragraph style={{ color: '#475569', margin: 0 }}>
          Generate compiled academic dossier for <strong>{InstitutionalData.roles[currentRole].title}</strong> for session AY 2025-26.
        </Paragraph>
        <div style={{ background: '#f1f5f9', padding: '1rem', borderRadius: 8, border: '1px solid #e2e8f0' }}>
          <Text style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 700 }}>Select Dossier Modules:</Text>
          <Space direction="vertical" size={4}>
            <Checkbox defaultChecked>NAAC Cycle-4 Readiness Scorecard</Checkbox>
            <Checkbox defaultChecked>Extramural Research Grants & Patent Portfolio</Checkbox>
            <Checkbox defaultChecked>Faculty Governance & Examination Audit ATR</Checkbox>
            <Checkbox>Risk & Action Taken Reports (ATR)</Checkbox>
          </Space>
        </div>
        <Button type="primary" style={{ width: '100%', borderRadius: 6, fontWeight: 700 }} onClick={() => {
          message.success("Generating compiled academic dossier... Download starting.");
          handleCloseModal();
        }}>
          Download Dossier (PDF / Excel)
        </Button>
      </div>
    ));
  };

  const handleOpenEmailModal = () => {
    handleOpenModal("Email Weekly Governance Brief", (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <Text style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '0.35rem' }}>Select Recipients:</Text>
          <div style={{ background: '#f1f5f9', padding: '0.85rem', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <Space direction="vertical" size={4}>
              <Checkbox defaultChecked>Vice Chancellor's Secretariat (vc.office@university.edu)</Checkbox>
              <Checkbox defaultChecked>Board of Deans & School Directors</Checkbox>
              <Checkbox defaultChecked>IQAC Steering Committee</Checkbox>
            </Space>
          </div>
        </div>
        <div>
          <Text style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '0.35rem' }}>Email Body Preview:</Text>
          <Input.TextArea
            rows={4}
            readOnly
            value={`Executive Brief: Institutional readiness velocity surged by +3.4% this week following AQAR review completion. 35 new Scopus Q1/Q2 papers published.\n\nMetrics Summary:\n• Delta Readiness: +3.4%\n• New Publications: 35 Papers\n• Completed FDPs: 34 Faculty\n• Grant Velocity: ₹ 4.5 Cr`}
          />
        </div>
        <Button type="primary" style={{ width: '100%', borderRadius: 6, fontWeight: 700 }} onClick={() => {
          message.success("Governance Brief Email successfully dispatched via AWS SES!");
          handleCloseModal();
        }}>
          Send Governance Brief Email
        </Button>
      </div>
    ));
  };

  const handleOpenS3Modal = (deptName: string) => {
    handleOpenModal(`S3 Cloud Archive: Verified Audit Evidence Dossier (${deptName})`, (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Alert
          message="AWS S3 Storage Bucket: s3://prajna-naac-evidence-vault/2025-26/"
          type="info"
          showIcon
          action={<Tag color="purple" style={{ fontWeight: 800 }}>4 Verified Files</Tag>}
        />
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <Card size="small" style={{ borderRadius: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <strong>📄 {deptName.replace('Dept of ', '')}_NAAC_Curriculum_Roadmap_2025.pdf</strong>
                <Text type="secondary" style={{ display: 'block', fontSize: '0.78rem' }}>Criterion C1 Evidence • 4.2 MB • Verified by IQAC Audit Committee</Text>
              </div>
              <Button size="small" type="primary" onClick={() => message.success('Downloading S3 Document Roadmap...')}>Download</Button>
            </div>
          </Card>
        </Space>
      </div>
    ));
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <SidebarNav
        currentRole={currentRole}
        setCurrentRole={handleRoleChange}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      <Layout>
        <HeaderBar
          currentRole={currentRole}
          onExportDossier={handleExportDossier}
          onTriggerAction={handleTriggerAction}
        />

        <Routes>
          <Route path="/" element={<Navigate to="/director" replace />} />
          
          <Route
            path="/director"
            element={
              <RoleProtectedRoute allowedRoles={['director']} currentRole={currentRole}>
                <DashboardView
                  currentRole="director"
                  setCurrentRole={handleRoleChange}
                  activeNav={activeNav}
                  setActiveNav={setActiveNav}
                  timeFilter={timeFilter}
                  setTimeFilter={setTimeFilter}
                  handleOpenModal={handleOpenModal}
                  handleTriggerAction={handleTriggerAction}
                  handleExportDossier={handleExportDossier}
                  handleOpenEmailModal={handleOpenEmailModal}
                  handleOpenS3Modal={handleOpenS3Modal}
                />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/provc"
            element={
              <RoleProtectedRoute allowedRoles={['provc']} currentRole={currentRole}>
                <DashboardView
                  currentRole="provc"
                  setCurrentRole={handleRoleChange}
                  activeNav={activeNav}
                  setActiveNav={setActiveNav}
                  timeFilter={timeFilter}
                  setTimeFilter={setTimeFilter}
                  handleOpenModal={handleOpenModal}
                  handleTriggerAction={handleTriggerAction}
                  handleExportDossier={handleExportDossier}
                  handleOpenEmailModal={handleOpenEmailModal}
                  handleOpenS3Modal={handleOpenS3Modal}
                />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/iqac"
            element={
              <RoleProtectedRoute allowedRoles={['iqac']} currentRole={currentRole}>
                <DashboardView
                  currentRole="iqac"
                  setCurrentRole={handleRoleChange}
                  activeNav={activeNav}
                  setActiveNav={setActiveNav}
                  timeFilter={timeFilter}
                  setTimeFilter={setTimeFilter}
                  handleOpenModal={handleOpenModal}
                  handleTriggerAction={handleTriggerAction}
                  handleExportDossier={handleExportDossier}
                  handleOpenEmailModal={handleOpenEmailModal}
                  handleOpenS3Modal={handleOpenS3Modal}
                />
              </RoleProtectedRoute>
            }
          />
        </Routes>
      </Layout>

      <Modal
        title={<strong>{modalConfig.title}</strong>}
        open={modalConfig.visible}
        onCancel={handleCloseModal}
        footer={null}
        width={680}
        destroyOnClose
      >
        <div style={{ paddingTop: '0.5rem' }}>
          {modalConfig.content}
        </div>
      </Modal>
    </Layout>
  );
};

const App = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          colorPrimary: '#0d6b63',
          colorSuccess: '#15803d',
          colorWarning: '#b45309',
          colorError: '#b91c1c',
          borderRadius: 8
        }
      }}
    >
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
