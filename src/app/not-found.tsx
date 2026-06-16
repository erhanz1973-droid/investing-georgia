import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-20">
      <Container className="text-center">
        <p className="font-display text-8xl font-medium text-gold">404</p>
        <h1 className="mt-4 font-display text-3xl font-medium text-navy">
          Page Not Found
        </h1>
        <p className="mt-2 text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <div className="mt-8">
          <Button href="/">Back to Home</Button>
        </div>
      </Container>
    </div>
  );
}
