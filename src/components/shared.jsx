import React,{useEffect,useRef,useState,useId} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
import {BookOpen,GraduationCap,Printer,Check,Checks,MagnifyingGlass,SlidersHorizontal,X,House,ChartDonut,Lightbulb,ArrowCounterClockwise,SquaresFour,ListBullets,Cube,Coins,Hash,ChartPie,Sparkle} from '@phosphor-icons/react';
import {kisi,chapters} from '../data/kisi';
export const chapterIcons=[Cube,Coins,Hash,ChartPie];
export function Icon({as:As,...props}){return <As size={22} weight="duotone" aria-hidden="true" {...props}/>}
