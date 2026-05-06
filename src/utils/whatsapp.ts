export const WHATSAPP_NUMBER = '237656159095';

export const getWhatsAppUrl = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

export const handleWhatsAppRedirect = (message: string) => {
  window.open(getWhatsAppUrl(message), '_blank');
};
