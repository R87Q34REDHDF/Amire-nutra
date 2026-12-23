'use client';
import {useState,useRef,useEffect} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {ArrowUpRight,ChevronDown,Menu,X,UserRound} from 'lucide-react';
import FloatingChat from '../FloatingChat';
import {navigation} from '@/data/navigation';
import {isAccount} from '@/data/site';
import s from './Frame.module.css';

function Logo(){
  return <Link href="/" className={s.logo} aria-label="Admire Nutra home"><Image src="/admire-nutra-logo.png" width={170} height={66} alt="Admire Nutra" loading="eager"/></Link>;
}

function Header({path}){
  const [opened, setOpened]=useState('');
  const bar=useRef(null), drawer=useRef(null);
  const closeTimer=useRef(null);
  const [hovered, setHovered]=useState('');
  const showMenu=name=>{
    clearTimeout(closeTimer.current);
    setOpened(name);
  };
  const dismiss=()=>{showMenu('');drawer.current?.close()};
  useEffect(()=>{
    const close=()=>{
      clearTimeout(closeTimer.current);
      setOpened('');
    };
    const outside=e=>{if(!bar.current?.contains(e.target))close()};
    const escape=e=>{
      if(e.key==='Escape'){
        if(bar.current?.contains(document.activeElement)){
          bar.current.querySelector('[aria-expanded="true"]')?.focus();
        }
        close();
      }
    };
    const size=()=>{if(innerWidth>=1060)drawer.current?.close();else close()};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    window.addEventListener('resize',size);
    return ()=>{clearTimeout(closeTimer.current);document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside);document.removeEventListener('keydown',escape);window.removeEventListener('resize',size);};
  },[]);
  const item=([label,url])=><Link key={url} href={url} aria-current={path===url?'page':undefined} onClick={dismiss}>{label}</Link>;
  return <header className={s.bar}>
    <div className={'an-wrap '+s.row}>
      <Logo/>
      <nav className={s.nav} aria-label="Main" ref={bar}>
        {navigation.map(([name,list])=>Array.isArray(list)?
          <div className={s.drop} key={name}
            onPointerEnter={event=>{
              if(event.pointerType!=='mouse')return;
              setHovered(name);
              showMenu(name);
            }}
            onPointerLeave={event=>{
              if(event.pointerType!=='mouse')return;
              setHovered('');
              clearTimeout(closeTimer.current);
              const menu=event.currentTarget;
              closeTimer.current=setTimeout(()=>{
                if(menu.querySelector('[data-open]')?.contains(document.activeElement))return;
                setOpened(current=>current===name?'':current);
              },200);
            }}
            onBlur={event=>{
              if(hovered!==name && opened===name && !event.currentTarget.contains(event.relatedTarget))showMenu('');
            }}>
            <button type="button" aria-expanded={opened===name} aria-controls={'submenu-'+name} data-active={list.some(([,url])=>path===url)} onClick={()=>showMenu(opened===name?'':name)} onKeyDown={event=>{
              if(event.key!=='ArrowDown')return;
              event.preventDefault();
              showMenu(name);
              requestAnimationFrame(()=>document.getElementById('submenu-'+name)?.querySelector('a')?.focus());
            }}>{name}<ChevronDown size={15}/></button>
            <div className={name==='Products' ? s.panel+' '+s.productPanel : s.panel} id={'submenu-'+name} data-open={opened===name ? '' : undefined} inert={opened!==name}>{list.map(item)}</div>
          </div>:<Link key={list} href={list} aria-current={path===list?'page':undefined} onClick={dismiss} onPointerEnter={event=>{if(event.pointerType==='mouse')showMenu('')}}>{name}</Link>)}
      </nav>
      <div className={s.actions}>
        <FloatingChat/>
        <Link className={s.portal} href="/portal/dashboard/" title="Client portal" aria-label="Client portal"><UserRound size={20}/></Link>
        <Link href="/contact/" className={'an-btn '+s.quote}>Get a quote <ArrowUpRight size={17}/></Link>
        <button className={s.hamburger} aria-label="Open navigation" aria-haspopup="dialog" onClick={()=>drawer.current?.showModal()}><Menu size={26}/></button>
      </div>
    </div>
    <dialog className={s.drawer} ref={drawer} aria-label="Site navigation" onClick={e=>{if(e.target===drawer.current)dismiss()}}>
      <div><div className={s.row}><Logo/><button aria-label="Close navigation" className={s.hamburger} onClick={dismiss}><X/></button></div>
        <nav aria-label="Mobile">
        {navigation.map(([name,list])=>Array.isArray(list)?
          <details key={name} name="menu"><summary>{name}<ChevronDown size={19}/></summary>{list.map(item)}</details>:item([name,list]))}
        {item(['Client portal','/portal/dashboard/'])}
        </nav>
        <Link className="an-btn w-full mt-6" href="/contact/" onClick={dismiss}>Get a Quote <ArrowUpRight size={18}/></Link>
      </div>
    </dialog>
  </header>;
}
export default function Navbar(){
  const path=usePathname();
  return isAccount(path)?null:<Header path={path} key={path}/>;
}
