export default function QuestionImage({ svg }) {
  if (!svg) return null;
  return (
    <div className="my-3 max-w-sm rounded-xl overflow-hidden"
      dangerouslySetInnerHTML={{ __html: svg }} />
  );
}
