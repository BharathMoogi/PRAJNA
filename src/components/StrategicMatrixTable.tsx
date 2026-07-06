import React from 'react';
import { Card, Table, Button, Tag, Typography } from 'antd';
import { FolderOpenOutlined } from '@ant-design/icons';
import { InstitutionalData } from '../data/institutionalData';
import { Role } from '../services/api';

const { Title, Text } = Typography;

interface StrategicMatrixTableProps {
  currentRole: Role;
  onOpenS3Modal: (deptName: string) => void;
}

const StrategicMatrixTable: React.FC<StrategicMatrixTableProps> = ({ currentRole, onOpenS3Modal }) => {
  const tableData = InstitutionalData.getTableData(currentRole);

  let columns: any[] = [];

  if (currentRole === 'director') {
    columns = [
      { title: 'School / Faculty', dataIndex: 'school', key: 'school', render: (text: string) => <strong>{text}</strong> },
      { title: 'Students Enrolled', dataIndex: 'students', key: 'students' },
      { title: 'Publications (Scopus)', dataIndex: 'pub', key: 'pub' },
      { title: 'Consultancy (₹ L)', dataIndex: 'consultancy', key: 'consultancy' },
      { title: 'NIRF Contribution Score', dataIndex: 'nirf', key: 'nirf', render: (text: string) => <Tag color="blue" style={{ fontWeight: 800 }}>{text}</Tag> }
    ];
  } else if (currentRole === 'provc') {
    columns = [
      { title: 'Campus Location', dataIndex: 'campus', key: 'campus', render: (text: string) => <strong>{text}</strong> },
      { title: 'Attendance Avg', dataIndex: 'att', key: 'att' },
      { title: 'Exam Result Timeline', dataIndex: 'exam', key: 'exam' },
      { title: 'Faculty Workload Audit', dataIndex: 'workload', key: 'workload' },
      {
        title: 'Action Status',
        dataIndex: 'status',
        key: 'status',
        render: (text: string) => (
          <Tag color={text.includes('Verified') ? 'green' : 'warning'} style={{ fontWeight: 800 }}>
            {text}
          </Tag>
        )
      }
    ];
  } else {
    // IQAC Table with S3 Links
    columns = [
      { title: 'Department Unit', dataIndex: 'dept', key: 'dept', render: (text: string) => <strong>{text}</strong> },
      { title: 'C1 (Curriculum)', dataIndex: 'c1', key: 'c1' },
      { title: 'C2 (Teaching)', dataIndex: 'c2', key: 'c2' },
      { title: 'C3 (Research)', dataIndex: 'c3', key: 'c3' },
      { title: 'C4 (Infra)', dataIndex: 'c4', key: 'c4' },
      { title: 'C5 (Support)', dataIndex: 'c5', key: 'c5' },
      { title: 'Overall CGPA', dataIndex: 'cgpa', key: 'cgpa', render: (text: string) => <Tag color="purple" style={{ fontWeight: 800 }}>{text}</Tag> },
      {
        title: 'S3 Evidence Vault',
        dataIndex: 's3',
        key: 's3',
        render: (_: any, record: any) => (
          <Button
            type="primary"
            size="small"
            icon={<FolderOpenOutlined />}
            onClick={() => onOpenS3Modal(record.dept)}
            style={{ backgroundColor: '#4338ca', fontWeight: 700, borderRadius: 6 }}
          >
            View Evidence
          </Button>
        )
      }
    ];
  }

  return (
    <Card
      style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)', height: '100%' }}
      styles={{ body: { padding: '1.5rem' } }}
    >
      <div style={{ marginBottom: '1.25rem' }}>
        <Title level={4} style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{tableData.title}</Title>
        <Text type="secondary" style={{ fontSize: '0.85rem' }}>{tableData.subtitle}</Text>
      </div>

      <Table
        columns={columns}
        dataSource={tableData.rows}
        pagination={false}
        bordered={false}
        size="middle"
        rowKey={(record, index) => index ? index.toString() : ''}
      />
    </Card>
  );
};

export default StrategicMatrixTable;
