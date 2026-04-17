export default function Footer() {
  return (
    <div className="grid px-4 border-t md:grid-cols-2 place-items-center bg-dark h-31 border-dark-5/30 md:px-12 font-inter">
      <h1 className="text-lg font-bold font-grotesk text-primary">Arjay Lopez</h1>

      <div className="flex gap-4 text-sm text-secondary/70">
        <div className="flex items-center justify-center gap-1 hover:gap-2 duration-200 w-16">
          <span>[</span>
          <a href="https://github.com/arjay-l" target="_blank" className="hover:underline">
            GitHub
          </a>
          <span>]</span>
        </div>

        <div className="flex items-center justify-center gap-1 hover:gap-2 duration-200 w-15">
          <span>[</span>
          <a href="https://www.linkedin.com/in/arjay-lopez-6b54643b5/" target="_blank" className="hover:underline">
            LinkedIn
          </a>
          <span>]</span>
        </div>
      </div>
    </div>
  );
}
