import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
export default function Header({ enquiryCount }) {
  const [open,setOpen] = useState(false);
  const links = [['Home','/'],['Industries','/industries'],['Machinery','/machinery'],['About','/about'],['Contact','/contact']];
  return <header className="site-header"><div className="container nav-wrap"><Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">IN</span><span><strong>{siteConfig.company.name}</strong><small>INDUSTRIAL SOLUTIONS</small></span></Link><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'nav-links open':'nav-links'}>{links.map(([label,path])=><NavLink key={path} to={path} onClick={()=>setOpen(false)} end={path==='/'}>{label}</NavLink>)}<Link className="nav-enquiry" to="/enquiry" onClick={()=>setOpen(false)}>Enquiry list <span>{enquiryCount}</span><ArrowUpRight size={15}/></Link></nav></div></header>;
}
