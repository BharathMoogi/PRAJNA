import React from 'react';
import { Alert } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { AuthService, Role } from '../services/api';

interface RoleProtectedRouteProps {
  allowedRoles: Role[];
  currentRole: Role;
  children: React.ReactNode;
}

const RoleProtectedRoute: React.FC<RoleProtectedRouteProps> = ({ allowedRoles, currentRole, children }) => {
  const claims = AuthService.getJwtClaims(currentRole);
  const userRoleGroup = claims.userGroup;

  const isAllowed = allowedRoles.some(role => {
    if (role === 'director' && userRoleGroup === 'DirectorRole') return true;
    if (role === 'provc' && userRoleGroup === 'ProVCRole') return true;
    if (role === 'iqac' && userRoleGroup === 'IQACRole') return true;
    return false;
  });

  if (!isAllowed) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <Alert
          message="403 Unauthorized Route Access (AWS Cognito Security Guard)"
          description={`Your authenticated Cognito JWT token (${userRoleGroup}) does not grant permission to view this strategic endpoint. Please switch executive role credentials.`}
          type="error"
          showIcon
          icon={<LockOutlined style={{ fontSize: '1.5rem' }} />}
          style={{ maxWidth: 600, margin: '0 auto', borderRadius: 12 }}
        />
      </div>
    );
  }

  return <>{children}</>;
};

export default RoleProtectedRoute;
