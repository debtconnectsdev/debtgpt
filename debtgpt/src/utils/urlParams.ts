export const getUrlParams = () => {
  console.log('Getting URL parameters...');
  console.log('Current URL:', window.location.href);
  console.log('Query string:', window.location.search);

  const params = new URLSearchParams(window.location.search);

  const urlParams = {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || '',
    fbclid: params.get('fbclid') || '',
    gclid: params.get('gclid') || ''
  };

  console.log('Extracted URL params:', urlParams);
  return urlParams;
};
