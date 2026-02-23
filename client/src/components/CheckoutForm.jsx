import { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import api from '../api/axios';

const CheckoutForm = ({ reservationId, onSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [message, setMessage] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setIsProcessing(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${window.location.origin}/dashboard`, // We handle success manually usually, but Stripe redirects
            },
            redirect: 'if_required'
        });

        if (error) {
            setMessage(error.message);
            setIsProcessing(false);
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            // Call backend to confirm
            try {
                await api.post('/reservations/confirm', {
                    paymentIntentId: paymentIntent.id
                });
                setMessage('Payment successful! Redirecting...');
                if (onSuccess) onSuccess();
            } catch (err) {
                setMessage('Payment succeeded but confirmation failed. Contact support.');
                console.error(err);
            }
            setIsProcessing(false);
        } else {
            setMessage('Unexpected state.');
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 border p-4 rounded bg-gray-50">
            <PaymentElement />
            <button
                disabled={isProcessing || !stripe || !elements}
                id="submit"
                className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
            >
                <span id="button-text">
                    {isProcessing ? 'Processing...' : 'Pay now'}
                </span>
            </button>
            {message && <div id="payment-message" className="mt-2 text-center text-red-500">{message}</div>}
        </form>
    );
};

export default CheckoutForm;
