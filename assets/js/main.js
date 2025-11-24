
// Accessible theme toggle (light/dark) - bonus
const toggle = document.getElementById('themeToggle');
if(toggle){
  const root = document.documentElement;
  toggle.addEventListener('click', ()=>{
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    toggle.setAttribute('aria-pressed', next==='dark' ? 'false':'true');
  });
}

// Simple client-side filter for personalities (bonus dynamic component)
const filterInput = document.getElementById('personFilter');
if(filterInput){
  filterInput.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    const items = document.querySelectorAll('.person-item');
    items.forEach(it=>{
      const txt = it.dataset.keywords || it.textContent;
      it.style.display = txt.toLowerCase().includes(q) ? 'block' : 'none';
    });
  });
}
