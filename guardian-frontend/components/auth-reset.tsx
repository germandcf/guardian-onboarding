'use client';

import { useEffect } from 'react';
import { clearToken } from '../lib/auth';

const AuthReset = () => {
  useEffect(() => {
    clearToken();
  }, []);

  return null;
};

export default AuthReset;
