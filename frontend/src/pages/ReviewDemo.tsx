import { ArrowLeft, ArrowRight, Check, ClipboardList, Hand, LockKeyhole, MessageSquareText, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Brand } from "../components/ui";
import "./ReviewDemo.css";

const steps = ["Consent", "Patient intake", "Confirm details", "Doctor review", "Patient instructions"];
const choices = ["Headache", "Stomach pain", "Nausea"];
const sampleMessage = "You can ask me to repeat or write down anything we discuss.";

export function ReviewDemo() {
  const [step, setStep] = useState(0);
  const [consent, setConsent] = useState(false);
  const [selected, setSelected] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [approved, setApproved] = useState(false);
  const [response, setResponse] = useState<"repeat" | "understood" | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) heading.current?.focus();
  }, [step]);

  function restart() {
    setConsent(false);
    setSelected("");
    setConfirmed(false);
    setApproved(false);
    setResponse(null);
    setStep(0);
  }

  return (
    <div className="review-demo">
      <header className="review-topbar">
        <Brand />
        <Link className="text-link" to="/"><ArrowLeft size={16} /> Home</Link>
      </header>
      <main className="review-layout">
        <aside className="review-sidebar">
          <span className="review-demo-label">Synthetic demo</span>
          <h1>Try SignalCare</h1>
          <p>Walk through a sample visit as the patient and the doctor. This walkthrough runs in your browser and resets on reload.</p>
          <ol className="review-steps" aria-label="Walkthrough progress">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index ? "step" : undefined}>
                <span aria-hidden="true">{index < step ? <Check size={16} /> : index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
          <button className="button button--quiet review-reset" onClick={restart}><RotateCcw size={16} /> Restart demo</button>
        </aside>
        <section className="review-card" aria-labelledby="review-step-title">
          <div className="review-role">
            {step === 3 ? <ClipboardList size={18} /> : step === 4 ? <MessageSquareText size={18} /> : <Hand size={18} />}
            {step === 3 ? "Doctor view" : "Patient view"}
          </div>
          <h2 id="review-step-title" tabIndex={-1} ref={heading}>{steps[step]}</h2>
          {step === 0 && (
            <>
              <p>Review how the sample visit works before you begin.</p>
              <div className="review-detail"><span><LockKeyhole size={16} /> Your device</span><strong>This walkthrough uses preset choices and keeps your selections in this tab. It does not use a camera or microphone.</strong></div>
              <label className="review-check"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /> I agree to start the sample visit.</label>
              <div className="walkthrough-actions">
                <button className="button button--primary" disabled={!consent} onClick={() => { started.current = true; setStep(1); }}>Start sample visit <ArrowRight size={17} /></button>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p>Choose one sample symptom to share with the doctor.</p>
              <fieldset className="review-options">
                <legend className="sr-only">Sample symptom</legend>
                {choices.map((choice) => (
                  <label key={choice}>
                    <input type="radio" name="sample-symptom" checked={selected === choice}
                      onChange={() => { setSelected(choice); setConfirmed(false); }} />
                    {choice}
                  </label>
                ))}
              </fieldset>
              <div className="walkthrough-actions">
                <button className="button button--primary" disabled={!selected} onClick={() => setStep(2)}>Review selection <ArrowRight size={17} /></button>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p>Check what the doctor will see. You can go back and change your choice.</p>
              <div className="review-detail"><span>Sample symptom</span><strong>{selected}</strong></div>
              <label className="review-check"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} /> I confirm this detail.</label>
              <div className="walkthrough-actions">
                <button className="button button--secondary" onClick={() => setStep(1)}><ArrowLeft size={17} /> Change selection</button>
                <button className="button button--primary" disabled={!confirmed} onClick={() => setStep(3)}>Share with doctor <ArrowRight size={17} /></button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <p>Review the patient-confirmed intake and approve the sample message for the patient.</p>
              <div className="review-detail"><span>Patient confirmed via tap input</span><strong>{selected}</strong></div>
              <div className="review-detail"><span>{approved ? "Approved message" : "Draft message"}</span><strong>{sampleMessage}</strong></div>
              <div className="walkthrough-actions">
                {approved ? (
                  <button className="button button--primary" onClick={() => setStep(4)}>Open patient view <ArrowRight size={17} /></button>
                ) : (
                  <button className="button button--primary" onClick={() => setApproved(true)}><Check size={17} /> Approve sample message</button>
                )}
              </div>
            </>
          )}
          {step === 4 && (
            <>
              <p>The doctor approved this message for you.</p>
              <div className="review-detail"><span>Message from your care team</span><strong>{sampleMessage}</strong></div>
              <div className="walkthrough-actions">
                <button className="button button--secondary" aria-pressed={response === "repeat"} onClick={() => setResponse("repeat")}>Please repeat</button>
                <button className="button button--primary" aria-pressed={response === "understood"} onClick={() => setResponse("understood")}><Check size={17} /> I understand</button>
              </div>
              <p className="review-response" role="status">{response === "repeat" ? "Repeat requested in this demo." : response === "understood" ? "Acknowledgement recorded in this demo." : ""}</p>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
