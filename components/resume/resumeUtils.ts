export const getYear = (date: string) => {
    if (!date) return '';
    // Handle YYYY-MM-DD or YYYY
    return date.split('-')[0];
};

export const getShortMonth = (date: string) => {
    if (!date) return '';
    const parts = date.split('-');
    if (parts.length < 2) return ''; // Only year provided

    const month = parseInt(parts[1], 10);
    // 0-indexed for array, but 1-indexed in date string
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[month - 1] || '';
};
