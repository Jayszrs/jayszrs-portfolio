export default function ActionIcon({ icon: Icon, small = false }) {
  return (
    <span className={small ? "action-icon action-icon--small" : "action-icon"} aria-hidden="true">
      <Icon size={small ? 12 : 15} strokeWidth={2.15} />
    </span>
  );
}
