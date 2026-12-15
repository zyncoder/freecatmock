import Nav from '@/components/Nav';
import PaperList from '@/components/PaperList';

export default function Home() {
  return (
    <main className="page">
      <Nav on="papers" />
      <h1>CAT mock tests</h1>
      <p className="sub">Past CAT papers with the official answer keys. Pick a paper to begin. You get a sectional score, a full answer review and an estimated percentile at the end.</p>
      <PaperList />
      <div className="card">
        <h2>How it works</h2>
        <ul>
          <li><b>Exam mode</b>: timed per section, in order, like the real CAT.</li>
          <li><b>Practice mode</b>: no timer, move freely between sections.</li>
          <li>Marking: +3 correct, −1 wrong multiple-choice, 0 wrong type-in answer.</li>
          <li>Progress is saved in this browser, so you can close the tab and resume.</li>
        </ul>
      </div>
    </main>
  );
}
