import React from 'react';
import './buyerJourney.css';

const stages = [
  ['Asks an AI', 'AI SEO', 'ai-seo-agency'],
  ['Searches Google', 'SEO', 'seo-agency'],
  ['Sees your ad', 'Paid media', 'paid-media'],
  ['Compares you', 'Content and brand', 'content-and-brand'],
  ['Visits your site', 'Website design', 'website-design'],
  ['Gets in touch', 'Conversion', 'conversion-rate-optimisation'],
  ['Gets a fast reply', 'Sales automation', 'sales-automation'],
  ['Buys', 'From your team', null],
];
const suppliers = [
  ['AI SEO consultant','Reports on AI mentions',0,1],
  ['SEO agency','Reports on rankings',1,1],
  ['Ad agency','Reports on clicks',2,1],
  ['Content studio','Reports on articles',3,1],
  ['Web designer','Reports on launch day',4,1],
  ['CRM consultant','Reports on set-up',5,2],
];
const clamp = (n) => Math.max(0, Math.min(1, n));
const phase = (p, a, b) => clamp((p-a)/(b-a));
const ease = (t) => t*t*(3-2*t);
function mix(a,b,t) { return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`; }

// Scroll position is the only animation clock: all phases can run in reverse.
export default class BuyerJourney extends React.Component {
  section = {current:null};
  pin = {current:null};
  frame = 0;
  motion = null;
  componentDidMount() {
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('scroll', this.schedule, {passive:true});
    window.addEventListener('resize', this.schedule);
    this.motion.addEventListener('change',this.schedule);
    this.update();
  }
  componentWillUnmount() {
    window.removeEventListener('scroll',this.schedule);
    window.removeEventListener('resize',this.schedule);
    this.motion.removeEventListener('change',this.schedule);
    cancelAnimationFrame(this.frame);
    document.documentElement.style.removeProperty('--journey-header');
  }
  schedule = () => { if (!this.frame) this.frame = requestAnimationFrame(this.update); };
  update = () => {
    this.frame = 0;
    const section = this.section.current, pin = this.pin.current;
    if (!section || !pin) return;
    const nav = parseFloat(getComputedStyle(pin).top) || 0;
    const range = Math.max(1,section.offsetHeight-pin.offsetHeight);
    const p = this.motion.matches ? 1 : clamp((nav-section.getBoundingClientRect().top)/range);
    const sage = [238,242,227], oliveMist = [199,241,104];
    const background = p<.22 ? mix([255,255,255],sage,ease(phase(p,0,.15))) : mix(sage,oliveMist,ease(phase(p,.22,.43)));
    section.style.setProperty('--journey-bg',background);
    document.documentElement.style.setProperty('--journey-header',background);
    section.style.setProperty('--journey-progress',p.toFixed(4));
    suppliers.forEach((_,i)=>{
      const row=section.querySelector(`[data-supplier="${i}"]`);
      const plot = row.parentElement;
      const finalBar = plot.querySelector(".journey-final-bar");
      row.style.setProperty("--merge-distance", `${Math.max(0,finalBar.offsetTop + (finalBar.offsetHeight-row.offsetHeight)/2-row.offsetTop)}px`);
      const reveal = this.motion.matches ? 1 : phase(p,.015+i*.047,.095+i*.047);
      const merge = ease(phase(p,.47+i*.023,.64+i*.027));
      const fade = 1-ease(phase(p,.45,.53));
      row.style.setProperty('--draw',reveal.toFixed(4));
      row.style.setProperty('--label', (ease(phase(reveal,.55,1))*fade).toFixed(4));
      row.style.setProperty('--merge',merge.toFixed(4));
      row.style.setProperty('--dots-opacity',(1-phase(p,.91,.97)).toFixed(4));
    });
    section.style.setProperty('--fill',ease(phase(p,.70,.91)).toFixed(4));
    section.style.setProperty('--team',ease(phase(p,.87,.93)).toFixed(4));
    section.style.setProperty('--final',ease(phase(p,.82,.96)).toFixed(4));
  };
  render() {
    return <section id="story" className="sec story buyer-journey" ref={node => { this.section.current = node; }} aria-labelledby="journey-title">
      <div className="journey-pin" ref={node => { this.pin.current = node; }}>
        <div className="journey-heading">
          <h1 id="journey-title">One team from<br className="journey-break"/> your buyer’s first<br className="journey-break"/> search to the sale<span className="journey-period" aria-hidden="true" /></h1>
          <p>Your buyer takes one path. Most businesses pay six suppliers to walk it.</p>
        </div>
        <div className="journey-chart">
          <div className="journey-guides" aria-hidden="true"><i/><i/><i/></div>
          <div className="journey-groups" aria-hidden="true"><span>Get found and chosen</span><span>Be easy to buy from</span><span>Sell with AI</span></div>
          <div className="journey-stages">{stages.map(([title,subtitle,slug],i)=>{
            const content=[<i key="dot" aria-hidden="true"/>,<b key="title">{title}</b>,<small key="sub">{subtitle}</small>];
            return slug ? <a key={title} href={`https://1dot.xyz/${slug}/`}>{content}</a> : <div className="journey-buys" key={title}>{content}</div>;
          })}</div>
          <div className="journey-plot">
            {suppliers.map(([title,subtitle,start,span],i)=><div className="journey-supplier" key={title} data-supplier={i} style={{'--row':i,'--start':start,'--span':span}}>
              <div className="journey-dots" aria-hidden="true"/>
              <div className="journey-label"><b>{title}</b><small>{subtitle}</small></div>
            </div>)}
            <p className="journey-conclusion">Most agencies take one stretch<br className="journey-break"/> of this path. We take all of it.<br/><em>Traffic without outcome is useless.</em></p>
            <div className="journey-final-bar"><div className="journey-orange"><span>Xporategrowth<span className="journey-brand-dot">.</span></span></div><div className="journey-team">Your team closes</div></div>
          </div>
        </div>
      </div>
    </section>;
  }
}
