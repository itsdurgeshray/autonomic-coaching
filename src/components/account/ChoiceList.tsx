'use client';

import { cn } from '@/lib/cn';
import type { IntakeQuestion } from '@/content/requestCoaching';

export type ChoiceListProps = {
  question: IntakeQuestion;
  selected: string[];
  /** isPointer is true for mouse or touch clicks, so keyboard users are never moved on automatically */
  onChoose: (id: string, isPointer: boolean) => void;
  /** id of the question heading, so the group is announced with it */
  labelledBy: string;
  /** Text for an answer that opens a short text box */
  note?: { value: string; placeholder: string; onChange: (value: string) => void };
  className?: string;
};

/** Design system choice cards with native radios (one answer) or checkboxes (several) */
export function ChoiceList({
  question,
  selected,
  onChoose,
  labelledBy,
  note,
  className,
}: ChoiceListProps) {
  const isMulti = question.kind === 'multi';
  return (
    <div
      role={isMulti ? 'group' : 'radiogroup'}
      aria-labelledby={labelledBy}
      className={cn('mt-6 grid gap-2', className)}
    >
      {question.options.map((o) => {
        const isOn = selected.includes(o.id);
        const noteId = `${question.id}-${o.id}-note`;
        return (
          <div key={o.id} className="flex flex-col gap-2">
            <label className="ds-check-card min-h-[52px] items-center sm:px-5">
              <span className="ds-check">
                <input
                  type={isMulti ? 'checkbox' : 'radio'}
                  name={question.id}
                  value={o.id}
                  checked={isOn}
                  onChange={() => undefined}
                  onClick={(e) => onChoose(o.id, e.detail > 0)}
                  aria-controls={o.hasNote && note ? noteId : undefined}
                />
              </span>
              <span className="ds-t-16 text-ink min-w-0">{o.label}</span>
            </label>
            {o.hasNote && note && isOn && (
              <textarea
                id={noteId}
                aria-label={o.label}
                rows={2}
                maxLength={280}
                className="ds-input min-h-[72px] animate-[rise_.3s_var(--ease)_both] resize-none py-2.5"
                placeholder={note.placeholder}
                value={note.value}
                onChange={(e) => note.onChange(e.target.value)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
