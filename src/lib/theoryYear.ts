// Un seul sélecteur par page. On garde le choix dans l’onglet, y compris au retour arrière.
const picker = document.querySelector<HTMLFieldSetElement>('[data-theory-year]');
const key = 'allemandbercher:theory-year';
const selection = () => picker?.querySelector<HTMLInputElement>('input:checked')?.value ?? 'all';

function restore() {
  if (!picker) return;
  try {
    const saved = sessionStorage.getItem(key);
    const input = Array.from(picker.querySelectorAll('input')).find(option => option.value === saved);
    if (input) input.checked = true;
  } catch {
    // La sélection reste utilisable sans stockage.
  }
}

if (picker) {
  restore();
  picker.hidden = false;
  picker.addEventListener('change', () => {
    try { sessionStorage.setItem(key, selection()); } catch { /* Stockage désactivé. */ }
  });
  window.addEventListener('pageshow', restore);
}

export function onTheoryYear(update: (year: string, changed: boolean) => void) {
  let last = selection();
  update(last, false);
  const refresh = () => {
    const year = selection();
    if (year === last) return;
    last = year;
    update(year, true);
  };
  picker?.addEventListener('change', refresh);
  window.addEventListener('pageshow', refresh);
}

// Une fiche ouverte par un lien direct reste lisible avant son année d’introduction.
export const lessonYear = (year: string) => year === 'all' ? 11 : Math.max(Number(year), Number(picker?.dataset.firstYear || 9));
