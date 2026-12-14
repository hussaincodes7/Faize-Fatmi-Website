const IMAGE_GUIDANCE = /(?:suggested|recommended|permission[- ]cleared|image slot|avoid generic stock|admin(?: panel)?|upload|placeholder|image will be added|\bwebp\b|\b\d{3,4}\s*[×x]\s*\d{3,4}\s*(?:px)?\b|تجویز کردہ|ایڈمن پینل|اپ ?لوڈ|تصویر کی جگہ|پیش منظر|غیر متعلقہ\s*stock\s*تصویر\s*سے گریز)/i;

export function visibleImageCaption(value) {
  const caption = String(value || '').trim();
  return caption && !IMAGE_GUIDANCE.test(caption) ? caption : '';
}
