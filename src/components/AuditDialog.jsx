import React from "react";

export default function AuditDialog() {
  return (
<dialog className={"audit-dialog"} id={"audit-dialog"}>
<button aria-label={"Close"} className={"dialog-close"} type={"button"}>{"×"}</button>
<p className={"eyebrow"}>{"BUYER TEST / DEMO"}</p>
<h2>{"See who wins your buyers"}<span className={"dot"} />
</h2>
<p>{"Enter your details to preview the enquiry flow."}</p>
<form id={"audit-form"}>
<label>{"Your website"}<input name={"website"} placeholder={"https://example.com"} required={true} type={"url"} />
</label>
<label>{"Your email"}<input name={"email"} placeholder={"you@example.com"} required={true} type={"email"} />
</label>
<label>{"What do your buyers ask?"}<textarea name={"questions"} placeholder={"Optional"} rows={"3"} />
</label>
<button className={"btn main"} type={"submit"}>{"Preview enquiry"}</button>
<p className={"form-note"} role={"status"}>{"Demo only — no information is sent."}</p>
</form>
<a className={"original-form"} href={"https://1dot.xyz/buyer-test/"} rel={"noopener"} target={"_blank"}>{"Open the original buyer test ↗"}</a>
</dialog>
  );
}
