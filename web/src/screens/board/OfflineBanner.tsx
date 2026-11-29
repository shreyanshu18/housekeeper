/**
 * The design's offline note (S3), at the top of the board while this phone cannot reach
 * the server. Everything still works: changes are kept on the phone and sync when it is back.
 */
export function OfflineBanner() {
  return (
    <div
      role="status"
      style={{ background: "#FFF1D2", color: "#6B4500", borderRadius: "16px", padding: "12px 16px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", lineHeight: "20px", fontWeight: 700 }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B4500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
        <path d="M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M8.500 16.500a5 5 0 017 0" />
        <circle cx="12" cy="20" r="1" />
      </svg>
      You're offline. I saved your words and will sync them when you're back.
    </div>
  );
}

/** "2 changes are waiting", under the list while offline. */
export function WaitingNote({ count }: { readonly count: number }) {
  if (count === 0) {
    return null;
  }
  return (
    <div style={{ fontSize: "14px", color: "#5B6579", margin: "8px 4px", lineHeight: "20px" }}>
      {count === 1 ? "1 change is waiting to sync" : `${count} changes are waiting to sync`}
    </div>
  );
}
