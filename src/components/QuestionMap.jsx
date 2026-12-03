import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {kisi,chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
export function QuestionMap({done,jump}){return <section className="question-map clay"><div><span className="eyebrow">SATU PER SATU, KAMU BISA</span><h2>Peta nomor soal</h2><p>Pilih nomor untuk menemukan indikatornya.</p></div><div className="number-grid">{kisi.map(x=><button key={x.nomor} aria-label={'Lihat soal '+x.nomor+(done.includes(x.nomor)?', sudah dipelajari':'' )} className={done.includes(x.nomor)?'is-done':''} onClick={()=>jump(x.nomor)}>{x.nomor}{done.includes(x.nomor)&&<Check size={12} weight="bold" aria-hidden="true"/>}</button>)}</div><small><span className="legend-box"/> Sudah dipelajari</small></section>}
