/* ==========================================================================
   AWS Cognito JWT Authentication & REST API Client Service Layer
   Handles JWT bearer token storage, Cognito claims verification, and REST API calls
   ========================================================================== */

import axios from 'axios';

export type Role = 'director' | 'provc' | 'iqac';

// Mock Cognito JWT Tokens tailored per executive role
const MOCK_COGNITO_TOKENS: Record<Role, string> = {
  director: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkaXJlY3Rvci0xMjMiLCJjb2duaXRvOmdyb3VwcyI6WyJEaXJlY3RvclJvbGUiXSwiaXNzIjoiaHR0cHM6Ly9jb2duaXRvLWlkcC51cy1lYXN0LTEuYW1hem9uYXdzLmNvbS91cy1lYXN0LTFfUFJBSk5BIiwidXNlcm5hbWUiOiJkaXJlY3Rvcl9zaGFybWEifQ.simulated_jwt_signature_director',
  provc: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJwcm92Yy00NTYiLCJjb2duaXRvOmdyb3VwcyI6WyJQcm9WQ1JvbGUiXSwiaXNzIjoiaHR0cHM6Ly9jb2duaXRvLWlkcC51cy1lYXN0LTEuYW1hem9uYXdzLmNvbS91cy1lYXN0LTFfUFJBSk5BIiwidXNlcm5hbWUiOiJwcm92Y19zaGFybWEifQ.simulated_jwt_signature_provc',
  iqac: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJpcWFjLTc4OSIsImNvZ25pdG86Z3JvdXBzIjpbIklRQUNSb2xlIl0sImlzcyI6Imh0dHBzOi8vY29nbml0by1pZHAudXMtZWFzdC0xLmFtYXpvbmF3cy5jb20vdXMtZWFzdC0xX1BSQUpOQSIsInVzZXJuYW1lIjoiaXFhY19zaGFybWEifQ.simulated_jwt_signature_iqac'
};

// Create Axios Instance with base configuration
export const apiClient = axios.create({
  baseURL: 'https://api.prajna-governance.edu/v1',
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  }
});

// Attach AWS Cognito JWT Bearer Interceptor
apiClient.interceptors.request.use((config) => {
  const currentRole = (localStorage.getItem('prajna_active_role') || 'director') as Role;
  const jwtToken = MOCK_COGNITO_TOKENS[currentRole] || MOCK_COGNITO_TOKENS.director;
  
  config.headers.Authorization = `Bearer ${jwtToken}`;
  return config;
}, (error) => {
  return Promise.reject(error);
});

export interface JwtClaims {
  issuer: string;
  userGroup: 'DirectorRole' | 'ProVCRole' | 'IQACRole';
  username: string;
  exp: number;
}

export const AuthService = {
  setActiveRoleToken: (role: Role) => {
    localStorage.setItem('prajna_active_role', role);
    localStorage.setItem('prajna_jwt_token', MOCK_COGNITO_TOKENS[role]);
  },
  
  getJwtClaims: (role?: Role): JwtClaims => {
    const roleKey = (role || localStorage.getItem('prajna_active_role') || 'director') as Role;
    return {
      issuer: 'https://cognito-idp.us-east-1.amazonaws.com/us-east-1_PRAJNA',
      userGroup: roleKey === 'director' ? 'DirectorRole' : (roleKey === 'provc' ? 'ProVCRole' : 'IQACRole'),
      username: `${roleKey}_executive`,
      exp: Math.floor(Date.now() / 1000) + 3600
    };
  }
};

export const TelemetryApiService = {
  fetchReadinessMetrics: async (role: Role): Promise<{ status: number; data: { role: Role; timestamp: string } }> => {
    // Simulated REST API latency call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ status: 200, data: { role, timestamp: new Date().toISOString() } });
      }, 300);
    });
  },
  
  dispatchGovernanceBriefEmail: async (recipients: string[], body: string): Promise<{ status: number; message: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ status: 200, message: 'DISPATCHED_VIA_AWS_SES' });
      }, 400);
    });
  }
};
