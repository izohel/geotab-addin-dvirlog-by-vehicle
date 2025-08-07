'use client';

import { useState, useEffect, useRef } from 'react'

export default function LoginForm(){
    const [server, setServer] = useState('my.geotab.com');
    const [database, setDatabase] = useState('mccoys_building_supply');
    const [userName, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('');
    const loginClientRef = useRef(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.GeotabApi) {
          const GeotabLogin = require('../lib/GeotabLogin').default;
          const authentication = {
            credentials: {
                database,
                userName,
                password
            },
            path: 'server'
        }
          const options ={
            rememberMe: true,
            timeout: 100000,
            fullResponse: true
          }
          loginClientRef.current = new GeotabLogin(authentication, [options]);
        }
      }, [server]);

      const handleLogin = async (e) => {
        e.preventDefault();
        if (!loginClientRef.current) {
          setStatus('Login SDK not loaded');
          return;
        }
    
        setStatus('Logging in...');
        try {
          await loginClientRef.current.login(server, database, userName, password);
          setStatus('Login successful');
        } catch (err) {
          setStatus('Login failed: ' + err);
        }
      };
      return (
        <form onSubmit={handleLogin} className="space-y-2 max-w-md">
          <input className="border p-2 w-full" placeholder="Server" value={server} onChange={(e) => setServer(e.target.value)} />
          <input className="border p-2 w-full" placeholder="Database" value={database} onChange={(e) => setDatabase(e.target.value)} />
          <input className="border p-2 w-full" placeholder="Username" value={userName} onChange={(e) => setUsername(e.target.value)} />
          <input className="border p-2 w-full" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Login</button>
          <div className="text-sm mt-2 text-gray-600">{status}</div>
        </form>
      );
}