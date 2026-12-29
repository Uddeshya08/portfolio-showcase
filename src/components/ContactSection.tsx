import { useState } from "react";
export default function ContactSection() {
    const [copyStatus, setCopyStatus] = useState("");
    async function copyEmail() {
        try {
            await navigator.clipboard.writeText("dmuddeshya@gmail.com");
            setCopyStatus("Email copied.");
        }
        catch {
            setCopyStatus("Select the email address to copy it, or open your email app using the link.");
        }
    }
    return <footer id="contact" className="contact-section"><span className="eyebrow">Have a project in mind?</span><h2>Let’s build<br /><span>something meaningful.</span></h2><p>Tell me what you’re working on, where you want to go, and how I can help.</p><div className="contact-actions"><a href="mailto:dmuddeshya@gmail.com" className="contact-email">dmuddeshya@gmail.com ↗</a><button onClick={copyEmail} className="copy-button">Copy email</button></div><p role="status" className="copy-status">{copyStatus}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Uddeshya Sharma</span><div><a href="https://github.com/Uddeshya08" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/uddeshyasharma/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://dev.to/uddeshya_sharma" target="_blank" rel="noreferrer">DEV ↗</a></div><a href="#top">Back to top ↑</a></div></footer>;
}
