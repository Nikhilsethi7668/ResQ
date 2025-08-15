export default function SOSDetailsDrawer({ sos }) {
    if (!sos) return null;
    return (
      <div className="w-72 bg-white shadow-lg p-4">
        <h2 className="text-lg font-bold">SOS Details</h2>
        <p><strong>Name:</strong> {sos.name}</p>
        <p><strong>Message:</strong> {sos.message}</p>
        <p><strong>Urgency:</strong> {sos.urgency}</p>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
          Assign to Responder
        </button>
      </div>
    );
  }
  