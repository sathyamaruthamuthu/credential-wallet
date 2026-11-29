import { useState, useEffect } from 'react';
import './SecureDataMask.css';

interface SecureDataMaskProps {
    data: string;
    label?: string;
}

const REVEAL_DURATION_MS = 10000;

const maskValue = (value: string) => value.replace(/\d(?=.{4})/g, 'X');

function SecureDataMask({ data, label = 'Aadhaar number' }: SecureDataMaskProps) {
    const [isRevealed, setIsRevealed] = useState(false);
    const [status, setStatus] = useState('');

    useEffect(() => {
        if (!isRevealed) return;

        const timer = setTimeout(() => {
            setIsRevealed(false);
            setStatus(`${label} hidden`);
        }, REVEAL_DURATION_MS);

        return () => clearTimeout(timer);
    }, [isRevealed, label]);

    const handleReveal = () => {
        setIsRevealed(true);
        setStatus(`${label} revealed`);
    };

    return (
        <>
            {isRevealed ? (
                <span>{data}</span>
            ) : (
                <>
                    <span aria-hidden="true">{maskValue(data)}</span>
                    <span className="sr-text">
                        {`Masked ${label}, ending ${data.slice(-4)}`}
                    </span>
                </>
            )} {''}
            <button type="button" onClick={handleReveal} disabled={isRevealed}>
                Tap to Reveal
            </button>
            <span role="status" aria-live="polite" className="sr-text">
                {status}
            </span>
        </>
    );
}

export default SecureDataMask;