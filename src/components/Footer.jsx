import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {kisi,chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
export function Footer(){return <footer><div className="footer-note"><Icon as={GraduationCap} size={30}/><strong>SDIT ASY SYAFI'I</strong><p>Belajar dengan tekun, tumbuh dengan ilmu.</p><small>Matematika · Kelas 5 Akhwat · 2026/2027</small></div><div><p>Mengetahui, Kepala Sekolah</p><strong>Suparno, S.Pd., M.Pd., Gr.</strong></div><div><p>Konawe, Guru</p><strong>Rustia Ningsi, S.Pd., Gr.</strong></div></footer>}
