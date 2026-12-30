import { BidiText } from '@/components/bidi-text'

/** تنبيه أصفر يظهر بعد الحل: موضع فيه خطأ في ورقة العمل مع سبب اعتماد الإجابة */
export function PaperNote({ text }: { text?: string }) {
  if (!text) return null

  return (
    <div className="mt-3 flex gap-2.5 rounded-xl border border-warn/40 bg-warn-soft p-3">
      <span
        className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-md bg-warn font-mono text-xs font-bold text-ink"
        aria-hidden="true"
      >
        !
      </span>
      <p className="text-sm leading-7 text-warn">
        <span className="font-semibold">تنبيه — خطأ في الورقة: </span>
        <BidiText text={text} />
      </p>
    </div>
  )
}
