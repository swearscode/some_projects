import { useState } from 'react';
import { useUser, UserButton } from '@clerk/react';
import { useAppointments } from './hooks/useAppointments';
import AuthForm from './components/AuthForm';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';

export default function App() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const {
    appointments,
    loading,
    error,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  } = useAppointments(user);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  if (!isSignedIn) {
    return <AuthForm />;
  }

  const filtered = appointments.filter((item) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesQuery =
      item.patient_name.toLowerCase().includes(search.toLowerCase()) ||
      item.doctor_name.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const paidCount = appointments.filter((a) => a.payment_status === 'Paid').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-teal-700">Welldone Health</h1>
            <p className="text-xs text-slate-500">Clinic Operations & Patient Queue</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-600 hidden sm:inline">
              {user.primaryEmailAddress?.emailAddress}
            </span>
            <UserButton />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500">Total Appointments</p>
            <p className="text-2xl font-bold mt-1">{appointments.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500">Checked In</p>
            <p className="text-2xl font-bold mt-1 text-teal-600">
              {appointments.filter((a) => a.status === 'Checked In').length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-500">Payments Settled</p>
            <p className="text-2xl font-bold mt-1 text-emerald-600">
              {paidCount} / {appointments.length}
            </p>
          </div>
        </div>

        <AppointmentForm onAdd={addAppointment} />

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-sm border border-rose-200">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <input
            type="text"
            placeholder="Search patient or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm sm:w-72"
          />
          <div className="flex gap-2 flex-wrap">
            {['All', 'Scheduled', 'Checked In', 'Completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium ${
                  statusFilter === tab
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <AppointmentList
          items={filtered}
          loading={loading}
          onUpdate={updateAppointment}
          onDelete={deleteAppointment}
        />
      </main>
    </div>
  );
}