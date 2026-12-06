function unlockAchievement(id, title, icon = '🏆') {
    const saved = JSON.parse(localStorage.getItem('miroteka_ach') || '{}');
    if (saved[id]) return; // Уже получено раньше
    saved[id] = true;
    localStorage.setItem('miroteka_ach', JSON.stringify(saved));
  
    const toast = document.createElement('div');
    toast.innerHTML = `<div style="font-size:26px">${icon}</div><div><div style="font-size:11px;color:#facc15;font-weight:bold">ДОСТИЖЕНИЕ ПОЛУЧЕНО!</div><div style="font-size:14px;font-weight:bold;color:#fff">${title}</div></div>`;
    Object.assign(toast.style, {
      position:'fixed', top:'-90px', right:'20px', background:'#1e293b', border:'3px solid #facc15',
      borderRadius:'12px', padding:'12px 18px', display:'flex', gap:'12px', alignItems:'center',
      boxShadow:'0 10px 25px rgba(0,0,0,0.6)', zIndex:'99999', transition:'top 0.4s ease', fontFamily:'sans-serif'
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.style.top = '20px', 50);
    setTimeout(() => { toast.style.top = '-90px'; setTimeout(() => toast.remove(), 400); }, 3500);
  }
  