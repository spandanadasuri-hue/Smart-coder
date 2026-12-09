import React, { useState } from 'react';
import { Shield, Zap, CheckCircle2, Lock, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { verifyPayment } from '../services/api';

export default function PaymentModal({ show, onClose, onPaymentSuccess, details }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(0); // 0: initial, 1: tx init, 2: consensus, 3: verified
  const [manualTx, setManualTx] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!show) return null;

  const handleAutoPayDemo = async () => {
    setIsProcessing(true);
    setErrorMsg('');
    setStep(1);

    // Step 1: Initiating Tx
    await new Promise((r) => setTimeout(r, 800));
    setStep(2);

    // Step 2: Algorand Consensus
    await new Promise((r) => setTimeout(r, 1000));
    setStep(3);

    // Step 3: Tx Verified
    const generatedTxId = `DEMO-TX-ALGORAND-${Math.random().toString(36).substring(2, 10).toUpperCase()}-${Date.now()}`;
    
    try {
      await verifyPayment(generatedTxId);
      
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      await new Promise((r) => setTimeout(r, 600));
      setIsProcessing(false);
      setStep(0);
      onPaymentSuccess(generatedTxId);
    } catch (err) {
      setIsProcessing(false);
      setErrorMsg('Payment verification failed. Try again.');
    }
  };

  const handleManualVerify = async () => {
    if (!manualTx || manualTx.length < 10) {
      setErrorMsg('Please enter a valid Algorand transaction hash.');
      return;
    }

    setIsProcessing(true);
    setErrorMsg('');

    try {
      const res = await verifyPayment(manualTx);
      if (res.verified) {
        try {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
        setIsProcessing(false);
        onPaymentSuccess(manualTx);
      } else {
        setErrorMsg(res.reason || 'Transaction could not be verified on Algorand Testnet.');
        setIsProcessing(false);
      }
    } catch (err) {
      setIsProcessing(false);
      setErrorMsg('Transaction verification failed.');
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)', zIndex: 1055 }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content glass-card border-info border-opacity-50 text-white overflow-hidden shadow-lg">
          {/* Top Banner */}
          <div className="bg-primary bg-opacity-20 px-4 py-3 border-bottom border-primary border-opacity-30 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <Shield className="text-info" size={22} />
              <h5 className="modal-title mb-0 fw-bold gradient-text-cyan">
                Premium AI Optimization (x402 Protocol)
              </h5>
            </div>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              disabled={isProcessing}
            ></button>
          </div>

          <div className="modal-body p-4">
            {/* Amount details card */}
            <div className="p-3 mb-4 rounded-3 bg-dark border border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
              <div>
                <span className="text-muted small d-block mb-1">Required Payment</span>
                <span className="fs-3 fw-extrabold text-info">0.001 ALGO</span>
                <span className="badge bg-secondary bg-opacity-50 ms-2 small">Algorand Testnet</span>
              </div>
              <div className="text-end">
                <span className="badge bg-danger bg-opacity-25 text-danger border border-danger border-opacity-50 px-3 py-2 rounded-pill fw-semibold">
                  HTTP 402 Required
                </span>
              </div>
            </div>

            <p className="text-white-50 small mb-4">
              Premium optimization requires a small blockchain micropayment to prevent API spam and support local Small Language Model inference.
            </p>

            {/* Animation Steps */}
            {isProcessing ? (
              <div className="p-4 my-3 bg-dark bg-opacity-50 rounded-3 border border-info border-opacity-30 text-center">
                <div className="mb-3">
                  <Loader2 className="animate-spin text-info" size={36} />
                </div>
                {step === 1 && (
                  <div className="text-info fw-semibold">Initiating Algorand x402 Micropayment...</div>
                )}
                {step === 2 && (
                  <div className="text-warning fw-semibold">Broadcasting to Algorand Testnet & Awaiting Consensus...</div>
                )}
                {step === 3 && (
                  <div className="text-success fw-semibold">✓ Transaction Verified! Unlocking Phi-3 AI...</div>
                )}
                <div className="progress mt-3 bg-secondary bg-opacity-25" style={{ height: '6px' }}>
                  <div
                    className="progress-bar bg-info progress-bar-striped progress-bar-animated"
                    style={{ width: `${(step / 3) * 100}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <>
                {/* Auto Pay Demo Option */}
                <div className="p-3 mb-3 rounded-3 bg-primary bg-opacity-10 border border-primary border-opacity-30">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold text-white d-flex align-items-center gap-2">
                      <Zap size={18} className="text-warning" /> Auto Pay Demo Mode
                    </span>
                    <span className="badge bg-info bg-opacity-25 text-info">Recommended for Hackathons</span>
                  </div>
                  <p className="text-muted small mb-3">
                    Simulate a instant Algorand Testnet 0.001 ALGO payment with live node consensus animation.
                  </p>
                  <button
                    className="btn algorand-btn w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                    onClick={handleAutoPayDemo}
                  >
                    <span>Auto Pay Demo (0.001 ALGO)</span>
                    <ArrowRight size={16} />
                  </button>
                </div>

                {/* Manual Tx ID Input */}
                <div className="mb-3">
                  <label className="form-label text-muted small">Or Enter Algorand Transaction ID (TXID)</label>
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control bg-dark border-secondary text-white small"
                      placeholder="Enter Testnet TXID..."
                      value={manualTx}
                      onChange={(e) => setManualTx(e.target.value)}
                    />
                    <button
                      className="btn btn-outline-info text-info border-info"
                      type="button"
                      onClick={handleManualVerify}
                    >
                      Verify Tx
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div className="alert alert-danger small py-2 mt-2 mb-0" role="alert">
                    {errorMsg}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="modal-footer border-top border-secondary border-opacity-25 bg-dark bg-opacity-50 px-4 py-3">
            <button
              type="button"
              className="btn btn-outline-secondary text-white-50 btn-sm rounded-pill px-4"
              onClick={onClose}
              disabled={isProcessing}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
