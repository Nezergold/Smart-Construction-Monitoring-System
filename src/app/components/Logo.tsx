export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Building structure - Abstract B shape */}
      <rect x="20" y="45" width="25" height="55" fill="#2563EB" rx="2" />
      <rect x="20" y="45" width="25" height="15" fill="#3B82F6" rx="2" />
      <rect x="48" y="35" width="25" height="65" fill="#1E40AF" rx="2" />
      <rect x="48" y="35" width="25" height="18" fill="#2563EB" rx="2" />
      <rect x="76" y="55" width="25" height="45" fill="#1D4ED8" rx="2" />
      <rect x="76" y="55" width="25" height="12" fill="#3B82F6" rx="2" />
      
      {/* Window details on buildings */}
      <rect x="26" y="52" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="34" y="52" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="26" y="65" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="34" y="65" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="26" y="78" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="34" y="78" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      
      <rect x="54" y="42" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="62" y="42" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="54" y="55" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="62" y="55" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="54" y="68" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="62" y="68" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="54" y="81" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="62" y="81" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      
      <rect x="82" y="62" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="90" y="62" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="82" y="75" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="90" y="75" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="82" y="88" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      <rect x="90" y="88" width="4" height="5" fill="white" opacity="0.6" rx="0.5" />
      
      {/* Drone body */}
      <ellipse cx="60" cy="22" rx="12" ry="6" fill="#F97316" />
      <ellipse cx="60" cy="22" rx="8" ry="4" fill="#FB923C" />
      
      {/* Drone propellers */}
      <g>
        {/* Front left propeller */}
        <line x1="48" y1="18" x2="52" y2="18" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="50" cy="18" r="3" fill="#94A3B8" opacity="0.4" />
        
        {/* Front right propeller */}
        <line x1="68" y1="18" x2="72" y2="18" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="70" cy="18" r="3" fill="#94A3B8" opacity="0.4" />
        
        {/* Back left propeller */}
        <line x1="48" y1="26" x2="52" y2="26" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="50" cy="26" r="3" fill="#94A3B8" opacity="0.4" />
        
        {/* Back right propeller */}
        <line x1="68" y1="26" x2="72" y2="26" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="70" cy="26" r="3" fill="#94A3B8" opacity="0.4" />
      </g>
      
      {/* Drone arms */}
      <line x1="54" y1="20" x2="50" y2="18" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="66" y1="20" x2="70" y2="18" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="54" y1="24" x2="50" y2="26" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="66" y1="24" x2="70" y2="26" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      
      {/* Camera/sensor on drone */}
      <circle cx="60" cy="24" r="2.5" fill="#1E293B" />
      <circle cx="60" cy="24" r="1.5" fill="#3B82F6" opacity="0.8" />
    </svg>
  );
}
