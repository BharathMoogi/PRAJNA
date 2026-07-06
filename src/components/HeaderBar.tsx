import React, { useState } from 'react';
import { Layout, Select, Button, Avatar, Dropdown, Space, Typography, Tag } from 'antd';
import {
  DownloadOutlined,
  SettingOutlined,
  FileSearchOutlined,
  LockOutlined,
  GlobalOutlined,
  BankOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { Role } from '../services/api';

const { Header } = Layout;
const { Title, Text } = Typography;

interface HeaderBarProps {
  currentRole: Role;
  onExportDossier: () => void;
  onTriggerAction: (actionName: string) => void;
}

const HeaderBar: React.FC<HeaderBarProps> = ({ currentRole, onExportDossier, onTriggerAction }) => {
  const roleDisplay = currentRole === 'director' ? 'Director' : (currentRole === 'provc' ? 'Pro VC' : 'IQAC Coordinator');

  const [openSelect, setOpenSelect] = useState<'campus' | 'school' | 'time' | null>(null);

  const profileMenuItems = [
    {
      key: '1',
      label: (
        <div style={{ padding: '0.4rem 0' }}>
          <strong>Executive Leadership</strong>
          <Text type="secondary" style={{ display: 'block', fontSize: '0.75rem' }}>administrator@university.edu</Text>
        </div>
      )
    },
    { type: 'divider' as const },
    {
      key: '2',
      icon: <SettingOutlined />,
      label: 'Executive Settings',
      onClick: () => onTriggerAction('Executive Profile Settings')
    },
    {
      key: '3',
      icon: <FileSearchOutlined />,
      label: 'Governance Logs',
      onClick: () => onTriggerAction('Campus Governance Logs')
    },
    { type: 'divider' as const },
    {
      key: '4',
      icon: <LockOutlined />,
      label: 'Lock Session',
      danger: true,
      onClick: () => onTriggerAction('Lock Command Session')
    }
  ];

  return (
    <Header
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0 2rem',
        height: 76,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 400,
        boxShadow: '0 1px 3px 0 rgba(15, 23, 42, 0.05)'
      }}
    >
      {/* Title & Role Badge */}
      <Space size={16} align="center">
        <Title level={4} style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800 }}>PRAJNA Command Centre</Title>
        <Tag color="purple" style={{ borderRadius: 20, padding: '0.2rem 0.75rem', fontWeight: 800, fontSize: '0.8rem' }}>
          {roleDisplay}
        </Tag>
      </Space>

      {/* Master Governance Filter Toolbar & User Profile */}
      <Space size={16} align="center">
        <div style={{ background: '#f1f5f9', padding: '0.4rem 0.85rem', borderRadius: 8, border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Campus Selector */}
          <Space size={6} align="center" style={{ flexShrink: 0 }}>
            <GlobalOutlined style={{ color: '#475569', fontSize: '0.9rem' }} />
            <Text style={{ fontSize: '0.75rem', fontWeight: 800, color: '#334155', whiteSpace: 'nowrap', flexShrink: 0 }}>CAMPUS:</Text>
            <Select
              defaultValue="vizag"
              size="small"
              style={{
                width: openSelect === 'campus' ? 180 : 130,
                fontWeight: 700,
                transition: 'width 0.2s ease'
              }}
              onDropdownVisibleChange={(visible) => {
                setOpenSelect(visible ? 'campus' : null);
              }}
              popupMatchSelectWidth={false}
            >
              <Select.Option value="vizag">Vizag Campus</Select.Option>
              <Select.Option value="hyderabad">Hyderabad Campus</Select.Option>
              <Select.Option value="bangalore">Bangalore Campus</Select.Option>
            </Select>
          </Space>

          {/* School Selector */}
          <Space size={6} align="center" style={{ flexShrink: 0 }}>
            <BankOutlined style={{ color: '#475569', fontSize: '0.9rem' }} />
            <Text style={{ fontSize: '0.75rem', fontWeight: 800, color: '#334155', whiteSpace: 'nowrap', flexShrink: 0 }}>SCHOOL:</Text>
            <Select
              defaultValue="all"
              size="small"
              style={{
                width: openSelect === 'school' ? 220 : 155,
                fontWeight: 700,
                transition: 'width 0.2s ease'
              }}
              onDropdownVisibleChange={(visible) => {
                setOpenSelect(visible ? 'school' : null);
              }}
              popupMatchSelectWidth={false}
            >
              <Select.Option value="all">All Autonomous Schools</Select.Option>
            </Select>
          </Space>

          {/* Time Range Selector */}
          <Space size={6} align="center" style={{ flexShrink: 0 }}>
            <CalendarOutlined style={{ color: '#475569', fontSize: '0.9rem' }} />
            <Text style={{ fontSize: '0.75rem', fontWeight: 800, color: '#334155', whiteSpace: 'nowrap', flexShrink: 0 }}>TIME:</Text>
            <Select
              defaultValue="2025-26"
              size="small"
              style={{
                width: openSelect === 'time' ? 130 : 105,
                fontWeight: 700,
                transition: 'width 0.2s ease'
              }}
              onDropdownVisibleChange={(visible) => {
                setOpenSelect(visible ? 'time' : null);
              }}
              popupMatchSelectWidth={false}
            >
              <Select.Option value="2025-26">AY 2025-26</Select.Option>
            </Select>
          </Space>
        </div>

        <Button type="primary" icon={<DownloadOutlined />} onClick={onExportDossier} style={{ fontWeight: 700, borderRadius: 6 }}>
          Export Dossier
        </Button>

        <Dropdown menu={{ items: profileMenuItems }} placement="bottomRight" arrow>
          <Space style={{ cursor: 'pointer', padding: '0.3rem 0.6rem', borderRadius: 8, background: '#f8fafc' }}>
            <Avatar style={{ backgroundColor: '#0d6b63', fontWeight: 800 }}>EX</Avatar>
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <Text style={{ fontSize: '0.85rem', fontWeight: 800, lineHeight: 1.2 }}>Executive Lead</Text>
              <Text style={{ fontSize: '0.72rem', color: '#475569' }}>{roleDisplay}</Text>
            </div>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default HeaderBar;
