export const getCookie = (name: string): string => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(';').shift() || '';
    console.log(`Cookie ${name}:`, cookieValue);
    return cookieValue;
  }
  console.log(`Cookie ${name}: not found`);
  return '';
};

export const getFacebookCookies = () => {
  console.log('Getting Facebook cookies...');
  console.log('All cookies:', document.cookie);

  const cookies = {
    fbc: getCookie('_fbc'),
    fbp: getCookie('_fbp')
  };

  console.log('Facebook cookies:', cookies);
  return cookies;
};
