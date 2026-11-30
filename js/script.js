const STORE = {employees:"sikep_employees", positions:"sikep_positions", sections:"sikep_sections", logged:"sikep_logged"};
const defaults = {
  positions:["Kepala Desa","Sekretaris Desa","Kaur Keuangan","Kaur Umum","Kasi Pemerintahan","Kasi Pelayanan","Kepala Dusun"],
  sections:["Pemerintahan","Sekretariat","Keuangan","Pelayanan","Kewilayahan"],
  employees:[
    {id:"DESA001",name:"Andi Saputra",gender:"Laki-laki",phone:"081234567801",position:"Kepala Desa",section:"Pemerintahan",status:"Aktif",join:"2022-01-10",address:"Desa Sejahtera"},
    {id:"DESA002",name:"Maria Lestari",gender:"Perempuan",phone:"081234567802",position:"Sekretaris Desa",section:"Sekretariat",status:"Aktif",join:"2022-03-15",address:"Desa Sejahtera"},
    {id:"DESA003",name:"Budi Santoso",gender:"Laki-laki",phone:"081234567803",position:"Kaur Keuangan",section:"Keuangan",status:"Aktif",join:"2023-02-01",address:"Desa Sejahtera"}
  ]
};
function read(key, fallback){try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v)}catch{return fallback}}
function save(key,value){localStorage.setItem(key,JSON.stringify(value))}
function seed(){
  if(localStorage.getItem(STORE.positions)===null) save(STORE.positions,defaults.positions);
  if(localStorage.getItem(STORE.sections)===null) save(STORE.sections,defaults.sections);

  // Isi data contoh hingga total 50 pegawai tanpa menghapus data yang sudah dibuat admin.
  const names = [
    "Andi Saputra","Maria Lestari","Budi Santoso","Siti Aminah","Rudi Hartono",
    "Dewi Anggraini","Yusuf Maulana","Nurul Hidayah","Agus Setiawan","Rina Marlina",
    "Fajar Pratama","Lina Wulandari","Dedi Kurniawan","Maya Sari","Hendra Wijaya",
    "Putri Amelia","Rizky Firmansyah","Nina Oktaviani","Eko Prasetyo","Fitri Handayani",
    "Arif Rahman","Indah Permata","Joko Susilo","Sri Wahyuni","Dimas Saputra",
    "Novi Yuliana","Ahmad Fauzi","Rani Puspita","Tono Haryanto","Vina Aprilia",
    "Wahyu Nugroho","Lilis Setyaningsih","Iwan Setiawan","Desi Natalia","Bayu Pamungkas",
    "Yuni Kartika","Mulyadi","Citra Maharani","Rangga Prakoso","Eka Safitri",
    "Doni Irawan","Tari Oktavia","Gilang Ramadhan","Melati Kusuma","Slamet Riyadi",
    "Anisa Fitriani","Kevin Alexander","Nanda Febriani","Robertus Neno","Yohana Berek"
  ];
  const positions = ["Kepala Desa","Sekretaris Desa","Kaur Keuangan","Kaur Umum","Kasi Pemerintahan","Kasi Pelayanan","Kepala Dusun"];
  const sections = ["Pemerintahan","Sekretariat","Keuangan","Pelayanan","Kewilayahan"];
  const existing = read(STORE.employees, []);
  const knownIds = new Set(existing.map(x => String(x.id).toUpperCase()));
  const samples = names.map((name,i) => ({
    id:`DESA${String(i+1).padStart(3,"0")}`,
    name,
    gender:i%2===0?"Laki-laki":"Perempuan",
    phone:`08${String(1234567801+i).padStart(10,"0")}`,
    position:positions[i%positions.length],
    section:sections[i%sections.length],
    status:i%9===8?"Nonaktif":"Aktif",
    join:`${2020+(i%6)}-${String((i%12)+1).padStart(2,"0")}-${String((i%27)+1).padStart(2,"0")}`,
    address:`Desa Sejahtera, wilayah dusun ${1+(i%4)}`
  }));
  const merged = [...existing];
  for(const person of samples){
    if(merged.length>=50) break;
    if(!knownIds.has(person.id)){
      merged.push(person);
      knownIds.add(person.id);
    }
  }
  if(localStorage.getItem(STORE.employees)===null || merged.length>existing.length){
    save(STORE.employees,merged);
  }
}
function loggedIn(){return sessionStorage.getItem(STORE.logged)==="yes"}
function requireLogin(){if(!loggedIn()&&!location.pathname.endsWith("index.html")&&location.pathname!=="/"){location.href="index.html"}}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function initLogin(){
 const form=document.getElementById("loginForm");if(!form)return;
 if(loggedIn()){location.href="dashboard.html";return}
 form.addEventListener("submit",e=>{e.preventDefault();const u=document.getElementById("username").value.trim(),p=document.getElementById("password").value; if(u==="admin"&&p==="admin123"){sessionStorage.setItem(STORE.logged,"yes");location.href="dashboard.html"}else document.getElementById("loginError").textContent="Nama pengguna atau kata sandi tidak sesuai."});
}
function initCommon(){document.querySelectorAll("[data-logout]").forEach(b=>b.addEventListener("click",()=>{sessionStorage.removeItem(STORE.logged);location.href="index.html"}))}
function employees(){return read(STORE.employees,defaults.employees)}
function initDashboard(){
 const e=employees(),p=read(STORE.positions,defaults.positions),s=read(STORE.sections,defaults.sections);
 const set=(id,n)=>{const el=document.getElementById(id);if(el)el.textContent=n};
 set("statPegawai",e.length);set("statJabatan",p.length);set("statBagian",s.length);set("statAktif",e.filter(x=>x.status==="Aktif").length);
 const body=document.getElementById("recentEmployees");if(body){body.innerHTML=e.slice(-5).reverse().map(x=>`<tr><td class="person-cell">${escapeHTML(x.name)}</td><td>${escapeHTML(x.id)}</td><td>${escapeHTML(x.position)}</td><td>${escapeHTML(x.section)}</td><td><span class="pill ${x.status==="Aktif"?"active":"inactive"}">${escapeHTML(x.status)}</span></td></tr>`).join("")||'<tr><td colspan="5">Belum ada data pegawai.</td></tr>'}
}
function fillSelect(id,items,selected){const el=document.getElementById(id);if(!el)return;el.innerHTML=items.map(x=>`<option ${x===selected?"selected":""}>${escapeHTML(x)}</option>`).join("")}
function initEmployees(){
 const tbody=document.getElementById("employeeRows");if(!tbody)return;
 const modal=document.getElementById("employeeModal"),form=document.getElementById("employeeForm");
 const positions=()=>read(STORE.positions,defaults.positions),sections=()=>read(STORE.sections,defaults.sections);
 function render(){
  const q=(document.getElementById("employeeSearch").value||"").toLowerCase(),all=employees();
  const rows=all.map((x,i)=>({...x,_i:i})).filter(x=>[x.id,x.name,x.position,x.section,x.phone].join(" ").toLowerCase().includes(q));
  document.getElementById("employeeCount").textContent=`${rows.length} dari ${all.length} pegawai`;
  tbody.innerHTML=rows.map((x,n)=>`<tr><td>${n+1}</td><td>${escapeHTML(x.id)}</td><td class="person-cell">${escapeHTML(x.name)}<span class="sub-cell">${escapeHTML(x.gender||"")}</span></td><td>${escapeHTML(x.position)}</td><td>${escapeHTML(x.section)}</td><td>${escapeHTML(x.phone||"-")}</td><td><span class="pill ${x.status==="Aktif"?"active":"inactive"}">${escapeHTML(x.status)}</span></td><td><button class="action-btn edit" data-edit="${x._i}">Edit</button><button class="action-btn delete" data-delete="${x._i}">Hapus</button></td></tr>`).join("")||'<tr><td colspan="8" class="muted">Data pegawai tidak ditemukan.</td></tr>';
  tbody.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>openEdit(Number(b.dataset.edit)));
  tbody.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>removeEmployee(Number(b.dataset.delete)));
 }
 function open(){form.reset();document.getElementById("editIndex").value="";document.getElementById("modalTitle").textContent="Tambah Pegawai";fillSelect("empPosition",positions());fillSelect("empSection",sections());modal.classList.add("show")}
 function openEdit(i){const x=employees()[i];if(!x)return;open();document.getElementById("modalTitle").textContent="Edit Pegawai";document.getElementById("editIndex").value=i;for(const [id,key] of [["empId","id"],["empName","name"],["empGender","gender"],["empPhone","phone"],["empStatus","status"],["empJoin","join"],["empAddress","address"]])document.getElementById(id).value=x[key]||"";fillSelect("empPosition",positions(),x.position);fillSelect("empSection",sections(),x.section)}
 function close(){modal.classList.remove("show")}
 function removeEmployee(i){const all=employees(),x=all[i];if(x&&confirm(`Hapus data ${x.name}?`)){all.splice(i,1);save(STORE.employees,all);render()}}
 document.getElementById("addEmployeeBtn").onclick=open;document.getElementById("closeModal").onclick=close;document.getElementById("cancelModal").onclick=close;document.getElementById("employeeSearch").oninput=render;
 modal.addEventListener("click",e=>{if(e.target===modal)close()});
 form.addEventListener("submit",e=>{e.preventDefault();const all=employees(),idx=document.getElementById("editIndex").value,id=document.getElementById("empId").value.trim();if(all.some((x,i)=>x.id.toLowerCase()===id.toLowerCase()&&String(i)!==idx)){alert("ID pegawai sudah digunakan.");return}
 const item={id,name:document.getElementById("empName").value.trim(),gender:document.getElementById("empGender").value,phone:document.getElementById("empPhone").value.trim(),position:document.getElementById("empPosition").value,section:document.getElementById("empSection").value,status:document.getElementById("empStatus").value,join:document.getElementById("empJoin").value,address:document.getElementById("empAddress").value.trim()};
 if(idx==="")all.push(item);else all[Number(idx)]=item;save(STORE.employees,all);close();render();});
 render();
}
function initReference(){
 const form=document.getElementById("referenceForm");if(!form)return;
 const isPosition=location.pathname.includes("jabatan"),key=isPosition?STORE.positions:STORE.sections,fallback=isPosition?defaults.positions:defaults.sections;
 const list=document.getElementById("referenceList"),input=document.getElementById("referenceName");
 function render(){const arr=read(key,fallback);list.innerHTML=arr.map((name,i)=>`<div class="reference-item"><div><b>${escapeHTML(name)}</b><span> · ${isPosition?"Jabatan":"Bagian"} ${i+1}</span></div><button class="action-btn delete" data-remove="${i}">Hapus</button></div>`).join("")||'<p class="muted">Belum ada data.</p>';list.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{const a=read(key,fallback);if(confirm(`Hapus ${a[Number(b.dataset.remove)]}?`)){a.splice(Number(b.dataset.remove),1);save(key,a);render()}})}
 form.addEventListener("submit",e=>{e.preventDefault();const name=input.value.trim(),arr=read(key,fallback);if(!name)return;if(arr.some(x=>x.toLowerCase()===name.toLowerCase())){alert("Nama tersebut sudah ada.");return}arr.push(name);save(key,arr);input.value="";render()});render();
}
function initReport(){const rows=document.getElementById("reportRows");if(!rows)return;const e=employees();document.getElementById("reportDate").textContent="Tanggal: "+new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});document.getElementById("reportSummary").textContent=`Jumlah pegawai: ${e.length} orang · Aktif: ${e.filter(x=>x.status==="Aktif").length} orang · Nonaktif: ${e.filter(x=>x.status!=="Aktif").length} orang`;rows.innerHTML=e.map((x,i)=>`<tr><td>${i+1}</td><td>${escapeHTML(x.id)}</td><td>${escapeHTML(x.name)}</td><td>${escapeHTML(x.position)}</td><td>${escapeHTML(x.section)}</td><td>${escapeHTML(x.status)}</td></tr>`).join("")||'<tr><td colspan="6">Belum ada data pegawai.</td></tr>'}
seed();initLogin();
if(!document.body.classList.contains("login-page")){requireLogin();initCommon();initDashboard();initEmployees();initReference();initReport();}
