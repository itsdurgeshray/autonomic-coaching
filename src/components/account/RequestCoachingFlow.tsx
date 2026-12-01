'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChoiceList } from '@/components/account/ChoiceList';
import { IntakeDetailsForm } from '@/components/account/IntakeDetailsForm';
import { IntakeResult } from '@/components/account/IntakeResult';
import { PlansModal } from '@/components/account/PlansModal';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Icon } from '@/components/ui/Icon';
import {
  activeQuestions,
  requestCoaching as copy,
  type IntakeQuestion,
} from '@/content/requestCoaching';
import { accountActions, useAccount } from '@/lib/account/store';
import type { IntakeDetails, IntakeState } from '@/lib/account/types';

type View = 'intro' | 'q' | 'details' | 'ready' | 'plans' | 'fit' | 'result';
const STEP3: View[] = ['ready', 'plans', 'fit'];
const NO = copy.notReadyAnswer;

/** Where to reopen the form from what was saved. ?step=3 is the link in the finish-your-request nudge. */
function startView(intake: IntakeState, wantsStep3: boolean): View {
  if (intake.status === 'qualified' || intake.status === 'not-ready') return 'result';
  if (intake.status === 'readiness' || (wantsStep3 && intake.details))
    return STEP3[Math.min(intake.status === 'readiness' ? intake.step : 0, 2)];
  if (intake.status === 'details') return 'details';
  if (intake.status === 'questions') return 'q';
  return 'intro';
}

/** Waits for the saved request so a returning lead reopens where they left off */
export function RequestCoachingFlow() {
  const { isReady } = useAccount();
  if (!isReady)
    return (
      <div className="text-g-700 grid flex-1 place-items-center" aria-busy="true">
        <span className="ds-spin ds-lg" />
      </div>
    );
  return <Flow />;
}

