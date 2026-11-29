/* Kolom "category" belum ada di tabel projects, jadi kategori ditebak dari judul (sama seperti situs lama). */
export function getProjectCategory(project) {
  const title = String(project?.title || '').toLowerCase();
  if (title.includes('vervocare')) return 'BUSINESS & DIGITAL SYSTEM';
  if (title.includes('kostiqo')) return 'PROPERTY & DIGITAL SYSTEM';
  if (title.includes('nerforit')) return 'TECHNOLOGY & E-COMMERCE';
  return 'DIGITAL PROJECT';
}

export function getProjectType(project) {
  const category = getProjectCategory(project);
  if (category.includes('BUSINESS')) return 'Business Project';
  if (category.includes('PROPERTY')) return 'Property Project';
  if (category.includes('TECHNOLOGY')) return 'Technology Project';
  return 'Digital Project';
}

export function normalizeTechStack(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map((v) => v.trim()).filter(Boolean);
  return [];
}

export function getProjectFocus(project) {
  const stack = normalizeTechStack(project?.tech_stack);
  return stack.length ? stack.slice(0, 3).join(' · ') : 'Digital System';
}

export function getProjectNumber(project, index) {
  const n = Number(project?.sort_order);
  return String(Number.isFinite(n) && n > 0 ? n : index + 1).padStart(2, '0');
}
