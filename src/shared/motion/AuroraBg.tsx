import { useOnScreen } from "../perf";

/** بقع ضوء نحاسية/فيروزية ناعمة — CSS animation (خفيفة) وبتقف لما تخرج من الشاشة */
export default function AuroraBg({ className = "" }: { className?: string }) {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${visible ? "" : "anim-paused"} ${className}`}
      aria-hidden="true"
    >
      <div className="aurora-blob aurora-a absolute -top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(201,161,91,0.22),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(201,161,91,0.26),transparent_68%)]" />
      <div className="aurora-blob aurora-b absolute -bottom-1/3 -right-1/4 w-[65vw] h-[65vw] rounded-full bg-[radial-gradient(circle,rgba(201,161,91,0.12),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(30,77,74,0.28),transparent_68%)]" />
    </div>
  );
}
