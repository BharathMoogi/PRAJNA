import React from 'react';
import { Layout, Menu, Typography, Tag, Space } from 'antd';
import {
  DashboardOutlined,
  BankOutlined,
  AppstoreOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  TrophyOutlined,
  FileTextOutlined,
  CheckCircleFilled,
  UserOutlined,
  ReadOutlined,
  AuditOutlined
} from '@ant-design/icons';
import { Role } from '../services/api';

const { Sider } = Layout;
const { Text, Title } = Typography;

interface SidebarNavProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

const GitamLogo: React.FC = () => (
  <svg viewBox="0 0 100 100" width="46" height="46" style={{ borderRadius: 8, flexShrink: 0 }}>
    <rect width="100" height="100" fill="#0d6b63" />
    <circle cx="50" cy="50" r="32" fill="#f4ebd8" />
    {/* Stylized dove in center in teal */}
    <path
      d="M 50,33 C 44,33 39,38 39,44 C 39,52 48,56 50,65 C 52,56 61,52 61,44 C 61,38 56,33 50,33 Z"
      fill="#0d6b63"
    />
    <circle cx="50" cy="44" r="5" fill="#f4ebd8" />
    {/* Radial spokes representing sun rays/leaves */}
    {[...Array(12)].map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 50 + 24 * Math.cos(angle);
      const y1 = 50 + 24 * Math.sin(angle);
      const x2 = 50 + 29 * Math.cos(angle);
      const y2 = 50 + 29 * Math.sin(angle);
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#0d6b63"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

const SidebarNav: React.FC<SidebarNavProps> = ({ currentRole, setCurrentRole, activeNav, setActiveNav }) => {
  const handleRoleChange = (roleKey: Role) => {
    setCurrentRole(roleKey);
  };

  const navMenuItems = [
    { key: 'overview', icon: <DashboardOutlined />, label: 'Overview' },
    { key: 'schools', icon: <BankOutlined />, label: 'Schools' },
    { key: 'departments', icon: <AppstoreOutlined />, label: 'Departments' },
    { key: 'naac', icon: <SafetyCertificateOutlined />, label: 'NAAC Readiness' },
    { key: 'faculty', icon: <TeamOutlined />, label: 'Faculty Pulse' },
    { key: 'performers', icon: <TrophyOutlined />, label: 'Top Performers' },
    { key: 'summary', icon: <FileTextOutlined />, label: 'Weekly Summary' }
  ];

  return (
    <Sider
      width={280}
      theme="light"
      style={{
        borderRight: '1px solid #e2e8f0',
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto'
      }}
    >
      <div style={{ padding: '1.5rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0' }}>
          <GitamLogo />
          <div>
            <Title level={4} style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0d6b63' }}>GITAM</Title>
            <Text style={{ fontSize: '0.62rem', color: '#8c7d6c', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 800 }}>
              Deemed to be University
            </Text>
          </div>
        </div>

        {/* Executive Role Selector */}
        <div style={{ background: '#f1f5f9', padding: '0.6rem', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <Text style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#475569', fontWeight: 800, marginBottom: '0.4rem', paddingLeft: '0.2rem' }}>
            Select Executive Role
          </Text>
          <Space direction="vertical" style={{ width: '100%' }} size={4}>
            <button
              className={`role-btn ${currentRole === 'director' ? 'active' : ''}`}
              onClick={() => handleRoleChange('director')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 8,
                background: currentRole === 'director' ? '#f4ebd8' : 'transparent',
                border: currentRole === 'director' ? '1px solid #0d6b63' : '1px solid transparent',
                color: currentRole === 'director' ? '#0d6b63' : '#334155',
                fontWeight: 700,
                fontSize: '0.875rem',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <UserOutlined /> Director
            </button>

            <button
              className={`role-btn ${currentRole === 'provc' ? 'active' : ''}`}
              onClick={() => handleRoleChange('provc')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 8,
                background: currentRole === 'provc' ? '#f4ebd8' : 'transparent',
                border: currentRole === 'provc' ? '1px solid #0d6b63' : '1px solid transparent',
                color: currentRole === 'provc' ? '#0d6b63' : '#334155',
                fontWeight: 700,
                fontSize: '0.875rem',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <ReadOutlined /> Pro VC
            </button>

            <button
              className={`role-btn ${currentRole === 'iqac' ? 'active' : ''}`}
              onClick={() => handleRoleChange('iqac')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 8,
                background: currentRole === 'iqac' ? '#f4ebd8' : 'transparent',
                border: currentRole === 'iqac' ? '1px solid #0d6b63' : '1px solid transparent',
                color: currentRole === 'iqac' ? '#0d6b63' : '#334155',
                fontWeight: 700,
                fontSize: '0.875rem',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <AuditOutlined /> IQAC Cell
            </button>
          </Space>
        </div>

        {/* Ant Design Navigation Menu */}
        <div>
          <Text style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#475569', fontWeight: 800, marginBottom: '0.4rem', paddingLeft: '0.2rem' }}>
            Navigation Menu
          </Text>
          <Menu
            mode="inline"
            selectedKeys={[activeNav]}
            onClick={({ key }) => setActiveNav(key)}
            items={navMenuItems}
            style={{ border: 'none', background: 'transparent', fontWeight: 600 }}
          />
        </div>

        {/* Status Footer */}
        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
          <Tag color="success" icon={<CheckCircleFilled />} style={{ padding: '0.4rem 0.75rem', borderRadius: 6, fontSize: '0.75rem', fontWeight: 700, width: '100%', textAlign: 'center' }}>
            PRAJNA Cloud Core v4.2 Active
          </Tag>
        </div>
      </div>
    </Sider>
  );
};

export default SidebarNav;
