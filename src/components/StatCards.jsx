import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {kisi,chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
function Count({value}){const ref=useRef(null);const reduced=useReducedMotion();useEffect(()=>{if(reduced){ref.current.textContent=value;return}const c=animate(0,value,{duration:.4,onUpdate:v=>{if(ref.current)ref.current.textContent=Math.round(v)}});return()=>c.stop()},[value,reduced]);return <span ref={ref}>{value}</span>}
export function StatCards(){return <section className="stats" aria-label="Ringkasan kisi-kisi">{[[25,'Total soal',BookOpen],[15,'Pilihan ganda',ListBullets],[5,'Isian singkat',Hash],[5,'Uraian',GraduationCap],[4,'Bab belajar',SquaresFour]].map(([n,t,I])=><div className="stat" key={t}><span className="stat-icon"><Icon as={I}/></span><div><strong><Count value={n}/></strong><span>{t}</span></div></div>)}</section>}
