/**
 * Currency Formatter
 */
export const formatCurrency = (amount, currencySymbol = '$') => {
  if (amount === undefined || amount === null || isNaN(amount)) return `${currencySymbol}0.00`;
  return `${currencySymbol}${Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Date Formatter
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Status Badge Color Class Resolver
 */
export const getStatusBadgeClass = (status) => {
  switch ((status || '').toLowerCase()) {
    case 'available':
    case 'clean':
    case 'paid':
    case 'active':
    case 'completed':
    case 'checked-in':
    case 'operational':
      return 'badge-success';

    case 'occupied':
    case 'cleaning':
    case 'in progress':
    case 'pending':
    case 'partial':
    case 'under repair':
      return 'badge-warning';

    case 'dirty':
    case 'maintenance':
    case 'urgent':
    case 'cancelled':
    case 'terminated':
    case 'unpaid':
      return 'badge-danger';

    case 'confirmed':
    case 'inspected':
    case 'reserved':
      return 'badge-info';

    default:
      return 'badge-purple';
  }
};
