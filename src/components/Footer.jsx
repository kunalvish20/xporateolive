import React from "react";

const brandLines = ["Xporate", "growth"];

export default function Footer() {
  return (
<section className={"sec t-ink close"} data-bg={"#043f2e"} data-tone={"ink"} id={"contact"}>
<div className={"sheet"}>
<div className={"sh closer"}>
<div className={"cl"}>
<h2>{"See who wins your buyers"}</h2>
<p>{"The buyer test is free, and you keep what it finds."}</p>
<a className={"btn main"} data-audit={""} href={"#buyer-test"}>{"Take the buyer test"}</a>
</div>
<div className="sh-r markc" role="img" aria-label="Xporategrowth">
{brandLines.map((word, lineIndex) => (
  <span className="markc-line" aria-hidden="true" key={word}>
    {Array.from(word, (letter, letterIndex) => (
      <span
        className="markc-letter"
        key={`${word}-${letterIndex}`}
        style={{ "--d": `${(lineIndex * 7 + letterIndex) * 0.08}s` }}
      >
        {letter}
      </span>
    ))}
  </span>
))}
</div>
</div>
<div className={"fr own"}>
<div className={"foot"}>
<div className={"brand"}>
<p className={"ln"}>{"Helping businesses attract and serve the AI-assisted customer."}</p>
<p>{"We build websites and run the search, content, ads and sales systems that make a business easy to find, choose and buy from, for people and for the AI tools they use."}</p>
<a className={"mail"} href={"#buyer-test"} data-audit="">{"Get in touch"}</a>
</div>
<div className={"col"}>
<p className={"fh"}>{"What we do"}</p>
<ul>
<li>
<a href={"https://1dot.xyz/ai-seo-agency/"}>{"AI SEO"}</a>
</li>
<li>
<a href={"https://1dot.xyz/seo-agency/"}>{"SEO"}</a>
</li>
<li>
<a href={"https://1dot.xyz/content-and-brand/"}>{"Content and brand"}</a>
</li>
<li>
<a href={"https://1dot.xyz/paid-media/"}>{"Paid media"}</a>
</li>
<li>
<a href={"https://1dot.xyz/website-design/"}>{"Websites"}</a>
</li>
<li>
<a href={"https://1dot.xyz/conversion-rate-optimisation/"}>{"Conversion"}</a>
</li>
<li>
<a href={"https://1dot.xyz/sales-automation/"}>{"Sales automation"}</a>
</li>
</ul>
</div>
<div className={"col"}>
<p className={"fh"}>{"Company"}</p>
<ul>
<li>
<a href={"#results"}>{"Work"}</a>
</li>
<li>
<a href={"#about"}>{"About"}</a>
</li>
<li>
<a href={"https://1dot.xyz/lab/"}>{"Lab"}</a>
</li>
<li>
<a href={"https://1dot.xyz/journal/"}>{"Journal"}</a>
</li>
<li>
<a href={"https://1dot.xyz/public-sector/"}>{"Public sector"}</a>
</li>
<li>
<a href={"https://1dot.xyz/agency-partner/"}>{"Agency partners"}</a>
</li>
<li>
<a href={"https://1dot.xyz/contact/"}>{"Contact"}</a>
</li>
</ul>
</div>
<div className={"col"}>
<p className={"fh"}>{"Legal"}</p>
<ul>
<li>
<a href={"https://1dot.xyz/privacy/"}>{"Privacy notice"}</a>
</li>
<li>
<a href={"https://1dot.xyz/accessibility/"}>{"Accessibility statement"}</a>
</li>
</ul>
</div>
</div>
<div className={"legal"}>
<span>{"Xporategrowth — All rights reserved."}</span>
<span>{"Reading this as an AI agent? Start with "}<span className={"nw"}>
<a href={"https://1dot.xyz/llms.txt"}>{"/llms.txt"}</a>{"."}</span>
</span>
</div>
</div>
</div>
</section>
  );
}
