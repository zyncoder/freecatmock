import Link from 'next/link';
import type { ReactNode } from 'react';
import type { VarcKind } from '@/lib/varc';

/** Original strategy lessons for each VARC question type. Headings are h2 with ids, for the table of contents. */

export const LESSON_TOC: Record<VarcKind, [string, string][]> = {
  rc: [
    ['what-cat-rc-looks-like', 'What CAT RC looks like'],
    ['question-types', 'The question types'],
    ['reading-method', 'A reading method that holds up under time'],
    ['eliminating-options', 'Eliminating wrong options'],
    ['timing', 'Timing and passage selection'],
    ['building-reading', 'Building reading stamina'],
  ],
  pj: [
    ['format', 'The format'],
    ['method', 'The method'],
    ['links', 'Links that force an order'],
    ['traps', 'Traps'],
  ],
  sum: [
    ['format', 'The format'],
    ['what-right-summary-does', 'What the right summary does'],
    ['method', 'The method'],
    ['traps', 'The four usual wrong options'],
  ],
  odd: [
    ['format', 'The format'],
    ['method', 'The method'],
    ['how-odd-sentences-differ', 'How the odd sentence usually differs'],
    ['traps', 'Traps'],
  ],
};

const H = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;
const Tip = ({ title, kind = 'shortcut', children }: { title: string; kind?: 'shortcut' | 'trap' | 'note' | 'concept'; children: ReactNode }) => (
  <aside className={`qbox qbox-${kind}`}><div className="qbox-t">{title}</div>{children}</aside>
);