function Flow() {
  const { intake } = useAccount();
  const params = useSearchParams();
  const router = useRouter();
  const [view, setView] = useState<View>(() => startView(intake, params.get('step') === '3'));
  const [answers, setAnswers] = useState(intake.answers);
  const [notes, setNotes] = useState(intake.notes);
  const [index, setIndex] = useState(() => (intake.status === 'questions' ? intake.step : 0));
  const headingRef = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef(0);

  const questions = activeQuestions(answers);
  const qIndex = Math.min(index, questions.length - 1);

  useEffect(() => {
    if (view !== 'intro') headingRef.current?.focus({ preventScroll: true });
  }, [view, qIndex]);
  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);
  /* A qualified lead who comes back to the form goes to the welcome screen */
  useEffect(() => {
    if (view === 'result' && intake.status === 'qualified') router.replace('/welcome');
  }, [view, intake.status, router]);

  function go(next: View, patch: Partial<IntakeState> = {}, nextIndex = 0) {
    window.clearTimeout(advanceTimer.current);
    window.scrollTo(0, 0);
    setView(next);
    setIndex(nextIndex);
    const status =
      next === 'q'
        ? 'questions'
        : next === 'details'
          ? 'details'
          : STEP3.includes(next)
            ? 'readiness'
            : undefined;
    const step = next === 'q' ? nextIndex : STEP3.includes(next) ? STEP3.indexOf(next) : 0;
    accountActions.saveIntake({ ...(status && { status }), step, answers, notes, ...patch });
  }

  function pick(q: IntakeQuestion, id: string): Record<string, string[]> {
    const cur = answers[q.id] ?? [];
    let list: string[];
    if (q.kind === 'single') list = [id];
    else if (cur.includes(id)) list = cur.filter((x) => x !== id);
    else if (q.options.find((o) => o.id === id)?.isExclusive) list = [id];
    else {
      const exclusive = q.options.filter((o) => o.isExclusive).map((o) => o.id);
      list = [...cur.filter((x) => !exclusive.includes(x)), id];
    }
    const next = { ...answers, [q.id]: list };
    /* A follow-up answer only stands while the answer that opened it is chosen */
    if (q.followUp && !list.includes(q.followUp.when)) delete next[q.followUp.question.id];
    setAnswers(next);
    accountActions.saveIntake({ answers: next });
    return next;
  }

  function isAnswered(q: IntakeQuestion, all = answers) {
    const list = all[q.id] ?? [];
    if (!list.length) return false;
    if (q.followUp && list.includes(q.followUp.when))
      return (all[q.followUp.question.id] ?? []).length > 0;
    return true;
  }

  /** A tapped single answer moves on by itself unless it opens a follow-up or a text box */
  function autoAdvance(q: IntakeQuestion, id: string, isPointer: boolean, then: () => void) {
    const opt = q.options.find((o) => o.id === id);
    if (q.kind !== 'single' || !isPointer || opt?.hasNote || q.followUp?.when === id) return;
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(then, 360);
  }

  function nextQuestion(all = answers) {
    const list = activeQuestions(all);
    const q = list[qIndex];
    if (!isAnswered(q, all)) return;
    if (qIndex < list.length - 1) go('q', { answers: all }, qIndex + 1);
    else go('details', { answers: all });
  }

  function saveDetails(details: IntakeDetails) {
    /* Step 2 logs the lead in with their details (Zoho), and the lead is saved to the CRM with each answer as a tag */
    accountActions.saveIntake({ details });
    accountActions.signIn({
      email: details.email,
      provider: 'zoho',
      signedInAt: new Date().toISOString(),
    });
    go('ready', { details });
  }

  function finish(all: Record<string, string[]>, isReady: boolean) {
    window.clearTimeout(advanceTimer.current);
    window.scrollTo(0, 0);
    accountActions.saveIntake({
      status: isReady ? 'qualified' : 'not-ready',
      answers: all,
      notes,
      completedAt: new Date().toISOString(),
    });
    /* Qualified: the success screen, then the questionnaire. Not ready: Responsive Living */
    if (isReady) {
      router.push('/welcome');
      return;
    }
    setView('result');
  }

  function answerStep3(q: IntakeQuestion, id: string, isPointer: boolean) {
    const all = pick(q, id);
    if (!isPointer) return;
    autoAdvance(q, id, isPointer, () => continueStep3(q, all));
  }

  function continueStep3(q: IntakeQuestion, all = answers) {
    const choice = (all[q.id] ?? [])[0];
    if (!choice) return;
    if (choice === NO) return finish(all, false);
    if (q.id === copy.step3.ready.id) return go('plans', { answers: all });
    if (q.id === copy.step3.length.id) return go('fit', { answers: all });
    finish(all, true);
  }

  function restart() {
    accountActions.restartIntake();
    setAnswers({});
    setNotes({});
    go('intro', { status: 'not-started', answers: {}, notes: {} });
  }

  if (view === 'result' && intake.status === 'qualified') return null;
  if (view === 'result') return <IntakeResult onRestart={restart} />;

  if (view === 'intro') {
    return (
      <section
        aria-labelledby="rc-intro-title"
        className="my-auto flex w-full animate-[rise_.5s_var(--ease)_both] flex-col items-center py-10 text-center lg:py-12"
      >
        <p className="ds-t-12 ds-c-3 ds-num">{copy.step1.step}</p>
        <Heading as="h1" look="page" id="rc-intro-title" className="mt-2 max-w-[20ch]">
          {copy.step1.heading}
        </Heading>
        <p className="ds-t-14 ds-c-2 mt-3 max-w-[46ch]">{copy.step1.body}</p>
        <Button
          size="xl"
          isBlock
          onClick={() => go('q')}
          className="mt-8 sm:w-auto sm:min-w-[240px]"
        >
          {copy.step1.start} <Icon name="arrow" className="ds-ico" />
        </Button>
        <p className="ds-t-12 ds-c-3 mt-6 max-w-[48ch]">{copy.step1.urgent}</p>
      </section>
    );
  }

  /* Shared frame for every question screen: step label, progress, question, then Back and Continue */
  const frame = (opts: {
    label: string;
    progress: number;
    title: string;
    help?: string;
    children: React.ReactNode;
    canContinue: boolean;
    onBack: () => void;
    onNext: () => void;
    nextLabel?: string;
    intro?: React.ReactNode;
  }) => (
    <section aria-labelledby="rc-title" className="flex w-full flex-1 flex-col pt-8 lg:pt-10">
      <p className="ds-t-12 ds-c-3 ds-num">{opts.label}</p>
      <span
        className="ds-bar ds-sm mt-2"
        role="progressbar"
        aria-label={copy.nav.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(opts.progress * 100)}
      >
        <i style={{ width: `${opts.progress * 100}%`, transition: 'width .5s var(--ease)' }} />
      </span>
      <div
        key={`${view}-${qIndex}`}
        className="my-auto animate-[rise_.4s_var(--ease)_both] py-8 lg:py-10"
      >
        {opts.intro}
        <Heading
          as="h1"
          look="page"
          id="rc-title"
          ref={headingRef}
          tabIndex={-1}
          className="outline-none"
        >
          {opts.title}
        </Heading>
        {opts.help && <p className="ds-t-14 ds-c-2 mt-2">{opts.help}</p>}
        {opts.children}
      </div>
      <div className="bg-page/90 border-line-2 sticky bottom-0 -mx-4 flex items-center justify-between gap-3 border-t px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-6 lg:backdrop-blur-none">
        <Button variant="ghost" size="lg" onClick={opts.onBack}>
          <Icon name="i-caret-left" className="ds-ico" />
          {copy.nav.back}
        </Button>
        <Button
          size="lg"
          onClick={opts.onNext}
          disabled={!opts.canContinue}
          className="min-w-[160px]"
        >
          {opts.nextLabel ?? copy.nav.next}
        </Button>
      </div>
    </section>
  );

  if (view === 'q') {
    const q = questions[qIndex];
    const picked = answers[q.id] ?? [];
    const follow = q.followUp && picked.includes(q.followUp.when) ? q.followUp.question : null;
    const noteOption = q.options.find((o) => o.hasNote);
    return frame({
      label: `${copy.step1.step.split(' · ')[0]} · ${copy.step1.question(qIndex + 1, questions.length)}`,
      progress: ((qIndex + (isAnswered(q) ? 1 : 0)) / questions.length) * (1 / 3),
      title: q.title,
      help: q.help,
      canContinue: isAnswered(q),
      onBack: () => (qIndex === 0 ? go('intro', { status: 'questions' }) : go('q', {}, qIndex - 1)),
      onNext: () => nextQuestion(),
      children: (
        <>
          <ChoiceList
            question={q}
            selected={picked}
            labelledBy="rc-title"
            onChoose={(id, isPointer) => {
              const all = pick(q, id);
              autoAdvance(q, id, isPointer, () => nextQuestion(all));
            }}
            note={
              noteOption && {
                value: notes[q.id] ?? '',
                placeholder: copy.step1.notePlaceholder,
                onChange: (v) => {
                  const n = { ...notes, [q.id]: v };
                  setNotes(n);
                  accountActions.saveIntake({ notes: n });
                },
              }
            }
          />
          {follow && (
            <div className="border-line-2 mt-6 animate-[rise_.4s_var(--ease)_both] border-t pt-6">
              <h2 id="rc-follow" className="ds-t-title">
                {follow.title}
              </h2>
              <ChoiceList
                question={follow}
                selected={answers[follow.id] ?? []}
                labelledBy="rc-follow"
                className="mt-4 sm:grid-cols-2"
                onChoose={(id, isPointer) => {
                  const all = pick(follow, id);
                  if (isPointer) {
                    window.clearTimeout(advanceTimer.current);
                    advanceTimer.current = window.setTimeout(() => nextQuestion(all), 360);
                  }
                }}
              />
            </div>
          )}
        </>
      ),
    });
  }

  if (view === 'details') {
    return (
      <IntakeDetailsForm
        initial={intake.details}
        onBack={() => go('q', {}, questions.length - 1)}
        onSubmit={saveDetails}
      />
    );
  }

  const s3 = copy.step3;
  const s3Label = s3.step;

  if (view === 'ready') {
    const q = s3.ready;
    return frame({
      label: s3Label,
      progress: 2 / 3,
      title: q.title,
      canContinue: !!answers[q.id]?.length,
      onBack: () => go('details'),
      onNext: () => continueStep3(q),
      help: s3.body,
      intro: <Eyebrow className="mb-2">{s3.heading}</Eyebrow>,
      children: (
        <ChoiceList
          question={q}
          selected={answers[q.id] ?? []}
          labelledBy="rc-title"
          onChoose={(id, isPointer) => answerStep3(q, id, isPointer)}
        />
      ),
    });
  }

  if (view === 'plans') {
    const q = s3.length;
    const picked = answers[q.id] ?? [];
    return frame({
      label: s3Label,
      progress: 2 / 3 + 1 / 9,
      title: q.title,
      help: s3.how.summary,
      canContinue: !!picked.length,
      onBack: () => go('ready'),
      onNext: () => continueStep3(q),
      intro: <Eyebrow className="mb-2">{s3.how.title}</Eyebrow>,
      children: (
        <>
          <div role="radiogroup" aria-labelledby="rc-title" className="mt-6 grid gap-2 sm:gap-3">
            {q.options.map((o) => {
              const plan = s3.options.plans.find((x) => x.id === o.id);
              return (
                <label key={o.id} className="ds-check-card min-h-[56px] items-center sm:px-5">
                  <span className="ds-check">
                    <input
                      type="radio"
                      name={q.id}
                      value={o.id}
                      checked={picked.includes(o.id)}
                      onChange={() => undefined}
                      onClick={(e) => answerStep3(q, o.id, e.detail > 0)}
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="min-w-0">
                      <span className="ds-t-16 text-ink block">{o.label}</span>
                      {plan && <span className="ds-t-12 ds-c-2 block">{plan.includes}</span>}
                    </span>
                    {plan && (
                      <span className="ds-t-14 ds-w-500 text-ink ds-num shrink-0">{plan.fee}</span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
          <PlansModal />
        </>
      ),
    });
  }

  const q = s3.fit;
  return frame({
    label: s3Label,
    progress: 2 / 3 + 2 / 9,
    title: q.title,
    canContinue: !!answers[q.id]?.length,
    onBack: () => go('plans'),
    onNext: () => continueStep3(q),
    nextLabel: copy.nav.finish,
    children: (
      <ChoiceList
        question={q}
        selected={answers[q.id] ?? []}
        labelledBy="rc-title"
        onChoose={(id) => pick(q, id)}
      />
    ),
  });
}
