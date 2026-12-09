import { useState } from 'react';

const STATUS_OPTIONS = ['Scheduled', 'Checked In', 'Completed'];

export default function AppointmentItem({ item, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(item.notes || '');
  const [time, setTime] = useState(item.appointment_time || '');

  const handleSave = async () => {
    const ok = await onUpdate(item.id, { notes, appointment_time: time });
    if (ok) setIsEditing(false);
  };

  const togglePayment = () => {
    const nextPayment = item.payment_status === 'Paid' ? 'Pending' : 'Paid';
    onUpdate(item.id, { payment_status: nextPayment });
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="space-y-1 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-slate-900">{item.patient_name}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            {item.doctor_name}
          </span>
          {!isEditing && (
            <span className="text-xs font-medium text-teal-700">• {item.appointment_time}</span>
          )}
        </div>

        {isEditing ? (
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="px-2.5 py-1 border border-slate-300 rounded text-sm w-32"
            />
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Clinical notes"
              className="px-2.5 py-1 border border-slate-300 rounded text-sm flex-1"
            />
          </div>
        ) : (
          item.notes && <p className="text-sm text-slate-600">{item.notes}</p>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={item.status}
          onChange={(e) => onUpdate(item.id, { status: e.target.value })}
          className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50"
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={togglePayment}
          className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border transition ${
            item.payment_status === 'Paid'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}
        >
          {item.payment_status}
        </button>

        {isEditing ? (
          <button
            type="button"
            onClick={handleSave}
            className="text-xs px-3 py-1.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="text-xs px-3 py-1.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
          >
            Edit
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="text-xs px-3 py-1.5 border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}