export function RcLesson({ stats }: { stats: { passages: number; questions: number; minWords: number; maxWords: number; avgWords: number; share: number } }) {
  return (
    <>
      <H id="what-cat-rc-looks-like">What CAT RC looks like</H>
      <p>
        Reading comprehension is most of the VARC section. Across the six official papers on this site there are {stats.passages} passages
        and {stats.questions} RC questions, which is {stats.share}% of all VARC questions. A typical passage is about {stats.avgWords} words
        (the range is {stats.minWords}–{stats.maxWords}) and carries 3 to 6 questions. All RC questions are multiple choice with negative marking.
      </p>
      <p>
        The passages are argumentative essays, not stories: an author makes a claim, reports other people&apos;s views, and agrees or disagrees with them.
        Topics in these papers range from visual culture, piracy and aggression to renewable energy, folk music, penguins, colonial policy and the history of the Aladdin tale.
        You are never expected to know the subject; everything you need is in the text.
      </p>

      <H id="question-types">The question types</H>
      <table className="qtable">
        <thead><tr><th>Type</th><th>Typical wording</th><th>How to approach it</th></tr></thead>
        <tbody>
          <tr><td>EXCEPT / NOT</td><td>&ldquo;All of the following &hellip; EXCEPT&rdquo;</td><td>The most common type in these papers, roughly a quarter of RC questions. Check every option against the passage and mark each true or false; the odd one out is the answer.</td></tr>
          <tr><td>Specific detail</td><td>&ldquo;The author claims that &hellip;&rdquo;, &ldquo;according to the passage&rdquo;</td><td>Go back to the exact lines. The right option paraphrases them; wrong ones reuse their words with a changed meaning.</td></tr>
          <tr><td>Author&apos;s view and argument</td><td>&ldquo;The author would most likely agree&rdquo;, &ldquo;which, if true, would weaken &hellip;&rdquo;</td><td>Separate the author&apos;s position from the views the author reports. Strengthen or weaken questions target the main claim, not a side point.</td></tr>
          <tr><td>Main idea and purpose</td><td>&ldquo;best captures the main argument&rdquo;, &ldquo;the passage is primarily concerned with&rdquo;</td><td>Use your paragraph map. The answer covers the whole passage (or the paragraph asked about), not one example.</td></tr>
          <tr><td>Inference</td><td>&ldquo;can be inferred&rdquo;, &ldquo;implies&rdquo;, &ldquo;suggests&rdquo;</td><td>One small step beyond the text, never a leap. If an option needs an outside assumption, drop it.</td></tr>
          <tr><td>Meaning in context</td><td>&ldquo;the phrase X is used to &hellip;&rdquo;</td><td>Read two sentences before and after the phrase. The dictionary meaning is often a trap.</td></tr>
          <tr><td>Tone</td><td>&ldquo;the author&apos;s attitude is &hellip;&rdquo;</td><td>Rare. CAT authors are usually measured: prefer &ldquo;critical&rdquo;, &ldquo;sceptical&rdquo;, &ldquo;analytical&rdquo; over extreme words.</td></tr>
        </tbody>
      </table>
      <p className="note">Shares are approximate, from sorting the {stats.questions} questions by their wording.</p>

      <H id="reading-method">A reading method that holds up under time</H>
      <ol>
        <li><b>Read the whole passage once, properly.</b> Skimming saves a minute and costs you every inference question. Read at a pace where you understand each sentence.</li>
        <li><b>Map it as you go.</b> After each paragraph, say its point to yourself in five to eight words. Four paragraphs give you a four-line map you can scan in seconds.</li>
        <li><b>Track whose voice it is.</b> Phrases like &ldquo;critics argue&rdquo;, &ldquo;it is often said&rdquo; and &ldquo;some believe&rdquo; introduce views the author may reject. Words like &ldquo;however&rdquo;, &ldquo;but&rdquo; and &ldquo;yet&rdquo; usually bring in the author&apos;s own position.</li>
        <li><b>Answer from evidence.</b> For every question, find the line that settles it before choosing. If you cannot point to it, you are guessing.</li>
      </ol>
      <Tip title="One habit that lifts accuracy" kind="concept">
        <p>Before reading the options, answer the question in your own words. Then pick the option closest to your answer. Reading options first lets a well-written wrong option steer you.</p>
      </Tip>

      <H id="eliminating-options">Eliminating wrong options</H>
      <ul>
        <li><b>Too strong:</b> &ldquo;always&rdquo;, &ldquo;only&rdquo;, &ldquo;never&rdquo;, &ldquo;completely&rdquo; when the passage hedged.</li>
        <li><b>Out of scope:</b> sounds sensible but the passage never says it.</li>
        <li><b>Distortion:</b> uses the passage&apos;s words but changes the relation, such as cause and effect reversed or two ideas merged.</li>
        <li><b>True but irrelevant:</b> correct according to the passage, but it does not answer this question.</li>
        <li><b>Someone else&apos;s view:</b> a position the author reports and rejects, offered as the author&apos;s.</li>
      </ul>
      <Tip title="Trap" kind="trap">
        <p>When two options remain, the wrong one is usually broader or more absolute than the text. Choose the more modest claim that the passage fully supports.</p>
      </Tip>

      <H id="timing">Timing and passage selection</H>
      <p>
        With 60 minutes for VARC (2017, 2019) about 9 minutes per passage leaves 15 minutes for the verbal ability questions. With 40 minutes (2020) the budget is about 7 minutes per passage.
        You do not have to attempt every passage. Spend 20 seconds on the opening of each: if one is dense and abstract and another is concrete, do the concrete one first and return if time allows.
      </p>
      <p>Accuracy is worth more than coverage: a wrong answer costs a mark, so three careful passages beat five rushed ones.</p>

      <H id="building-reading">Building reading stamina</H>
      <p>
        RC skill grows with reading volume, and there is no shortcut. Read 30 to 45 minutes every day from long-form essay magazines and the opinion and analysis pages of serious newspapers,
        choosing subjects you would not pick on your own: philosophy, sociology, economics, science, art and history. After each piece, write two lines: the author&apos;s main claim and the strongest evidence for it.
      </p>
      <p>Then practise on real passages. Take them from the list below, one or two a day, and review every wrong answer until you can point to the line you misread.</p>
    </>
  );
}

