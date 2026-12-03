import React from 'react';
import {motion} from 'framer-motion';
import {Check,Checks} from '@phosphor-icons/react';
import {chapters} from '../data/kisi';
import {Icon,chapterIcons} from './shared';
export function KisiCard({item,done,toggle,open}){const I=chapterIcons[chapters.indexOf(item.chapter)];return <motion.article layout="position" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.2}} className={'kisi-card clay '+(done?'done':'')} id={item.id}><span className="chapter-label"><Icon as={I} size={20}/>{item.chapter}</span><button className="card-detail" onClick={()=>open(item)} aria-label={'Pelajari '+item.title}><h3>{item.title}</h3><p>{item.paragraphs[0]}</p><span className="detail-link">Buka pembahasan materi</span></button><button className={'complete '+(done?'checked':'')} aria-pressed={done} onClick={()=>toggle(item.id)}><Icon as={done?Checks:Check} weight="bold"/>{done?'Sudah dipelajari':'Tandai sudah dipelajari'}</button></motion.article>}
