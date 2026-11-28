/* Shared numerical helpers. Non-conventional cash flows need a separate analysis. */
function courseTRI(flows) {
  if (!Array.isArray(flows) || flows.length < 2 || !flows.every(Number.isFinite)) return NaN;
  const nonzero = flows.filter(v => v !== 0);
  const changes = nonzero.slice(1).filter((v, i) => Math.sign(v) !== Math.sign(nonzero[i])).length;
  if (changes !== 1) return NaN;
  const scale = Math.max(...flows.map(Math.abs));
  const normalized = flows.map(v => v / scale);
  // x = log(1+r): r always remains above -100%. Scale terms to avoid overflow.
  const value = x => {
    const shift = Math.max(0, -(flows.length - 1) * x);
    return normalized.reduce((sum, v, t) => sum + v * Math.exp(-t * x - shift), 0);
  };
  let lo = -36, hi = 36, flo = value(lo);
  if (Math.sign(flo) === Math.sign(value(hi))) return NaN;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const fm = value(mid);
    if (fm === 0 || hi - lo < 1e-13) return Math.expm1(mid);
    if (Math.sign(fm) === Math.sign(flo)) { lo = mid; flo = fm; }
    else hi = mid;
  }
  return NaN;
}

document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  const navigate = window.showSection || window.go;
  if (!main || !navigate) return;
  main.id = 'contenu';
  const skip = document.createElement('a');
  skip.href = '#contenu'; skip.className = 'skip-link'; skip.textContent = 'Aller au contenu';
  document.body.prepend(skip);
  const home = document.createElement('a');
  home.href = 'index.html'; home.className = 'course-home'; home.textContent = '← Les trois applications';
  document.querySelector('header').insertAdjacentElement('afterend', home);

  const applyHash = () => {
    const section = document.getElementById(location.hash.slice(1));
    if (section?.classList.contains('section')) {
      navigate(section.id);
      document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.classList.contains('active')) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      const heading = section.querySelector('h1');
      if (heading) { heading.tabIndex = -1; heading.focus({preventScroll: true}); }
      window.scrollTo(0, 0);
      // Charts initialized in hidden sections need to use the visible dimensions.
      if (window.Chart) Object.values(Chart.instances).forEach(chart => chart.resize());
    }
  };
  document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', () => {
      const section = document.querySelector('.section.active');
      if (section) {
        if (location.hash === '#' + section.id) applyHash();
        else { history.pushState(null, '', '#' + section.id); applyHash(); }
      }
    });
  });
  window.addEventListener('hashchange', applyHash);
  window.addEventListener('popstate', applyHash);
  applyHash();

  // Label both static controls and controls generated when the duration changes.
  const labelControls = () => {
    document.querySelectorAll('input[id], select[id]').forEach(input => {
      if (input.labels?.length || input.hasAttribute('aria-label')) return;
      const group = input.closest('.control-group');
      const label = group?.querySelector('label');
      const siblings = group ? [...group.querySelectorAll('input, select')] : [];
      if (label && siblings.length === 1) label.htmlFor = input.id;
      else if (/^(vf-|tf-|drf-|fntCAInputs-|fntChargeInputs-)/.test(input.id)) {
        const year = Number(input.id.split('-').pop()) + 1;
        const type = input.id.startsWith('fntCA') ? "Chiffre d’affaires" : input.id.startsWith('fntCharge') ? 'Charges' : 'Flux';
        input.setAttribute('aria-label', `${type}, année ${year}, en k€`);
      } else if (label) input.setAttribute('aria-label', label.textContent.trim());
    });
  };
  labelControls();
  new MutationObserver(labelControls).observe(main, {childList: true, subtree: true});
  document.querySelectorAll('canvas').forEach(canvas => {
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', canvas.closest('.card')?.querySelector('.card-title')?.textContent.trim() || 'Graphique du simulateur');
  });
});
