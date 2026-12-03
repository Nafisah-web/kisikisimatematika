import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {kisi,chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
import {Footer} from './Footer';
export function PrintView(){return <section className="print-only"><h1>SDIT ASY SYAFI'I</h1><p>Jl. Masiala</p><h2>Kisi-Kisi Sumatif Akhir Semester Ganjil</h2><p>Matematika · Kelas 5 Akhwat · Tahun Pelajaran 2026/2027</p><p>25 soal · 15 pilihan ganda · 5 isian singkat · 5 uraian · Skor maksimal 45</p><table><thead><tr><th>No.</th><th>TP & Tujuan Pembelajaran</th><th>Indikator Soal</th><th>Level</th><th>Bentuk</th></tr></thead><tbody>{kisi.map(x=><tr key={x.nomor}><td>{x.nomor}</td><td>{x.code}<br/>{x.tp}</td><td>{x.indikator}</td><td>{x.level}</td><td>{x.bentuk}</td></tr>)}</tbody></table><Footer/></section>}
