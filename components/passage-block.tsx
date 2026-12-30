import type { Passage } from '@/lib/exam-types'

function MarkedLine({ line }: { line: string }) {
  const chunks = line.split(/(\[\[.+?\]\])/g)

  return (
    <>
      {chunks.map((chunk, index) => {
        const marked = chunk.match(/^\[\[(.+)\]\]$/)
        if (marked) {
          return (
            <span
              key={index}
              className="font-medium text-ink underline decoration-pen decoration-2 underline-offset-[6px]"
            >
              {marked[1]}
            </span>
          )
        }
        return <span key={index}>{chunk}</span>
      })}
    </>
  )
}

export function PassageBlock({
  passage,
  showTranslation,
}: {
  passage: Passage
  showTranslation: boolean
}) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-ink-line bg-sheet p-5 sm:p-7">
      <figcaption className="mb-5 flex flex-wrap items-center gap-3">
        <span className="bg-marker px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
          Reading passage
        </span>
        <span className="text-xs text-ink-soft">اقرأ القطعة جيدًا قبل الإجابة</span>
      </figcaption>

      <div
        dir="ltr"
        className="space-y-4 text-start text-[17px] leading-8 text-ink sm:text-lg sm:leading-9"
      >
        {passage.lines.map((line, index) => (
          <p key={index}>
            <MarkedLine line={line} />
          </p>
        ))}
      </div>

      {showTranslation && (
        <div className="mt-6 border-t border-dashed border-ink-line pt-5">
          <p className="mb-3 text-xs font-semibold text-ink-soft">الترجمة</p>
          <div className="space-y-3 text-[15px] leading-8 text-ink-soft">
            {passage.ar.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </figure>
  )
}
