type AudioProps = { src: string; captions: string; language: string }

export default function Audioplayer({ src, captions, language }: AudioProps) {
  return (
    <audio controls preload="metadata" src={src} className="w-full">
      <track kind="captions" src={captions} srcLang={language} default />
    </audio>
  )
}
