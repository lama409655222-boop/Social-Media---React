export function formatFacebookTime(isoDate, { lang = "ar", compact = false } = {}) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const diffSeconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  // نمط مختصر (مناسب للصور أو المساحات الضيقة)
  if (compact) {
    if (lang === "ar") {
      if (diffMinutes < 1) return "الآن";
      if (diffMinutes < 60) return `${diffMinutes} د`;
      if (diffHours < 24) return `${diffHours} س`;
      if (diffDays < 7) return `${diffDays} ي`;
      return `${Math.floor(diffDays / 7)} أ`;
    }

    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    return `${Math.floor(diffDays / 7)}w`;
  }

  // نمط فيسبوك القياسي (دقائق -> ساعات -> أيام -> تاريخ كامل)
  if (lang === "ar") {
    if (diffMinutes < 1) return "الآن";
    if (diffMinutes === 1) return "منذ دقيقة واحدة";
    if (diffMinutes === 2) return "منذ دقيقتين";
    if (diffMinutes < 60) return `منذ ${diffMinutes} دقائق`;

    if (diffHours === 1) return "منذ ساعة";
    if (diffHours === 2) return "منذ ساعتين";
    if (diffHours < 24) return `منذ ${diffHours} ساعات`;

    if (diffDays === 1) return "أمس";
    if (diffDays < 7) return `منذ ${diffDays} أيام`;

    return date.toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
      year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
    });
  }

  // الإنجليزية
  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
}