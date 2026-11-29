import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CredentialContextValue, apiStatus, Credential } from '../components/Dashboard/types';
import { fetchCredentials } from '../api';


export const  CredentialsContext = createContext<CredentialContextValue | undefined>(undefined);

export const CredentialsProvider = ({ children }: { children: React.ReactNode }) => {
    const [credentials, setCredentials] = useState<Credential[]>([]);
    const [status, setStatus] = useState<apiStatus>('loading');
    const [errorMessage, setErrorMessage] = useState('');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let isActive = true;
        fetchCredentials()
            .then((data) => {
                if (!isActive) return;
                setCredentials(data);
                setStatus('success');
            })
            .catch((error: unknown) => {
                if (!isActive) return;
                setErrorMessage(error instanceof Error ? error.message : "Unknown error");
                setStatus('error');
            });

        return () => {
            isActive = false;
        }
    }, [attempt]);

    const retry = useCallback(() => {
        setStatus('loading');
        setAttempt((n) => n + 1);
    }, []);


    return (
        <CredentialsContext.Provider value={{ credentials, status, errorMessage, retryFetch: retry }}>
            {children}
        </CredentialsContext.Provider>
    );
    
}


export function useCredentials() {
    const context = useContext(CredentialsContext);

    if(context === undefined) {
        throw new Error('Context is not available');
    }
    return context;
}