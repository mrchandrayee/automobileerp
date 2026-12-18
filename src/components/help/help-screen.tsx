"use client";
import { useState } from "react";
import Link from "next/link";
import { BookOpenText, ChevronDown, CircleHelp, Mail, ShieldCheck, UsersRound, Wrench } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";

export export function HelpScreen() {
  const [openQuestion, setOpenQuestion] = useState(0);
  const questions = [
    {
      question: "Where is the demo data stored?",
      answer: "Records and a few workspace preferences are stored in this browser's local storage. They are not sent to a server and may be cleared with browser data.",
    },
    {
      question: "Does choosing a role create an account?",
      answer: "No. A role changes the local dashboard view and navigation only. There is no authentication service or permission enforcement.",
    },
    {
      question: "Can I process a payment or send a campaign?",
      answer: "No. Payment records and campaigns are examples only. This recreation does not connect to a processor, email provider, or advertising service.",
    },
    {
      question: "How do I restore the sample workspace?",
      answer: "Open Settings, choose Demo data, and select Restore sample data. Confirming replaces local edits with the starting records.",
    },
  ];

  return (
    <>
      <PageHeading title="Help center" description="Quick guidance for this independent frontend demo." />
      <div className="help-grid">
        <article className="help-card">
          <span className="help-card-icon"><UsersRound size={17} /></span>
          <h2>Getting around</h2>
          <p>Use the sidebar to move between customer, vehicle, service, and business areas.</p>
        </article>
        <article className="help-card">
          <span className="help-card-icon"><ShieldCheck size={17} /></span>
          <h2>Local demo only</h2>
          <p>Edits are saved in this browser. No real accounts, payments, emails, or integrations are connected.</p>
        </article>
      </div>
      <section className="panel" style={{ padding: 17 }}>
        <div className="panel-heading" style={{ padding: "0 0 13px" }}>
          <div><h2>Frequently asked</h2><p>What this demo can and cannot do</p></div>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <div className="faq-item" key={item.question}>
              <button
                className="faq-question"
                type="button"
                aria-expanded={openQuestion === index}
                onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
              >
                {item.question}
                <ChevronDown size={14} />
              </button>
              {openQuestion === index ? <div className="faq-answer">{item.answer}</div> : null}
            </div>
          ))}
        </div>
      </section>
      <div className="help-grid" style={{ marginTop: 15 }}>
        <Link className="help-card" href="/leads">
          <span className="help-card-icon"><Mail size={17} /></span>
          <h2>Try a lead workflow</h2>
          <p>Add, edit, filter, and paginate sample lead records.</p>
        </Link>
        <Link className="help-card" href="/service">
          <span className="help-card-icon"><Wrench size={17} /></span>
          <h2>Explore service</h2>
          <p>View appointments, history, and warranty screens.</p>
        </Link>
      </div>
    </>
  );
}