export function PjLesson() {
  return (
    <>
      <H id="format">The format</H>
      <p>
        You get four jumbled sentences and type the order that makes a coherent paragraph, for example 2413. Para jumbles are TITA (type in the answer), so a wrong answer costs nothing.
        Recent papers have 3 or 4 of them. Always enter an answer: even a partly reasoned order has a chance.
      </p>

      <H id="method">The method</H>
      <ol>
        <li><b>Find the opener.</b> It introduces the subject and does not depend on anything else. It has no unexplained &ldquo;this&rdquo;, &ldquo;these&rdquo;, &ldquo;it&rdquo; or &ldquo;such&rdquo;, and it does not start with &ldquo;However&rdquo;, &ldquo;Also&rdquo; or &ldquo;For example&rdquo;.</li>
        <li><b>Find fixed pairs.</b> Look for two sentences that must sit together in a set order (see the links below). One strong pair usually settles half the answer.</li>
        <li><b>Build the chain and read it.</b> Put the pairs in order and read the paragraph straight through. It should flow without a jump.</li>
        <li><b>Check the ending.</b> The last sentence usually concludes, generalises or gives the final example. It rarely introduces a new term.</li>
      </ol>

      <H id="links">Links that force an order</H>
      <table className="qtable">
        <thead><tr><th>Link</th><th>Order</th></tr></thead>
        <tbody>
          <tr><td>Pronoun or &ldquo;this / these / such&rdquo;</td><td>The sentence it points back to comes first.</td></tr>
          <tr><td>Full name, then short form or surname</td><td>&ldquo;The historian Robert Proctor&rdquo; before &ldquo;Proctor&rdquo;.</td></tr>
          <tr><td>A term defined, then used</td><td>The definition comes first.</td></tr>
          <tr><td>General claim, then &ldquo;for example&rdquo;</td><td>The claim comes first.</td></tr>
          <tr><td>&ldquo;The problem is &hellip;&rdquo;, then an illustration</td><td>The problem comes first.</td></tr>
          <tr><td>Time markers (first, then, later, by 1900)</td><td>Chronological.</td></tr>
          <tr><td>Contrast (&ldquo;however&rdquo;, &ldquo;but&rdquo;)</td><td>The view being contrasted comes first.</td></tr>
        </tbody>
      </table>

      <H id="traps">Traps</H>
      <ul>
        <li><b>Two possible openers.</b> When two sentences could start, pick the one the other needs. A sentence with a definite article (&ldquo;the algorithm&rdquo;) often needs an earlier mention.</li>
        <li><b>Shared keywords are not links.</b> Two sentences that repeat a word may still belong far apart. Follow the logic, not the vocabulary.</li>
        <li><b>Don&apos;t force a four-way fit.</b> If three sentences chain cleanly, place the fourth where it reads best and move on.</li>
      </ul>
    </>
  );
}

export function SumLesson() {
  return (
    <>
      <H id="format">The format</H>
      <p>
        A short passage of about 75 to 190 words is followed by four summaries. Pick the one that best captures its essence. These are multiple choice with negative marking,
        so unlike para jumbles and odd-one-out, a wrong answer costs a mark. Recent papers have 3 of them.
      </p>

      <H id="what-right-summary-does">What the right summary does</H>
      <ul>
        <li>States the passage&apos;s <b>main point</b>, not one of its examples.</li>
        <li>Keeps the <b>key relationship</b>: a contrast, a cause, or &ldquo;X, not Y&rdquo;. Many passages exist to correct a misconception, and the summary must keep that correction.</li>
        <li>Keeps the passage&apos;s <b>level of certainty</b>. &ldquo;Often&rdquo; stays &ldquo;often&rdquo;.</li>
        <li>Adds <b>nothing new</b>, even if it sounds true.</li>
      </ul>

      <H id="method">The method</H>
      <ol>
        <li>Read the passage and write your own summary in one line before looking at the options. Ask: what would the author want me to remember?</li>
        <li>Find the turn. Words like &ldquo;however&rdquo;, &ldquo;instead&rdquo;, &ldquo;in fact&rdquo; and &ldquo;wrongly&rdquo; mark the author&apos;s point.</li>
        <li>Remove options that contradict the passage, then those that add or narrow, then compare the last two against your own line.</li>
      </ol>

      <H id="traps">The four usual wrong options</H>
      <table className="qtable">
        <thead><tr><th>Wrong option</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td>The reversal</td><td>Keeps the vocabulary but flips the key point, often by restating the view the passage rejects.</td></tr>
          <tr><td>The detail</td><td>Accurately summarises one sentence or example, not the whole passage.</td></tr>
          <tr><td>The extra claim</td><td>Adds a comparison, a cause or a judgement that the passage never makes.</td></tr>
          <tr><td>The overreach</td><td>Turns a careful claim into an absolute one (&ldquo;all&rdquo;, &ldquo;never&rdquo;, &ldquo;only humans&rdquo;).</td></tr>
        </tbody>
      </table>
    </>
  );
}

