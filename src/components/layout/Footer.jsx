import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src="/brand/lume-mark.png" alt="" className="h-9 w-9" width="427" height="427" />
          <div>
            <p className="font-display font-semibold tracking-[0.2em] text-brand">LUME</p>
            <p className="text-sm text-muted">Previous year questions for PSC aspirants</p>
          </div>
        </div>
        <p className="max-w-md text-sm text-muted">
          LUME Learning is not affiliated with the Kerala Public Service Commission. © {new Date().getFullYear()} LUME Learning.
        </p>
      </Container>
    </footer>
  );
}
