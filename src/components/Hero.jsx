import React from "react";

export default function Hero() {
  return (
<section className={"hero"} data-tone={"light"} id={"top"}>
<video aria-label={"People in coloured light with the projected words about search and AI SEO"} autoPlay={true} className={"hero-film"} data-desktop={"https://1dot.xyz/hero-desk.mp4"} data-mobile={"https://1dot.xyz/hero-phone.mp4"} id={"film"} loop={true} muted={true} playsInline={true} poster={"/assets/hero-phone-fallback.jpg"} preload={"metadata"} />
<div aria-hidden={"true"} className={"hero-dots"}>
<i style={{"--n": "0"}} />
<i style={{"--n": "1"}} />
<i style={{"--n": "2"}} />
<i style={{"--n": "3"}} />
<i style={{"--n": "4"}} />
<i style={{"--n": "5"}} />
<i style={{"--n": "6"}} />
<i style={{"--n": "7"}} />
<i style={{"--n": "8"}} />
<i style={{"--n": "9"}} />
<i style={{"--n": "10"}} />
<i style={{"--n": "11"}} />
<i style={{"--n": "12"}} />
<i style={{"--n": "13"}} />
<i style={{"--n": "14"}} />
<i style={{"--n": "15"}} />
<i style={{"--n": "16"}} />
<i style={{"--n": "17"}} />
</div>
<p className={"name"}>
<span className={"row"}>
<span className={"tags"}>
<span className={"b"}>{"AI"}</span>
<span className={"stack"}>
<span className={"b"}>{"SEO"}</span>
<span className={"b"}>{"WEB"}</span>
</span>
</span>
<span className="hero-brand">Xporategrowth</span>
</span>
<span className={"row"}>
<span>{"The agency for the new age of commerce"}<span aria-hidden={"true"} className={"dot"} />
</span>
</span>
</p>
<div className={"hero-ask"}>
<a className={"btn main"} data-audit={""} href={"#buyer-test"}>{"Take the buyer test"}</a>
<span>{"Free. You keep what it finds."}</span>
</div>
<button aria-label={"Pause the film"} className={"pz"} data-for={"film"} type={"button"} />
</section>
  );
}
