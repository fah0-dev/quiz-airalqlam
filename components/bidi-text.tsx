const ARABIC_RUN =
  /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)/g

/** يعزل المقاطع اللاتينية داخل النص العربي حتى لا يختلّ ترتيبها */
export function BidiText({ text }: { text: string }) {
  const tokens = text.split(ARABIC_RUN)

  return (
    <>
      {tokens.map((token, index) => {
        if (!token) return null
        if (index % 2 === 1 || !token.trim()) return <span key={index}>{token}</span>

        const [, lead, core, tail] = token.match(/^(\s*)([\s\S]*?)(\s*)$/) ?? [
          '',
          '',
          token,
          '',
        ]

        return (
          <span key={index}>
            {lead}
            <bdi>{core}</bdi>
            {tail}
          </span>
        )
      })}
    </>
  )
}
