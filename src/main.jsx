import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, Trophy, CalendarDays, Medal, Newspaper, Images, Phone, MapPin, ArrowRight, ChevronRight, Dumbbell, Users, Globe2, LayoutDashboard, Building2, UserPlus, Search, LogOut, Plus, Trash2, Pencil, Home, Eye } from 'lucide-react';
import './styles.css';

const copy = {
  en: {
    top: 'OFFICIAL WEBSITE · TRIVANDRUM DISTRICT', nav: ['Home','About','Championships','Achievements','News & Updates','Gallery','Contact'],
    eyebrow: 'BUILDING CHAMPIONS · INSPIRING EXCELLENCE', title: 'Strength. Discipline.\nChampions.', intro: 'The official digital home of the Trivandrum District Weightlifting Association. Bringing athletes, clubs and the weightlifting community together.', explore: 'Explore the association', upcoming: 'Upcoming championships', viewAll: 'View all', aboutTag: 'WHO WE ARE', aboutTitle: 'Growing the sport of weightlifting in Trivandrum', aboutText: 'We work to promote Olympic weightlifting, support athletes and clubs, and create opportunities for the next generation of champions across the district.', learn: 'Learn more about us', quick: 'Association at a glance', athletes: 'Athletes', clubs: 'Affiliated clubs', events: 'Championships', results: 'Results & records', news: 'Latest news & updates', newsText: 'Announcements, circulars and stories from the district weightlifting community.', gallery: 'Moments from the platform', galleryText: 'Competition highlights and memorable moments.', contact: 'Get in touch', contactText: 'For affiliation, competition and association enquiries, contact us.', address: 'Trivandrum, Kerala, India', footer: 'Promoting weightlifting. Supporting athletes. Building champions.', placeholder: 'Competition details will be announced soon.', noNews: 'Updates will appear here soon.'
  },
  ml: {
    top: 'ഔദ്യോഗിക വെബ്സൈറ്റ് · തിരുവനന്തപുരം ജില്ല', nav: ['ഹോം','ഞങ്ങളെക്കുറിച്ച്','മത്സരങ്ങൾ','നേട്ടങ്ങൾ','വാർത്തകൾ','ഗാലറി','ബന്ധപ്പെടുക'],
    eyebrow: 'ചാമ്പ്യന്മാരെ വളർത്താം · മികവിലേക്ക് മുന്നേറാം', title: 'കരുത്ത്. അച്ചടക്കം.\nചാമ്പ്യന്മാർ.', intro: 'തിരുവനന്തപുരം ജില്ലാ വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് അസോസിയേഷന്റെ ഔദ്യോഗിക ഡിജിറ്റൽ വേദി. കായികതാരങ്ങളെയും ക്ലബ്ബുകളെയും വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് സമൂഹത്തെയും ഒരുമിപ്പിക്കുന്നു.', explore: 'അസോസിയേഷനെ അറിയാം', upcoming: 'വരാനിരിക്കുന്ന ചാമ്പ്യൻഷിപ്പുകൾ', viewAll: 'എല്ലാം കാണുക', aboutTag: 'ഞങ്ങൾ ആരാണ്', aboutTitle: 'തിരുവനന്തപുരം ജില്ലയിൽ വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് വളർത്താം', aboutText: 'ഒളിമ്പിക് വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് പ്രോത്സാഹിപ്പിക്കുക, കായികതാരങ്ങളെയും ക്ലബ്ബുകളെയും പിന്തുണയ്ക്കുക, പുതിയ തലമുറയ്ക്ക് അവസരങ്ങൾ സൃഷ്ടിക്കുക എന്നിവയാണ് ഞങ്ങളുടെ ലക്ഷ്യം.', learn: 'കൂടുതൽ അറിയുക', quick: 'അസോസിയേഷൻ ഒരു നോട്ടത്തിൽ', athletes: 'കായികതാരങ്ങൾ', clubs: 'അഫിലിയേറ്റ് ചെയ്ത ക്ലബ്ബുകൾ', events: 'ചാമ്പ്യൻഷിപ്പുകൾ', results: 'ഫലങ്ങളും റെക്കോർഡുകളും', news: 'പുതിയ വാർത്തകളും അറിയിപ്പുകളും', newsText: 'ജില്ലയിലെ വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് മേഖലയിലെ അറിയിപ്പുകൾ, സർക്കുലറുകൾ, വാർത്തകൾ.', gallery: 'വെയ്റ്റ്‌ലിഫ്റ്റിംഗ് വേദിയിലെ നിമിഷങ്ങൾ', galleryText: 'മത്സരങ്ങളിലെ പ്രധാന നിമിഷങ്ങളും ഓർമ്മകളും.', contact: 'ബന്ധപ്പെടുക', contactText: 'അഫിലിയേഷൻ, മത്സരങ്ങൾ, അസോസിയേഷൻ സംബന്ധമായ അന്വേഷണങ്ങൾക്ക് ബന്ധപ്പെടുക.', address: 'തിരുവനന്തപുരം, കേരളം, ഇന്ത്യ', footer: 'വെയ്റ്റ്‌ലിഫ്റ്റിംഗിനെ പ്രോത്സാഹിപ്പിക്കുന്നു. കായികതാരങ്ങളെ പിന്തുണയ്ക്കുന്നു.', placeholder: 'മത്സര വിവരങ്ങൾ ഉടൻ പ്രസിദ്ധീകരിക്കുന്നതാണ്.', noNews: 'പുതിയ അറിയിപ്പുകൾ ഉടൻ ഇവിടെ ലഭ്യമാകും.'
  }
};

