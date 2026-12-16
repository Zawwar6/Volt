import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
export default function NotFound() {
  useSEO('Page not found', 'This page does not exist.');
  return (
    <Container className="py-32 text-center">
      <p className="font-display text-8xl sm:text-9xl font-extrabold text-volt">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page does not exist</h1>
      <p className="mt-3 text-mute">Check the address, or return to the homepage.</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </Container>
  );
}
