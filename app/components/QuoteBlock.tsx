export default function QuoteBlock() {
  return (
    <section className="section-wrapper max-w-[760px]">
      <figure className="m-0 border-l-[3px] border-accent pl-6">
        <blockquote className="mb-4 text-[1.05rem] italic leading-[1.8] text-foreground">
          &ldquo;His ability to troubleshoot and problem solve were very valuable across my team.
          Paul proved himself a strong team player with a strong work ethic. I confidently recommend
          Paul for future roles where he has the opportunity and expectation of improving whatever
          he focuses on.&rdquo;
        </blockquote>
        <figcaption className="text-[0.875rem] text-muted">
          — John, Senior Manager
        </figcaption>
      </figure>
    </section>
  );
}
