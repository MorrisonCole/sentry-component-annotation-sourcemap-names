'use client';

import { useState } from 'react';

export const LoginButton = () => {
  const [status, setStatus] = useState('idle');

  const handleLogin = async (provider: string, retried = false): Promise<boolean> => {
    const response = await fetch(`/api/${provider}`);
    if (response.status === 409 && !retried) {
      return await handleLogin(provider, true);
    }
    if (!response.ok) {
      throw new Error(`Login failed for ${provider}`);
    }
    return true;
  };

  const handleClick = async () => {
    setStatus('loading');
    setStatus((await handleLogin('google')) ? 'done' : 'failed');
  };

  return (
    <button type="button" onClick={handleClick}>
      {status}
    </button>
  );
};
