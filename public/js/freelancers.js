async function loadFreelancers() {
  const res = await fetch('/api/freelancers');
  const list = await res.json();
  const container = document.getElementById('freelancersList');
  const q = document.getElementById('searchFreelancer').value.trim().toLowerCase();
  const filtered = list.filter(f => (f.name + ' ' + f.skills).toLowerCase().includes(q));
  if (!filtered.length) { container.innerHTML = '<p>No freelancers yet.</p>'; return; }
  container.innerHTML = filtered.map(f => `
    <div class="card item">
      <h3>${escapeHtml(f.name)}</h3>
      <p><strong>Skills:</strong> ${escapeHtml(f.skills)}</p>
      <p>${escapeHtml(f.experience)}</p>
      <div class="meta">
        <span>Rate: ${escapeHtml(f.rate || '-')}</span>
        <span>
          <button onclick="editFreelancer('${f._id}')">Edit</button>
          <button onclick="deleteFreelancer('${f._id}')">Delete</button>
        </span>
      </div>
    </div>`).join('');
}

function escapeHtml(s){ if(!s) return ''; return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

document.getElementById('newFreelancerBtn').addEventListener('click', ()=> openFreelancerModal());
document.getElementById('cancelFreelancer').addEventListener('click', ()=> closeFreelancerModal());
document.getElementById('searchFreelancer').addEventListener('input', loadFreelancers);

function openFreelancerModal(f){ 
  const modal = document.getElementById('freelancerModal'); modal.classList.remove('hidden');
  const form = document.getElementById('freelancerForm');
  form.id.value = f ? f._id : '';
  form.name.value = f ? f.name : '';
  form.skills.value = f ? f.skills : '';
  form.experience.value = f ? f.experience : '';
  form.rate.value = f ? f.rate : '';
  form.contact.value = f ? f.contact : '';
  document.getElementById('fModalTitle').innerText = f ? 'Edit Freelancer' : 'New Freelancer';
}

function closeFreelancerModal(){ document.getElementById('freelancerModal').classList.add('hidden'); document.getElementById('freelancerForm').reset(); }

document.getElementById('freelancerForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const f = e.target;
  const id = f.id.value;
  const payload = { name: f.name.value, skills: f.skills.value, experience: f.experience.value, rate: f.rate.value, contact: f.contact.value };
  if (id) {
    await fetch('/api/freelancers/' + id, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  } else {
    await fetch('/api/freelancers', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  }
  closeFreelancerModal(); loadFreelancers();
});

async function editFreelancer(id){
  const res = await fetch('/api/freelancers'); const all = await res.json();
  const fr = all.find(x=>x._id===id);
  openFreelancerModal(fr);
}

async function deleteFreelancer(id){
  if(!confirm('Delete this freelancer?')) return;
  await fetch('/api/freelancers/' + id, { method:'DELETE' });
  loadFreelancers();
}

loadFreelancers();