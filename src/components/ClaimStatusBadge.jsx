export default function ClaimStatusBadge({ status }) {
  const styles = {
    'Approved': 'bg-green-100 text-green-700 border-green-200',
    'Rejected': 'bg-red-100 text-red-700 border-red-200',
    'Pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Under Review': 'bg-blue-100 text-blue-700 border-blue-200',
    'Active': 'bg-green-100 text-green-700 border-green-200',
    'Expiring Soon': 'bg-orange-100 text-orange-700 border-orange-200',
    'Expired': 'bg-gray-100 text-gray-600 border-gray-200',
  };

  const dots = {
    'Approved': 'bg-green-500',
    'Rejected': 'bg-red-500',
    'Pending': 'bg-yellow-500',
    'Under Review': 'bg-blue-500',
    'Active': 'bg-green-500',
    'Expiring Soon': 'bg-orange-500',
    'Expired': 'bg-gray-400',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] || 'bg-gray-400'}`} />
      {status}
    </span>
  );
}