function AdminPanel({ onExit }) {
  const makeRegNo = (items) => {
    const nums = items.map(a => Number(String(a.registrationNo || '').match(/(\d+)$/)?.[1] || 0));
    return `TDWLA-${String(Math.max(0, ...nums) + 1).padStart(4, '0')}`;
  };
  const [section, setSection] = useState('overview');
  const [clubs, setClubs] = useState(() => JSON.parse(localStorage.getItem('tdwla_clubs') || '[]'));
  const [athletes, setAthletes] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('tdwla_athletes') || '[]');
    let next = 1;
    return saved.map(a => {
      if (a.registrationNo) return a;
      const upgraded = { ...a, registrationNo: `TDWLA-${String(next++).padStart(4, '0')}`, section: a.section || '', weightCategory: a.weightCategory || '' };
      return upgraded;
    });
  });
  const emptyAthlete = { name: '', dob: '', gender: 'Male', club: '', phone: '', section: '', weightCategory: '' };
  const [clubForm, setClubForm] = useState({ name: '', contact: '', phone: '' });
  const [athleteForm, setAthleteForm] = useState(emptyAthlete);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [profile, setProfile] = useState(null);
  const [importPreview, setImportPreview] = useState([]);
  const [importIssues, setImportIssues] = useState([]);
  const fileInputRef = React.useRef(null);

  const saveClubs = (next) => { setClubs(next); localStorage.setItem('tdwla_clubs', JSON.stringify(next)); };
  const saveAthletes = (next) => { setAthletes(next); localStorage.setItem('tdwla_athletes', JSON.stringify(next)); };
  const addClub = (e) => {
    e.preventDefault();
    if (!clubForm.name.trim()) return;
    if (clubs.some(c => c.name.trim().toLowerCase() === clubForm.name.trim().toLowerCase())) {
      setNotice('A club with this name already exists.'); return;
    }
    saveClubs([...clubs, { ...clubForm, name: clubForm.name.trim(), id: Date.now() }]);
    setClubForm({ name: '', contact: '', phone: '' });
    setNotice('Club added to this browser.');
  };
  const resetAthleteForm = () => { setAthleteForm(emptyAthlete); setEditingId(null); };
  const saveAthlete = (e) => {
    e.preventDefault();
    if (!athleteForm.name.trim() || !athleteForm.club) return;
    if (editingId !== null) {
      saveAthletes(athletes.map(a => a.id === editingId ? { ...a, ...athleteForm, name: athleteForm.name.trim() } : a));
      setNotice('Athlete record updated.');
    } else {
      const registrationNo = makeRegNo(athletes);
      saveAthletes([...athletes, { ...athleteForm, name: athleteForm.name.trim(), registrationNo, id: Date.now() }]);
      setNotice(`Athlete saved with registration number ${registrationNo}.`);
    }
    resetAthleteForm();
  };
  const editAthlete = (athlete) => {
    setAthleteForm({
      name: athlete.name || '', dob: athlete.dob || '', gender: athlete.gender || 'Male',
      club: athlete.club || '', phone: athlete.phone || '', section: athlete.section || '',
      weightCategory: athlete.weightCategory || ''
    });
    setEditingId(athlete.id);
    setProfile(null);
    setSection('athletes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const removeClub = (id) => {
    const club = clubs.find(c => c.id === id);
    if (athletes.some(a => a.club === club?.name)) { setNotice('This club has athlete records. Reassign or remove those athletes first.'); return; }
    if (window.confirm('Delete this club?')) saveClubs(clubs.filter(c => c.id !== id));
  };
  const removeAthlete = (id) => {
    if (window.confirm('Delete this athlete record?')) {
      saveAthletes(athletes.filter(a => a.id !== id));
      if (profile?.id === id) setProfile(null);
      setNotice('Athlete record deleted.');
    }
  };
  const filteredAthletes = athletes.filter(a =>
    [a.name, a.club, a.gender, a.registrationNo, a.section, a.weightCategory]
      .join(' ').toLowerCase().includes(query.toLowerCase())
  );

  const exportExcel = async () => {
    const XLSX = await import('xlsx');
    const rows = athletes.map(a => ({
      'Registration Number': a.registrationNo || '',
      'Athlete Name': a.name || '',
      'Date of Birth': a.dob || '',
      'Gender': a.gender || '',
      'Affiliated Club': a.club || '',
      'Contact Number': a.phone || '',
      'Section': a.section || '',
      'Weight Category': a.weightCategory || ''
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Athletes');
    XLSX.writeFile(wb, 'TDWLA_Athlete_Register.xlsx');
  };
  const downloadTemplate = async () => {
    const XLSX = await import('xlsx');
    const ws = XLSX.utils.aoa_to_sheet([
      ['Athlete Name', 'Date of Birth', 'Gender', 'Affiliated Club', 'Contact Number', 'Section', 'Weight Category'],
      ['Example Athlete', '2010-05-15', 'Male', clubs[0]?.name || 'Club name', '9999999999', 'Youth', '56 kg']
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Athletes');
    XLSX.writeFile(wb, 'TDWLA_Athlete_Upload_Template.xlsx');
  };
  

const readBulkFile = async (file) => {
  if (!file) return;

  try {
    const XLSX = await import('xlsx');
    const data = await file.arrayBuffer();
    const wb = XLSX.read(data, { type: 'array', cellDates: true });
    const sheet = wb.Sheets[wb.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json(sheet, {
      defval: '',
      raw: true
    });

    const formatDOB = (value) => {
      if (!value) return '';

      if (typeof value === 'number') {
        const d = XLSX.SSF.parse_date_code(value);
        if (!d) return '';
        return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
      }

      if (value instanceof Date && !isNaN(value.getTime())) {
        return [
          value.getFullYear(),
          String(value.getMonth() + 1).padStart(2, '0'),
          String(value.getDate()).padStart(2, '0')
        ].join('-');
      }

      const text = String(value).trim();

      if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

      const match = text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

      if (match) {
        return `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`;
      }

      return '';
    };

    const normalized = rows.map((row, index) => {
      const values = {};

      Object.entries(row).forEach(([key, value]) => {
        values[key.toLowerCase().replace(/[^a-z0-9]/g, '')] = value;
      });

      const pick = (...keys) =>
        keys.map(k => values[k]).find(v => v !== undefined && v !== '') ?? '';

      return {
        rowNumber: index + 2,
        name: String(pick('athletename', 'name', 'athlete')).trim(),
        dob: formatDOB(pick('dateofbirth', 'dob')),
        gender: String(pick('gender') || 'Male').trim(),
        club: String(pick('affiliatedclub', 'club', 'clubname')).trim(),
        phone: String(pick('contactnumber', 'phone', 'mobile')).trim(),
        section: String(pick('section', 'athletesection')).trim(),
        weightCategory: String(pick('weightcategory', 'category')).trim()
      };
    });

    const issues = [];

    const valid = normalized.filter(r => {
      if (!r.name || !r.club) {
        issues.push(`Row ${r.rowNumber}: athlete name and affiliated club are required.`);
        return false;
      }

      if (!clubs.some(c =>
        c.name.trim().toLowerCase() === r.club.toLowerCase()
      )) {
        issues.push(`Row ${r.rowNumber}: club "${r.club}" is not in the club register.`);
        return false;
      }

      if (r.section && ![
        'Senior', 'Junior', 'Youth', 'Cadet A', 'Cadet B'
      ].includes(r.section)) {
        issues.push(`Row ${r.rowNumber}: invalid section "${r.section}".`);
        return false;
      }

      return true;
    });

    setImportPreview(valid);
    setImportIssues(issues);

    setNotice(
      `${valid.length} valid row(s) ready to review. ${issues.length} row(s) need correction.`
    );

  } catch (error) {
    console.error('Excel import error:', error);
    setNotice('Could not read this file. Please upload a valid Excel file.');
  }
};
const confirmBulkImport = () => {
    const existingKeys = new Set(athletes.map(a => `${a.name.toLowerCase()}|${a.dob}|${a.club.toLowerCase()}`));
    let next = [...athletes];
    let added = 0;
    importPreview.forEach(row => {
      const key = `${row.name.toLowerCase()}|${row.dob}|${row.club.toLowerCase()}`;
      if (existingKeys.has(key)) return;
      next.push({ ...row, id: Date.now() + added, registrationNo: makeRegNo(next) });
      existingKeys.add(key);
      added++;
    });
    saveAthletes(next);
    setImportPreview([]);
    setImportIssues([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setNotice(`${added} athlete record(s) imported. Existing duplicate records were skipped.`);
  };

  return <div className="admin-shell">
    <aside className="admin-sidebar"><div className="admin-brand"><div className="brand-mark"><Dumbbell size={22}/></div><div><strong>TDWLA</strong><small>ADMINISTRATION</small></div></div><div className="admin-nav-label">WORKSPACE</div>
      {[['overview','Overview',LayoutDashboard],['clubs','Club management',Building2],['athletes','Athlete records',Users]].map(([id,label,Icon])=><button key={id} className={section===id?'admin-nav active':'admin-nav'} onClick={()=>{setSection(id);setNotice('')}}><Icon size={17}/>{label}</button>)}
      <button className="admin-exit" onClick={onExit}><LogOut size={17}/> Return to website</button>
    </aside>
    <main className="admin-main"><div className="admin-top"><div><span className="admin-kicker">TRIVANDRUM DISTRICT WEIGHTLIFTING ASSOCIATION</span><h1>{section==='overview'?'Dashboard':section==='clubs'?'Club management':'Athlete records'}</h1></div><button className="admin-public" onClick={onExit}><Home size={16}/> Public website</button></div>
      {notice && <div className="admin-notice">{notice}</div>}
      {section==='overview' && <><div className="admin-welcome"><div><span>ADMINISTRATOR WORKSPACE</span><h2>Welcome to TDWLA management</h2><p>Maintain affiliated clubs and athlete records from one central administration workspace.</p></div><Dumbbell size={52}/></div><div className="admin-metrics"><div><Building2/><span>Affiliated clubs</span><strong>{clubs.length}</strong></div><div><Users/><span>Athlete records</span><strong>{athletes.length}</strong></div><div><UserPlus/><span>Registration method</span><strong className="metric-word">Admin entry</strong></div></div><div className="admin-info"><h3>Registration workflow</h3><p>Clubs provide athlete details to the association. An authorized TDWLA administrator enters each athlete into the central records. Clubs do not receive login accounts.</p><button className="admin-primary" onClick={()=>setSection('athletes')}><Plus size={16}/> Add athlete record</button></div><p className="admin-disclaimer">Development preview: records are stored in this browser only. Secure administrator login and shared database will be connected in a later development stage.</p></>}
      {section==='clubs' && <div className="admin-content-grid"><section className="admin-card"><h3><Plus size={18}/> Add affiliated club</h3><form onSubmit={addClub} className="admin-form"><label>Club name *<input required value={clubForm.name} onChange={e=>setClubForm({...clubForm,name:e.target.value})} placeholder="Enter club name"/></label><label>Contact person<input value={clubForm.contact} onChange={e=>setClubForm({...clubForm,contact:e.target.value})} placeholder="Name of contact person"/></label><label>Phone number<input value={clubForm.phone} onChange={e=>setClubForm({...clubForm,phone:e.target.value})} placeholder="Contact number"/></label><button className="admin-primary" type="submit"><Plus size={16}/> Save club</button></form></section><section className="admin-card"><h3>Affiliated clubs <span className="count-pill">{clubs.length}</span></h3>{clubs.length===0?<p className="admin-empty">No clubs added yet. Use the form to add the first affiliated club.</p>:<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Club</th><th>Contact</th><th>Phone</th><th></th></tr></thead><tbody>{clubs.map(c=><tr key={c.id}><td>{c.name}</td><td>{c.contact||'—'}</td><td>{c.phone||'—'}</td><td><button className="icon-action danger" title="Delete club" onClick={()=>removeClub(c.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div>}</section></div>}
      {section==='athletes' && <>
        <section className="admin-card athlete-entry">
          <h3><UserPlus size={18}/> {editingId !== null ? 'Edit athlete details' : 'Enter athlete details'}</h3>
          <p className="admin-hint">Enter information received from the athlete's affiliated club.</p>
          <form onSubmit={saveAthlete} className="admin-form athlete-form">
            <label>Athlete name *<input required value={athleteForm.name} onChange={e=>setAthleteForm({...athleteForm,name:e.target.value})} placeholder="Full name"/></label>
            <label>Date of birth<input type="date" value={athleteForm.dob} onChange={e=>setAthleteForm({...athleteForm,dob:e.target.value})}/></label>
            <label>Gender<select value={athleteForm.gender} onChange={e=>setAthleteForm({...athleteForm,gender:e.target.value})}><option>Male</option><option>Female</option><option>Other</option></select></label>
            <label>Affiliated club *<select required value={athleteForm.club} onChange={e=>setAthleteForm({...athleteForm,club:e.target.value})}><option value="">Select club</option>{clubs.map(c=><option key={c.id} value={c.name}>{c.name}</option>)}</select></label>
            <label>Contact number<input value={athleteForm.phone} onChange={e=>setAthleteForm({...athleteForm,phone:e.target.value})} placeholder="Optional"/></label>
            <label>Athlete section<select value={athleteForm.section} onChange={e=>setAthleteForm({...athleteForm,section:e.target.value})}><option value="">Select section</option><option>Senior</option><option>Junior</option><option>Youth</option><option>Cadet A</option><option>Cadet B</option></select></label>
            <label>Weight category<input value={athleteForm.weightCategory} onChange={e=>setAthleteForm({...athleteForm,weightCategory:e.target.value})} placeholder="e.g. 56 kg"/></label>
            <div className="athlete-form-actions"><button className="admin-primary" type="submit" disabled={clubs.length===0}><Plus size={16}/> {editingId !== null ? 'Update athlete' : 'Save athlete'}</button>{editingId !== null && <button className="admin-secondary" type="button" onClick={resetAthleteForm}>Cancel edit</button>}</div>
          </form>
          {clubs.length===0&&<p className="admin-warning">Add an affiliated club before entering athlete records.</p>}
        </section>
        <section className="admin-card">
          <div className="admin-table-head"><h3>Registered athletes <span className="count-pill">{athletes.length}</span></h3><div className="admin-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, club or registration number"/></div></div>
          <div className="bulk-tools">
            <button className="admin-secondary" type="button" onClick={downloadTemplate}>Download Excel template</button>
            <button className="admin-secondary" type="button" onClick={()=>fileInputRef.current?.click()}>Bulk upload Excel</button>
            <button className="admin-secondary" type="button" onClick={exportExcel}>Export athletes to Excel</button>
            <input ref={fileInputRef} type="file" accept=".xlsx,.xls" hidden onChange={e=>readBulkFile(e.target.files?.[0])}/>
          </div>
          {importPreview.length>0 && <div className="import-preview"><h4>Import preview: {importPreview.length} valid row(s)</h4><p>Review the file before confirming. Duplicate athlete records will be skipped.</p><button className="admin-primary" onClick={confirmBulkImport}>Confirm import</button><button className="admin-secondary" onClick={()=>{setImportPreview([]);setImportIssues([])}}>Cancel</button></div>}
          {importIssues.length>0 && <div className="admin-warning">{importIssues.map((issue,i)=><div key={i}>{issue}</div>)}</div>}
          {filteredAthletes.length===0?<p className="admin-empty">No athlete records found.</p>:<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Registration no.</th><th>Athlete</th><th>DOB</th><th>Gender</th><th>Section</th><th>Weight</th><th>Club</th><th>Actions</th></tr></thead><tbody>{filteredAthletes.map(a=><tr key={a.id}><td>{a.registrationNo || '—'}</td><td>{a.name}</td><td>{a.dob||'—'}</td><td>{a.gender}</td><td>{a.section||'—'}</td><td>{a.weightCategory||'—'}</td><td>{a.club}</td><td className="athlete-actions"><button className="icon-action" title="View profile" onClick={()=>setProfile(a)}><Eye size={15}/></button><button className="icon-action" title="Edit athlete" onClick={()=>editAthlete(a)}><Pencil size={15}/></button><button className="icon-action danger" title="Delete athlete" onClick={()=>removeAthlete(a.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div>}
        </section>
      </>}
      {profile && <div className="profile-backdrop" onClick={()=>setProfile(null)}><section className="profile-dialog admin-card" onClick={e=>e.stopPropagation()}><div className="admin-table-head"><h3>Athlete profile</h3><button className="icon-action" onClick={()=>setProfile(null)}><X size={18}/></button></div><dl className="athlete-profile-grid">{[['Registration number',profile.registrationNo],['Athlete name',profile.name],['Date of birth',profile.dob],['Gender',profile.gender],['Affiliated club',profile.club],['Contact number',profile.phone],['Section',profile.section],['Weight category',profile.weightCategory]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>)}</dl><div className="profile-actions"><button className="admin-primary" onClick={()=>editAthlete(profile)}><Pencil size={15}/> Edit profile</button></div></section></div>}
    </main>
  </div>;
}

function App(){
  const [lang,setLang] = useState('en'); const [open,setOpen] = useState(false); const [admin,setAdmin] = useState(false); const t=copy[lang];
  if (admin) return <AdminPanel onExit={()=>setAdmin(false)} />;
  const ids=['home','about','championships','achievements','news','gallery','contact'];
  const go=(id)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setOpen(false)};
  return <div className="site" id="home">
    <div className="topline"><div className="wrap topinner"><span>{t.top}</span><span className="top-right"><span className="status-dot"/> OFFICIAL ASSOCIATION PORTAL</span></div></div>
    <header className="header"><div className="wrap navrow">
      <a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}><div className="brand-mark"><Dumbbell size={27}/></div><div><strong>TDWLA</strong><small>TRIVANDRUM DISTRICT<br/>WEIGHTLIFTING ASSOCIATION</small></div></a>
      <nav className={open?'nav open':'nav'}>{t.nav.map((n,i)=><a key={n} href={'#'+ids[i]} onClick={e=>{e.preventDefault();go(ids[i])}}>{n}</a>)}</nav>
      <div className="nav-actions"><button className="admin-entry" onClick={()=>setAdmin(true)}><LayoutDashboard size={15}/> Admin</button><button className="lang" onClick={()=>setLang(lang==='en'?'ml':'en')} aria-label="Change language"><Globe2 size={16}/>{lang==='en'?'മലയാളം':'English'}</button><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
    </div></header>
    <main>
      <section className="hero"><div className="hero-shade"/><div className="wrap hero-content"><div className="hero-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t.title.split('\n').map((s,i)=><React.Fragment key={s}>{i>0&&<br/>}{s}</React.Fragment>)}</h1><p>{t.intro}</p><button className="gold-button" onClick={()=>go('about')}>{t.explore}<ArrowRight size={17}/></button><div className="hero-meta"><span><Trophy size={17}/> Olympic Weightlifting</span><i/> <span>Kerala, India</span></div></div><div className="hero-seal"><div className="seal-ring"><Dumbbell size={39}/><span>TDWLA</span><small>ESTABLISHING EXCELLENCE</small></div></div></div><div className="hero-bottom"><div className="wrap bottom-inner"><span>TRIVANDRUM DISTRICT WEIGHTLIFTING ASSOCIATION</span><span>01 / OFFICIAL PORTAL</span></div></div></section>
      <section className="section upcoming" id="championships"><div className="wrap"><div className="section-head"><div><div className="kicker">COMPETE · ACHIEVE · INSPIRE</div><h2>{t.upcoming}</h2></div><button className="text-button" onClick={()=>go('contact')}>{t.viewAll}<ArrowRight size={16}/></button></div><div className="event-card"><div className="event-icon"><CalendarDays size={30}/></div><div className="event-copy"><span className="event-label">CHAMPIONSHIP ANNOUNCEMENT</span><h3>{lang==='en'?'Competition calendar & entry notices':'മത്സര കലണ്ടറും എൻട്രി അറിയിപ്പുകളും'}</h3><p>{t.placeholder}</p></div><div className="event-arrow"><ChevronRight/></div></div></div></section>
      <section className="section about" id="about"><div className="wrap about-grid"><div className="about-visual"><div className="about-photo"/><div className="photo-caption"><span>TDWLA</span><small>THE PURSUIT OF EXCELLENCE</small></div><div className="gold-square"/></div><div className="about-copy"><div className="kicker">{t.aboutTag}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><button className="outline-button" onClick={()=>go('contact')}>{t.learn}<ArrowRight size={16}/></button></div></div></section>
      <section className="stats" id="achievements"><div className="wrap"><div className="stats-title"><div className="kicker">OUR COMMUNITY</div><h2>{t.quick}</h2></div><div className="stat-grid"><div className="stat"><Users/><strong>—</strong><span>{t.athletes}</span></div><div className="stat"><Dumbbell/><strong>—</strong><span>{t.clubs}</span></div><div className="stat"><Trophy/><strong>—</strong><span>{t.events}</span></div><div className="stat"><Medal/><strong>—</strong><span>{t.results}</span></div></div><p className="stat-note">* Official statistics will be published after administrator setup.</p></div></section>
      <section className="section news" id="news"><div className="wrap"><div className="section-head"><div><div className="kicker">STAY INFORMED</div><h2>{t.news}</h2><p>{t.newsText}</p></div><Newspaper className="head-icon"/></div><div className="news-empty"><div className="empty-icon"><Newspaper/></div><strong>{t.noNews}</strong><span>NEWS & CIRCULARS</span></div></div></section>
      <section className="gallery" id="gallery"><div className="wrap gallery-inner"><div><div className="kicker">BEHIND EVERY LIFT IS A STORY</div><h2>{t.gallery}</h2><p>{t.galleryText}</p></div><div className="gallery-tiles"><div className="tile tile-one"/><div className="tile tile-two"/><div className="tile tile-three"/></div></div></section>
      <section className="section contact" id="contact"><div className="wrap contact-row"><div><div className="kicker">LET'S CONNECT</div><h2>{t.contact}</h2><p>{t.contactText}</p></div><div className="contact-detail"><MapPin/><span>{t.address}</span></div><div className="contact-detail"><Phone/><span>Official contact details to be added</span></div></div></section>
    </main>
    <footer><div className="wrap footer-row"><div className="footer-brand"><div className="brand-mark"><Dumbbell size={22}/></div><div><strong>TDWLA</strong><small>TRIVANDRUM DISTRICT WEIGHTLIFTING ASSOCIATION</small></div></div><p>{t.footer}</p><span>© {new Date().getFullYear()} TDWLA</span></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);

