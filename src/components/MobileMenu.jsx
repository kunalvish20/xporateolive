import React from "react";

export default function MobileMenu() {
  return (
<div className={"menu mn"} hidden={true} id={"menu"}>
<nav aria-label={"Main"}>
<div className={"mn-s"} data-state={"closed"}>
<div className={"mn-hd"}>
<button aria-controls={"mn-c-work"} aria-expanded={"false"} className={"mn-t"} id={"mn-t-work"} type={"button"}>{"Work"}<svg aria-hidden={"true"} className={"lu mn-cv"} viewBox={"0 0 24 24"}>
<path d={"m6 9 6 6 6-6"} />
</svg>
</button>
</div>
<div aria-labelledby={"mn-t-work"} className={"mn-c"} hidden={true} id={"mn-c-work"} role={"region"}>
<div className={"mn-in"}>
<ul className={"mn-cs"}>
<li>
<a href={"https://1dot.xyz/work/friction-technology/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Friction Technology"} decoding={"async"} height={"129"} loading={"lazy"} src={"https://1dot.xyz/logos/friction-technology.svg"} width={"400"} />
</span>
<span>
<b>{"Friction Technology"}</b>
<span>{"New enquiries through its website within four weeks."}</span>
</span>
</a>
</li>
<li>
<a href={"https://1dot.xyz/work/imperial-construction-services/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Imperial Construction Services"} decoding={"async"} height={"145"} loading={"lazy"} src={"https://1dot.xyz/logos/imperial-construction-services.svg"} width={"151"} />
</span>
<span>
<b>{"Imperial Construction Services"}</b>
<span>{"A £125,000 contract from its new website."}</span>
</span>
</a>
</li>
<li>
<a href={"https://1dot.xyz/work/hyundai-of-long-island-city/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Hyundai Of Long Island City"} decoding={"async"} height={"344"} loading={"lazy"} sizes={"(max-width:820px) calc(4.651vw + 192.4px), (max-width:1100px) calc(41.541vw - 0.4px), calc(18.319vw + 35.2px)"} src={"https://1dot.xyz/logos/hyundai-of-long-island-city.376.133cc6.webp"} srcSet={"https://1dot.xyz/logos/hyundai-of-long-island-city.145.1895cc.webp 145w, https://1dot.xyz/logos/hyundai-of-long-island-city.188.58bf00.webp 188w, https://1dot.xyz/logos/hyundai-of-long-island-city.274.7a182a.webp 274w, https://1dot.xyz/logos/hyundai-of-long-island-city.376.133cc6.webp 376w, https://1dot.xyz/logos/hyundai-of-long-island-city.462.06f9d9.webp 462w, https://1dot.xyz/logos/hyundai-of-long-island-city.505.e93efc.webp 505w, https://1dot.xyz/logos/hyundai-of-long-island-city.693.5527d0.webp 693w, https://1dot.xyz/logos/hyundai-of-long-island-city.924.23f0d4.webp 924w, https://1dot.xyz/logos/hyundai-of-long-island-city.1155.e81511.webp 1155w, https://1dot.xyz/logos/hyundai-of-long-island-city.1343.ede29c.webp 1343w, https://1dot.xyz/logos/hyundai-of-long-island-city.1574.3025e0.webp 1574w"} style={{"aspectRatio": "1848/344"}} width={"1848"} />
</span>
<span>
<b>{"Hyundai of Long Island City"}</b>
<span>{"First in Hyundai’s Eastern Region for sales growth."}</span>
</span>
</a>
</li>
<li>
<a href={"https://1dot.xyz/work/microsoft/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Microsoft"} decoding={"async"} height={"46"} loading={"lazy"} sizes={"(max-width:820px) 141px, (max-width:1100px) calc(6.738vw + 104.8px), 160px"} src={"https://1dot.xyz/logos/microsoft.169.e1fa55.webp"} srcSet={"https://1dot.xyz/logos/microsoft.122.d705f0.webp 122w, https://1dot.xyz/logos/microsoft.169.e1fa55.webp 169w, https://1dot.xyz/logos/microsoft.216.fab848.webp 216w"} style={{"aspectRatio": "216/46"}} width={"216"} />
</span>
<span>
<b>{"Microsoft"}</b>
<span>{"B2B leads 28% cheaper than its own benchmark."}</span>
</span>
</a>
</li>
<li>
<a href={"https://1dot.xyz/work/gem-pawnbrokers/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Gem Pawnbrokers"} decoding={"async"} height={"114"} loading={"lazy"} sizes={"(max-width:820px) 85px, (max-width:1100px) calc(18.208vw + 0.2px), calc(8.584vw + 7.8px)"} src={"https://1dot.xyz/logos/gem-pawnbrokers.200.d9331f.webp"} srcSet={"https://1dot.xyz/logos/gem-pawnbrokers.121.5ec909.webp 121w, https://1dot.xyz/logos/gem-pawnbrokers.200.d9331f.webp 200w"} style={{"aspectRatio": "200/114"}} width={"200"} />
</span>
<span>
<b>{"GEM Pawnbrokers"}</b>
<span>{"Enquiries and sales from its website up 94% year on year."}</span>
</span>
</a>
</li>
<li>
<a href={"https://1dot.xyz/work/offshorly/"}>
<span className={"mm-lg"}>
<img alt={""} data-logo={"Offshorly"} decoding={"async"} height={"330"} loading={"lazy"} src={"https://1dot.xyz/logos/offshorly.svg"} width={"1460"} />
</span>
<span>
<b>{"Offshorly"}</b>
<span>{"Four enquiries in four days, one via ChatGPT."}</span>
</span>
</a>
</li>
</ul>
<a className={"mm-hub"} href={"#results"}>{"See all the work"}<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M5 12h14"} />
<path d={"m12 5 7 7-7 7"} />
</svg>
</a>
</div>
</div>
</div>
<div className={"mn-s"} data-state={"closed"}>
<div className={"mn-hd"}>
<button aria-controls={"mn-c-do"} aria-expanded={"false"} className={"mn-t"} id={"mn-t-do"} type={"button"}>{"What we do"}<svg aria-hidden={"true"} className={"lu mn-cv"} viewBox={"0 0 24 24"}>
<path d={"m6 9 6 6 6-6"} />
</svg>
</button>
</div>
<div aria-labelledby={"mn-t-do"} className={"mn-c"} hidden={true} id={"mn-c-do"} role={"region"}>
<div className={"mn-in"}>
<div className={"mn-h"}>{"Get found and chosen"}</div>
<ul>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/ai-seo-agency/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"} />
<path d={"M20 2v4"} />
<path d={"M22 4h-4"} />
<circle cx={"4"} cy={"20"} r={"2"} />
</svg>
</span>
<span>
<b>{"AI SEO"}</b>
<span>{"Your buyers ask ChatGPT, Google’s AI Mode or Claude who to use."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/generative-engine-optimisation/"}>{"GEO"}</a>
<a href={"https://1dot.xyz/answer-engine-optimisation/"}>{"AEO"}</a>
<a href={"https://1dot.xyz/ai-search-visibility/"}>{"AI search visibility"}</a>
<a href={"https://1dot.xyz/entity-seo/"}>{"Entity SEO"}</a>
</p>
</li>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/seo-agency/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"m21 21-4.34-4.34"} />
<circle cx={"11"} cy={"11"} r={"8"} />
</svg>
</span>
<span>
<b>{"SEO"}</b>
<span>{"They search Google or Bing for what you sell."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/technical-seo/"}>{"Technical SEO"}</a>
<a href={"https://1dot.xyz/ecommerce-seo/"}>{"Ecommerce SEO"}</a>
</p>
</li>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/content-and-brand/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18"} />
<path d={"M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z"} />
<path d={"m3 3 6.586 6.586"} />
<circle cx={"11"} cy={"11"} r={"2"} />
</svg>
</span>
<span>
<b>{"Content and brand"}</b>
<span>{"They compare you with others and need a reason to pick you."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/digital-pr/"}>{"Digital PR"}</a>
<a href={"https://1dot.xyz/linkedin-ghostwriting/"}>{"LinkedIn ghostwriting"}</a>
<a href={"https://1dot.xyz/brand-identity/"}>{"Brand identity"}</a>
</p>
</li>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/paid-media/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"} />
<path d={"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"} />
<path d={"M8 6v8"} />
</svg>
</span>
<span>
<b>{"Paid media"}</b>
<span>{"You want enquiries sooner, from ads on Google, LinkedIn, Meta or inside AI answers."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/google-ads/"}>{"Google Ads"}</a>
<a href={"https://1dot.xyz/linkedin-ads/"}>{"LinkedIn ads"}</a>
<a href={"https://1dot.xyz/chatgpt-ads/"}>{"ChatGPT ads"}</a>
</p>
</li>
</ul>
<div className={"mn-h"}>{"Be easy to buy from"}</div>
<ul>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/website-design/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<rect height={"7"} rx={"1"} width={"18"} x={"3"} y={"3"} />
<rect height={"7"} rx={"1"} width={"9"} x={"3"} y={"14"} />
<rect height={"7"} rx={"1"} width={"5"} x={"16"} y={"14"} />
</svg>
</span>
<span>
<b>{"Websites"}</b>
<span>{"Your website undersells you, to people and to the AI tools they use."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/website-redesign/"}>{"Website redesign"}</a>
</p>
</li>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/conversion-rate-optimisation/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M14 4.1 12 6"} />
<path d={"m5.1 8-2.9-.8"} />
<path d={"m6 12-1.9 2"} />
<path d={"M7.2 2.2 8 5.1"} />
<path d={"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"} />
</svg>
</span>
<span>
<b>{"Conversion"}</b>
<span>{"Visitors come and go without getting in touch."}</span>
</span>
</a>
</li>
</ul>
<div className={"mn-h"}>{"Sell with AI"}</div>
<ul>
<li>
<a className={"mn-p"} href={"https://1dot.xyz/sales-automation/"}>
<span className={"mm-ic"}>
<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<rect height={"8"} rx={"2"} width={"8"} x={"3"} y={"3"} />
<path d={"M7 11v4a2 2 0 0 0 2 2h4"} />
<rect height={"8"} rx={"2"} width={"8"} x={"13"} y={"13"} />
</svg>
</span>
<span>
<b>{"Sales automation"}</b>
<span>{"New buyers are hard to find, enquiries wait and quotes take days."}</span>
</span>
</a>
<p className={"mn-sv"}>
<a href={"https://1dot.xyz/ai-automation/"}>{"AI automation"}</a>
</p>
</li>
</ul>
<a className={"mm-hub"} href={"#do"}>{"Everything we do"}<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M5 12h14"} />
<path d={"m12 5 7 7-7 7"} />
</svg>
</a>
</div>
</div>
</div>
<a className={"mn-l"} href={"https://1dot.xyz/lab/"}>{"Lab"}</a>
<div className={"mn-s"} data-state={"closed"}>
<div className={"mn-hd"}>
<button aria-controls={"mn-c-journal"} aria-expanded={"false"} className={"mn-t"} id={"mn-t-journal"} type={"button"}>{"Journal"}<svg aria-hidden={"true"} className={"lu mn-cv"} viewBox={"0 0 24 24"}>
<path d={"m6 9 6 6 6-6"} />
</svg>
</button>
</div>
<div aria-labelledby={"mn-t-journal"} className={"mn-c"} hidden={true} id={"mn-c-journal"} role={"region"}>
<div className={"mn-in"}>
<ul className={"mn-ar"}>
<li>
<a href={"https://1dot.xyz/journal/what-is-ai-seo/"}>{"What is AI SEO? A plain answer, and what it is not"}</a>
</li>
<li>
<a href={"https://1dot.xyz/journal/how-chatgpt-chooses-businesses-to-recommend/"}>{"How ChatGPT decides which businesses to recommend"}</a>
</li>
<li>
<a href={"https://1dot.xyz/journal/how-b2b-buyers-use-ai-to-find-suppliers/"}>{"How B2B buyers use AI to find suppliers"}</a>
</li>
<li>
<a href={"https://1dot.xyz/journal/geo-vs-seo/"}>{"GEO vs SEO: what changes and what does not"}</a>
</li>
<li>
<a href={"https://1dot.xyz/journal/chatgpt-ads/"}>{"Ads inside AI answers: how they work and who can buy them"}</a>
</li>
</ul>
<a className={"mm-hub"} href={"https://1dot.xyz/journal/"}>{"All articles"}<svg aria-hidden={"true"} className={"lu"} viewBox={"0 0 24 24"}>
<path d={"M5 12h14"} />
<path d={"m12 5 7 7-7 7"} />
</svg>
</a>
</div>
</div>
</div>
<a className={"mn-l"} href={"#about"}>{"About"}</a>
<a className={"mn-l"} href={"https://1dot.xyz/contact/"}>{"Contact"}</a>
</nav>
<div className={"mn-ask"}>
<a className={"btn main wide"} data-audit={""} href={"#buyer-test"}>{"Take the buyer test"}</a>
<span>{"Free. You keep what it finds."}</span>
</div>
</div>
  );
}
