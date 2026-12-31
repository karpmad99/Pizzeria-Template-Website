/** Dopisuje ",00" do pełnych kwot, o ile cena nie ma już groszy. */
export function formatPrice(value: string): string {
  const text = value.trim();
  if (/\d+,\d{2}/.test(text)) return text;
  return text.replace(/(\+?\d+)(?=\s*(zł|$))/g, '$1,00');
}

export function phoneHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:+48${digits.replace(/^48(?=\d{9}$)/, '')}`;
}
