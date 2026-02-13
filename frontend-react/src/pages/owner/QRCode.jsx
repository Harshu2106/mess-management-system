import "./QRCode.css";

const QRCodePage = () => {
  // ---- CONFIG ----
  const messId = "MESS_123";
  const mealType = "LUNCH";
  const ownerId = "OWNER_789";

  // ---- TIME WINDOW (15 minutes validity) ----
  const issuedAt = Date.now();
  const expiresAt = issuedAt + 15 * 60 * 1000; // 15 mins

  // ---- PAYLOAD SENT TO BACKEND ----
  const payload = {
    messId,
    ownerId,
    mealType,
    issuedAt,
    expiresAt,
  };

  // Encode payload safely
  const encodedPayload = encodeURIComponent(
    btoa(JSON.stringify(payload))
  );

  // QR Generator API (STABLE)
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodedPayload}`;

  return (
    <div className="qr-container">
      <div className="qr-card">
        <h2>Mess Meal QR</h2>

        <div className="qr-info">
          <p><strong>Meal:</strong> {mealType}</p>
          <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
          <p><strong>Valid for:</strong> 15 minutes</p>
        </div>

        {/* QR IMAGE */}
        <img
          src={qrUrl}
          alt="Meal QR Code"
          width="320"
          height="320"
        />

        <p className="qr-note">
          Students must scan this QR during the valid meal time.
          Duplicate or late scans will be rejected.
        </p>
      </div>
    </div>
  );
};

export default QRCodePage;
