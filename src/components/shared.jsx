import React from 'react';
import {Cube,Coins,Hash,ChartPie} from '@phosphor-icons/react';
export const chapterIcons=[Cube,Coins,Hash,ChartPie];
export function Icon({as:As,...props}){return <As size={22} weight="duotone" aria-hidden="true" {...props}/>}
