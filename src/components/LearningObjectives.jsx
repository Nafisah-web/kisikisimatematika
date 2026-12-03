import React from 'react';
import {GoalText} from './GoalText';
import {tujuan} from '../data/tujuan';
import {topik,chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
export function LearningObjectives({chapter='Semua',onOpen,print=false}){return <div className={'learning-objectives '+(print?'objectives-print':'')}>{chapters.filter(c=>chapter==='Semua'||chapter===c).map(c=>{const I=chapterIcons[chapters.indexOf(c)];return <section className="objective-chapter clay" key={c}><h3><Icon as={I} size={25}/>{c}</h3><ul className="objective-list">{tujuan.filter(x=>x.chapter===c).map(goal=><li key={goal.code}><span className="code">TP {goal.code}</span><GoalText goal={goal}/>{!print&&<div className="objective-lessons" aria-label={'Pembahasan untuk tujuan '+goal.code}>{goal.lessonIds.map(id=>{const lesson=topik.find(t=>t.id===id);return <button className="objective-link" key={id} onClick={()=>onOpen(lesson)} aria-label={'Buka pembahasan '+lesson.title+' untuk TP '+goal.code}><Icon as={chapterIcons[chapters.indexOf(c)]} size={18}/><span>{lesson.title}</span></button>})}</div>}</li>)}</ul></section>})}</div>}
