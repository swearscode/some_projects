import { useState } from 'react';

export default function AppointmentForm({ onAdd }) {
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('Dr. Sharma');
  const [appointmentTime, setAppointmentTime] = useState('10:30 AM');
  const [notes, setNotes] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Pending');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    setSubmitting(true);
    const ok = await onAdd({
      patient_name: patientName.trim(),
      doctor_name: doctorName.trim(),
      appointment_time: appointmentTime.trim(),
      notes: notes.trim(),
      status: 'Scheduled',
      payment_status: paymentStatus,
    });

    if (ok) {
      setPatientName('');
      setNotes('');
      setPaymentStatus('Pending');
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <h2 className="text-base font-semibold text-slate-800">New Patient Appointment</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          type="text"
          required
          placeholder="Patient Name *"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />
        <input
          type="text"
          required
          placeholder="Doctor Name *"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />
        <input
          type="text"
          required
          placeholder="Time (e.g., 10:30 AM)"
          value={appointmentTime}
          onChange={(e) => setAppointmentTime(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />
        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
        >
          <option value="Pending">Payment: Pending</option>
          <option value="Paid">Payment: Paid</option>
        </select>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Visit reason / clinical notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition disabled:opacity-50"
        >
          {submitting ? 'Booking...' : '+ Book Appointment'}
        </button>
      </div>
    </form>
  );
}