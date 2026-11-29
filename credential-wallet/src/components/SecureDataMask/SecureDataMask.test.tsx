import { act, fireEvent, render, screen } from '@testing-library/react';
import SecureDataMask from './SecureDataMask';

describe('SecureDataMask', () => {
    afterEach(() => {
        jest.useRealTimers();
    });

    it('renders a masked value and accessible details using the default label', () => {
        render(<SecureDataMask data="123456789012" />);

        expect(screen.getByText('XXXXXXXX9012')).toBeInTheDocument();
        expect(screen.getByText('Masked Aadhaar number, ending 9012')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Tap to Reveal' })).toBeEnabled();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('uses a custom label in the accessible text and reveal status', () => {
        render(<SecureDataMask data="987654321098" label="PAN number" />);

        expect(screen.getByText('Masked PAN number, ending 1098')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Tap to Reveal' }));

        expect(screen.getByRole('status')).toHaveTextContent('PAN number revealed');
    });

    it('reveals the full value and disables the reveal button', () => {
        render(<SecureDataMask data="123456789012" />);

        fireEvent.click(screen.getByRole('button', { name: 'Tap to Reveal' }));

        expect(screen.getByText('123456789012')).toBeInTheDocument();
        expect(screen.queryByText('XXXXXXXX9012')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Tap to Reveal' })).toBeDisabled();
        expect(screen.getByRole('status')).toHaveTextContent('Aadhaar number revealed');
    });

    it('hides the value automatically after ten seconds', () => {
        jest.useFakeTimers();
        render(<SecureDataMask data="123456789012" />);

        fireEvent.click(screen.getByRole('button', { name: 'Tap to Reveal' }));
        expect(screen.getByText('123456789012')).toBeInTheDocument();

        act(() => {
            jest.advanceTimersByTime(10000);
        });

        expect(screen.queryByText('123456789012')).not.toBeInTheDocument();
        expect(screen.getByText('XXXXXXXX9012')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Tap to Reveal' })).toBeEnabled();
        expect(screen.getByRole('status')).toHaveTextContent('Aadhaar number hidden');
    });

    it('does not mask fewer than five digits', () => {
        render(<SecureDataMask data="1234" />);

        expect(screen.getByText('1234')).toBeInTheDocument();
        expect(screen.getByText('Masked Aadhaar number, ending 1234')).toBeInTheDocument();
    });

    it('keeps the dashes and masks only the digits', () => {
        render(<SecureDataMask data="1234-5678-9012" />);

        expect(screen.getByText('XXXX-XXXX-9012')).toBeInTheDocument();
        expect(screen.getByText('Masked Aadhaar number, ending 9012')).toBeInTheDocument();
    });

    it('stays revealed until exactly ten seconds have passed', () => {
        jest.useFakeTimers();
        render(<SecureDataMask data="123456789012" />);

        fireEvent.click(screen.getByRole('button', { name: 'Tap to Reveal' }));

        act(() => {
            jest.advanceTimersByTime(9999);
        });
        expect(screen.getByText('123456789012')).toBeInTheDocument();

        act(() => {
            jest.advanceTimersByTime(1);
        });
        expect(screen.queryByText('123456789012')).not.toBeInTheDocument();
        expect(screen.getByText('XXXXXXXX9012')).toBeInTheDocument();
    });

    it('clears the pending timer when unmounted while revealed', () => {
        jest.useFakeTimers();
        const { unmount } = render(<SecureDataMask data="123456789012" />);

        fireEvent.click(screen.getByRole('button', { name: 'Tap to Reveal' }));
        expect(jest.getTimerCount()).toBeGreaterThan(0);

        unmount();
        expect(jest.getTimerCount()).toBe(0);
    });
});