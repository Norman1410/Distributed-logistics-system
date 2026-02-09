import React, { useEffect, useRef } from 'react';
import QrScanner from 'qr-scanner';

QrScanner.WORKER_PATH = '/qr-scanner-worker.min.js'; // ✅ Make sure this is in /public

const EscanerQR = () => {
  const videoRef = useRef(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new QrScanner(
      videoRef.current,
      (result) => {
        alert(`📦 Código escaneado: ${result.data}`);
        scanner.stop(); // Stop after one successful scan
      },
      {
        returnDetailedScanResult: true,
      }
    );

    scannerRef.current = scanner;
    scanner.start();

    return () => {
      scanner.stop();
    };
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-center mb-4">Escanear Código QR</h2>
      <video ref={videoRef} className="mx-auto max-w-md rounded shadow border" />
    </div>
  );
};

export default EscanerQR;
