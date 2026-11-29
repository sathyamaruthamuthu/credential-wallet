import { useCredentials } from '../../context/CredentialsContext';
import CredentialCard from './CredentialCard';
import './Dashboard.css';
import './types';


function Dashboard() {
    const { credentials, status } = useCredentials();

  console.log("Credentials:", credentials);
  console.log("status:", status);

  return (
    <div>
      <h2>Dashboard</h2>
      <ul className="credentials-grid">
        {credentials.map((credential) => (
            <CredentialCard key={credential.id} credential={credential} />
        ))}

      </ul>
    </div>
  );
}

export default Dashboard;