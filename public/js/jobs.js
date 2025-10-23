async function loadJobs() {
  const res = await fetch('/api/jobs');
  const list = await res.json();
  const container = document.getElementById('jobsList');
  const q = document.getElementById('searchJob').value.trim().toLowerCase();
  const filtered = list.filter(j => (j.title + ' ' + j.description + ' ' + j.client).toLowerCase().includes(q));
  if (!filtered.length) { container.innerHTML = '<p>No jobs yet.</p>'; return; }
  container.innerHTML = filtered.map(j => `
    <div class="card item">
      <h3>${escapeHtml(j.title)}</h3>
      <p>${escapeHtml(j.description)}</p>
      <div class="meta">
        <span>Budget: ${escapeHtml(j.budget || '-')}</span>
        <span>
          <button onclick="editJob('${j._id}')">Edit</button>
          <button onclick="deleteJob('${j._1d || j._id}')">Delete</button>
        </span>
      </div>
    </div>`).join('');
}

function escapeHtml(s){ if(!s) return ''; return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

document.getElementById('newJobBtn').addEventListener('click', ()=> openJobModal());
document.getElementById('cancelJob').addEventListener('click', ()=> closeJobModal());
document.getElementById('searchJob').addEventListener('input', loadJobs);

function openJobModal(job){ 
  const modal = document.getElementById('jobModal'); modal.classList.remove('hidden');
  const form = document.getElementById('jobForm');
  form.id.value = job ? job._id : '';
  form.title.value = job ? job.title : '';
  form.description.value = job ? job.description : '';
  form.hours.value = job ? job.hours : '';
  form.budget.value = job ? job.budget : '';
  form.client.value = job ? job.client : '';
  document.getElementById('modalTitle').innerText = job ? 'Edit Job' : 'New Job';
}

function closeJobModal(){ document.getElementById('jobModal').classList.add('hidden'); document.getElementById('jobForm').reset(); }

document.getElementById('jobForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const f = e.target;
  const id = f.id.value;
  const payload = { title: f.title.value, description: f.description.value, hours: f.hours.value, budget: f.budget.value, client: f.client.value };
  if (id) {
    await fetch('/api/jobs/' + id, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  } else {
    await fetch('/api/jobs', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
  }
  closeJobModal(); loadJobs();
});

async function editJob(id){
  const res = await fetch('/api/jobs'); const all = await res.json();
  const job = all.find(j=>j._id===id);
  openJobModal(job);
}

async function deleteJob(id){
  if(!confirm('Delete this job?')) return;
  await fetch('/api/jobs/' + id, { method:'DELETE' });
  loadJobs();
}

loadJobs();