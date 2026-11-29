import type { Credential } from './components/Dashboard/types';

export async function fetchCredentials(): Promise<Credential[]> {
    const state = new URLSearchParams(window.location.search).get('state');
    if(state === "error"){
        throw new Error("Error fetching credentials");
    }else if(state === "empty"){
        return [];
    }

    const apiUrl = '/api/credentials'; 
    const responseObj = await fetch(apiUrl);
    if (!responseObj.ok) {
       throw new Error(`Request failed with status ${responseObj.status}`);
    }
    return responseObj.json();

}