import AppointmentItem from './AppointmentItem';

export default function AppointmentList({ items, loading, onUpdate, onDelete }) {
  if (loading) {
    return <p className="text-sm text-slate-500 py-8 text-center">Loading patient queue...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-sm text-slate-500">
        No appointments match your current filter. Book a patient above to get started.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <AppointmentItem
          key={item.id}
          item={item}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}