import React from "react";

export default function Offer() {
  return (
<section className={"sec t-orange offer"} data-bg={"#c7f168"} data-tone={"orange"}>
<div className={"sheet"}>
<div className={"sh"}>
<h2>{"Find out who your buyers choose instead of you"}</h2>
<div className={"sh-r"}>
<div className={"sh-a"}>
<div className={"askline"}>
<a className={"btn main"} data-audit={""} href={"#buyer-test"}>{"Take the buyer test"}</a>
<span>{"Free. You keep what it finds."}</span>
</div>
</div>
</div>
</div>
<div className={"fr"}>
<ul className={"row3 offer-bx"}>
<li className={"bx"}>
<p>
<b>{"The names"}</b>{" winning your buyers today, and why"}</p>
</li>
<li className={"bx"}>
<p>
<b>{"The truth"}</b>{" about what ChatGPT, Google and your reviews say about you"}</p>
</li>
<li className={"bx"}>
<p>
<b>{"The plan"}</b>{": what to fix first, ranked, with Mo Walji on a call"}</p>
</li>
</ul>
</div>
</div>
</section>
  );
}
