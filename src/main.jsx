import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'framer-motion';
import {MagnifyingGlass,SquaresFour,ListBullets,BookOpen,Lightbulb} from '@phosphor-icons/react';
import {topik,chapters} from './data/kisi';
import {materi} from './data/materi';
import {Hero,ProgressRing,ChapterTabs,KisiCard,KisiTable,DetailSheet,MaterialContent,Tips,BottomNav,Footer,PrintView,LearningObjectives,Icon,chapterIcons} from './components';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-600.css';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/latin-800.css';
import './styles/tokens.css';
import styles from './styles/App.module.css';
const KEY='sdit-materi-matematika-2026-v2';
function App(){
  const [done,setDone]=useState(()=>{try{const stored=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(stored)?[...new Set(stored.filter(id=>topik.some(t=>t.id===id)))]:[]}catch{return []}});
  const [storageError,setStorageError]=useState(false);
  const [chapter,setChapter]=useState('Semua');
  const [search,setSearch]=useState('');
  const [view,setView]=useState('cards');
  const [modal,setModal]=useState(null);
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(done));setStorageError(false)}catch{setStorageError(true)}},[done]);
  const clear=()=>{setChapter('Semua');setSearch('')};
  const toggle=id=>setDone(d=>d.includes(id)?d.filter(x=>x!==id):[...d,id]);
  const items=topik.filter(x=>(chapter==='Semua'||x.chapter===chapter)&&[x.title,x.chapter,...x.paragraphs,x.example,x.reflect].join(' ').toLocaleLowerCase('id').includes(search.trim().toLocaleLowerCase('id')));
  const selectedBab=materi.find(bab=>bab.chapter===chapter);
  return <MotionConfig reducedMotion="user"><div className={styles.app}>
    <a className="skip-link" href="#kisi">Langsung ke kisi-kisi dan tujuan pembelajaran</a>
    <div className="screen"><Hero/><main>
      <div className="learning-intro clay"><Icon as={BookOpen} size={32}/><div><h2>Belajar untuk memahami</h2><p>Baca penjelasannya, coba contohnya, lalu ceritakan kembali dengan bahasamu sendiri. Kamu juga bisa belajar dari buku pelajaran dan bertanya kepada guru.</p></div></div>
      <ProgressRing done={done} onReset={()=>setModal('reset')}/>
      {storageError&&<p role="status" className="storage-message">Progres tersimpan selama halaman ini terbuka. Penyimpanan perangkat tidak tersedia.</p>}
      <section id="kisi" className="study-section"><div className="section-heading"><div><span className="eyebrow">ARAH BELAJARMU</span><h2>Kisi-Kisi &amp; Tujuan Pembelajaran</h2><p>Lihat apa yang akan kamu pelajari. TP adalah singkatan dari tujuan pembelajaran. Pilih materi di bawah setiap tujuan untuk membaca penjelasan dan contohnya.</p></div></div>
        <ChapterTabs chapter={chapter} setChapter={setChapter}/>
        <LearningObjectives chapter={chapter} onOpen={setModal}/>
        <div id="materi" className="section-heading material-section-heading"><div><span className="eyebrow">PEMBAHASAN MATERI</span><h2>Pahami materinya, lalu coba sendiri.</h2><p>Baca penjelasan dan contohnya. Lalu coba gunakan dalam kegiatan sehari-hari.</p></div></div>
        <div className="study-layout"><aside className="sidebar clay"><div className="section-label"><Icon as={Lightbulb}/><h3>Teman belajarmu</h3></div><p className="study-advice">Setelah membaca, coba jelaskan dengan kata-katamu sendiri. Gunakan gambar jika perlu, lalu buat contoh cerita yang berbeda.</p><nav className="chapter-links" aria-label="Jelajahi bab">{chapters.map((c,i)=><button key={c} aria-pressed={chapter===c} onClick={()=>setChapter(c)}><Icon as={chapterIcons[i]}/>{c}</button>)}</nav><a className="quiet full" href="#tips">Lihat cara belajar</a></aside>
          <div className="results"><div className="search-row"><label className="search"><Icon as={MagnifyingGlass} weight="bold"/><span className="sr-only">Cari materi belajar</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari materi belajar..." type="search"/></label><div className="view-toggle" aria-label="Tampilan materi"><button aria-label="Tampilan kartu" aria-pressed={view==='cards'} onClick={()=>setView('cards')}><Icon as={SquaresFour} weight="bold"/></button><button aria-label="Tampilan tabel" aria-pressed={view==='table'} onClick={()=>setView('table')}><Icon as={ListBullets} weight="bold"/></button></div></div>
            <div className="result-count" aria-live="polite"><span>{search.trim()?'Hasil pencarian materi':chapter==='Semua'?'Penjelasan, contoh, dan kegiatan belajar':chapter}</span>{(chapter!=='Semua'||search)&&<button className="text-button" onClick={clear}>Tampilkan semua materi</button>}</div>
            {selectedBab&&<div className="chapter-overview clay"><h3>{selectedBab.chapter}</h3><p>{selectedBab.intro}</p><details><summary>Ide kegiatan untuk dicoba</summary><p>{selectedBab.explore}</p></details></div>}
            <div id="daftar-kisi" role="tabpanel" aria-labelledby={'tab-'+['Semua',...chapters].indexOf(chapter)}>{items.length===0?<div className="empty clay"><Icon as={BookOpen} size={48}/><h3>Materinya belum ditemukan</h3><p>Coba kata lain atau tampilkan kembali semua materi.</p><button className="primary" onClick={clear}>Tampilkan semua materi</button></div>:<><div className={view==='table'?'cards-grid mobile-cards':'cards-grid'}>{items.map(item=><KisiCard key={item.id} item={item} done={done.includes(item.id)} toggle={toggle} open={setModal}/>)}</div>{view==='table'&&<div className="desktop-table"><KisiTable items={items} done={done} toggle={toggle} open={setModal}/></div>}</>}</div>
          </div></div></section><Tips/>
    </main><Footer/><BottomNav/></div><PrintView/>
    {modal&&<DetailSheet side={typeof modal==='object'} title={modal==='reset'?'Mulai dari awal?':modal.title} onClose={()=>setModal(null)}>{modal==='reset'?<><p>Semua tanda materi yang sudah dipelajari akan dihapus dari perangkat ini.</p><div className="modal-actions"><button className="quiet" onClick={()=>setModal(null)}>Batal</button><button className="primary" onClick={()=>{setDone([]);setModal(null)}}>Ya, reset progres</button></div></>:<div className="detail-content"><span className="chapter-label">{modal.chapter}</span><MaterialContent item={modal}/><button className="primary full" aria-pressed={done.includes(modal.id)} onClick={()=>toggle(modal.id)}>{done.includes(modal.id)?'Sudah dipelajari · batalkan tanda':'Tandai sudah dipelajari'}</button></div>}</DetailSheet>}
  </div></MotionConfig>
}
createRoot(document.getElementById('root')).render(<App/>);
import './styles/global.css';
