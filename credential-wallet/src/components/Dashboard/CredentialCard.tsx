import type { Credential } from './types';
import SecureDataMask from '../SecureDataMask/SecureDataMask';
import './Dashboard.css';


function CredentialCard({ credential }: { credential: Credential }) {
    return (
        <li className="credential-card">
            <h2>Holder Type : {credential.type}</h2>
            <h3>Holder Name : {credential.holderName}</h3>
            <p>Issued On : {credential.issuedOn}</p>
            <p>Status : {credential.status}</p>
            <SecureDataMask data={credential.number} label={`${credential.type} number`} />
        </li>
    );
}


export default CredentialCard;