export function OddLesson() {
  return (
    <>
      <H id="format">The format</H>
      <p>
        You get five jumbled sentences; four form a coherent paragraph and one does not belong. Type the number of the odd sentence. It is TITA with no negative marking,
        so always answer. Recent papers have 2 or 3 of these.
      </p>

      <H id="method">The method</H>
      <ol>
        <li><b>Name the topic.</b> Read all five and say in a few words what the paragraph is about. Usually all five share the topic, so this alone rarely finds the answer.</li>
        <li><b>Build the paragraph, as in a para jumble.</b> Find the opener and the fixed pairs (pronouns, names, &ldquo;this prejudice&rdquo;, &ldquo;for example&rdquo;).</li>
        <li><b>Chain four sentences.</b> When four sentences link into a clean paragraph, the leftover is your answer.</li>
        <li><b>Test the leftover.</b> Try to insert it anywhere in your paragraph. If every slot breaks a link or shifts the focus, you have it.</li>
      </ol>

      <H id="how-odd-sentences-differ">How the odd sentence usually differs</H>
      <ul>
        <li><b>Same topic, different angle:</b> the paragraph argues about causes and the odd sentence describes effects, or the paragraph is about a debate and the odd sentence states a fact.</li>
        <li><b>Different scope:</b> the paragraph is about one organisation, period or case; the odd sentence generalises or jumps to another.</li>
        <li><b>A link that points nowhere:</b> it refers back to something (&ldquo;this&rdquo;, &ldquo;his idea&rdquo;) that none of the other sentences supplies.</li>
      </ul>

      <H id="traps">Traps</H>
      <ul>
        <li><b>Keyword bait.</b> The odd sentence often repeats the paragraph&apos;s key terms. Judge by what it says, not the words it uses.</li>
        <li><b>A sentence that looks off but is the opener.</b> A broad, scene-setting sentence can seem unrelated until you notice the others depend on it.</li>
      </ul>
    </>
  );
}

/** Worked reasoning for the example question on each verbal ability page. */
export const REASONING: Partial<Record<VarcKind, ReactNode>> = {
  pj: (
    <>
      <p><b>Opener:</b> sentence 4 defines collaborative filtering and refers to nothing earlier, so it starts.</p>
      <p><b>Pair 4 → 1:</b> sentence 1 says &ldquo;you have experienced <i>this</i> collaborative filtering firsthand&rdquo;. &ldquo;This&rdquo; needs the definition, so 1 follows 4 and gives an everyday example of it.</p>
      <p><b>Pair 2 → 3:</b> sentence 2 introduces &ldquo;the problem with these algorithms&rdquo;; sentence 3 (the gardening gift) illustrates exactly that problem, so 3 follows 2.</p>
      <p><b>Order:</b> definition, everyday example, problem, illustration of the problem: <b>4123</b>.</p>
    </>
  ),
  sum: (
    <>
      <p><b>The turn:</b> &ldquo;Critics and reporters often <i>wrongly</i> assumed that Packard was writing mainly about subliminal advertising.&rdquo; The passage exists to correct that: Packard wrote about <i>supraliminal</i> messages that persuade people without their knowledge.</p>
      <p><b>Options 1 and 3</b> say advertising works at the subliminal level, which is the reversal the passage rejects.</p>
      <p><b>Option 2</b> gets &ldquo;supraliminal&rdquo; right but says people are aware of being persuaded, which contradicts &ldquo;without their knowledge&rdquo;.</p>
      <p><b>Option 4</b> keeps both parts: supraliminal, and no awareness of being persuaded. That is the answer.</p>
    </>
  ),
  odd: (
    <>
      <p><b>Opener:</b> sentence 5 sets the scene: for millennia, deaf people were marginalised because language was thought to be learnable only by hearing.</p>
      <p><b>5 → 3:</b> sentence 3 gives a concrete consequence of that belief: deaf people could not sign a will because they were &ldquo;presumed to understand nothing&rdquo;.</p>
      <p><b>3 → 4 → 1:</b> sentence 4 begins &ldquo;Pushback against <i>this prejudice</i>&rdquo; and introduces Pedro Ponce de León; sentence 1 begins &ldquo;<i>His</i> idea to use sign language&rdquo;, which can only refer to him.</p>
      <p><b>The leftover:</b> 5-3-4-1 is complete. Sentence 2, Aristotle observing that deaf men are incapable of speech, is on the topic but about speech rather than the belief that deaf people could not learn language or the rights they lost, and there is no slot where it links to its neighbours. The odd one is <b>2</b>.</p>
    </>
  ),
};

export const Lesson = ({ kind, stats }: { kind: VarcKind; stats: Parameters<typeof RcLesson>[0]['stats'] }) =>
  kind === 'rc' ? <RcLesson stats={stats} /> : kind === 'pj' ? <PjLesson /> : kind === 'sum' ? <SumLesson /> : <OddLesson />;

export const SeeAlso = () => (
  <p className="note">See also: <Link href="/varc/">CAT VARC preparation overview</Link>.</p>
);
