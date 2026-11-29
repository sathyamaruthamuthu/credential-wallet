export type Credential = {
    id: string;
    type: string;
    holderName: string;
    number: string;
    issuedOn: string;
    status: 'active' | 'revoked' | 'expired';
}

export type apiStatus = 'loading' | 'success' | 'error';


export type CredentialContextValue = {
    credentials: Credential[];
    status: apiStatus;
    errorMessage: string;
    retryFetch: () => void;
};