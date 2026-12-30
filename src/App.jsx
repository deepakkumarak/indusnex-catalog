import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { Machinery, Industries, IndustryDetail } from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Enquiry from './pages/Enquiry';
import { About, Contact, Legal } from './pages/Info';
import { applyTheme } from './config/themes';
import { siteConfig } from './config/siteConfig';
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[pathname]);return null;}
function Site(){const [selected,setSelected]=useState(()=>JSON.parse(localStorage.getItem('indusnex-enquiry')||'[]'));const [showTop,setShowTop]=useState(false);useEffect(()=>{applyTheme(siteConfig.theme);},[]);useEffect(()=>{localStorage.setItem('indusnex-enquiry',JSON.stringify(selected));},[selected]);useEffect(()=>{const fn=()=>setShowTop(window.scrollY>500);window.addEventListener('scroll',fn);return()=>window.removeEventListener('scroll',fn);},[]);function toggle(id){setSelected(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}return <><ScrollToTop/><div id="top"/><Header enquiryCount={selected.length}/><main><Routes><Route path="/" element={<Home selected={selected} onToggle={toggle}/>}/><Route path="/machinery" element={<Machinery selected={selected} onToggle={toggle}/>}/><Route path="/machinery/:id" element={<ProductDetail selected={selected} onToggle={toggle}/>}/><Route path="/industries" element={<Industries/>}/><Route path="/industries/:id" element={<IndustryDetail selected={selected} onToggle={toggle}/>}/><Route path="/enquiry" element={<Enquiry selected={selected} onToggle={toggle}/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Legal type="privacy"/>}/><Route path="/terms" element={<Legal type="terms"/>}/><Route path="*" element={<div className="container empty-state"><h2>Page not found</h2><a href="/">Return home</a></div>}/></Routes></main><Footer/>{showTop&&<button className="back-to-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><ArrowUp size={19}/></button>}</>}
export default function App(){return <BrowserRouter><Site/></BrowserRouter>}
