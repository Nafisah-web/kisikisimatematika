import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
export function BottomNav(){const[active,setActive]=useState('beranda');useEffect(()=>{const ob=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:'-10% 0px -65% 0px'});['beranda','kisi','progres','tips'].forEach(id=>{const e=document.getElementById(id);if(e)ob.observe(e)});return()=>ob.disconnect()},[]);return <nav className="bottom-nav" aria-label="Navigasi ponsel">{[['beranda','Beranda',House],['kisi','Materi',BookOpen],['progres','Progres',ChartDonut],['tips','Cara Belajar',Lightbulb]].map(([id,label,I])=><a key={id} href={'#'+id} className={active===id?'active':''} aria-current={active===id?'location':undefined} onClick={()=>setActive(id)}><Icon as={I}/><span>{label}</span></a>)}</nav>}
