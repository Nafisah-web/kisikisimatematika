import React from 'react';
import {materi} from '../data/materi';
import {topik} from '../data/kisi';
import {MaterialContent} from './MaterialContent';
import {LearningObjectives} from './LearningObjectives';
import {Footer} from './Footer';
export function PrintView(){return <section className="print-only"><h1>SDIT ASY SYAFI'I</h1><p>Jl. Masiala</p><h2>Kisi-Kisi dan Panduan Belajar Matematika</h2><p>Materi Pendamping Kisi-Kisi Sumatif Akhir Semester Ganjil</p><p>Kelas 5 Akhwat · Tahun Pelajaran 2026/2027</p><p>Pahami caranya, jelaskan alasanmu, dan coba gunakan dalam kegiatan sehari-hari. Belajarlah juga dari buku pelajaran dan arahan guru.</p><section className="print-objectives"><h2>Kisi-Kisi &amp; Tujuan Pembelajaran</h2><LearningObjectives print/></section>{materi.map(bab=><section className="print-chapter" key={bab.chapter}><h2>{bab.chapter}</h2><p>{bab.intro}</p>{topik.filter(x=>x.chapter===bab.chapter).map(item=><article className="print-topic" key={item.id}><h3>{item.title}</h3><MaterialContent item={item}/></article>)}<h3>Hal yang perlu diperhatikan</h3><p>{bab.caution}</p><h3>Kegiatan untuk dicoba</h3><p>{bab.explore}</p></section>)}<Footer/></section>}
