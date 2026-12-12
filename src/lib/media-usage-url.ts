export function mediaUsageUrl(value?: string): string | undefined {
  const input = value?.trim();
  if (!input || !/^https?:\/\//i.test(input)) return;
  const url = URL.parse(input);
  if (url && !url.username && !url.password) return url.href;
}
