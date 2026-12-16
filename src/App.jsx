import { MotionConfig } from 'framer-motion';
import AppRoutes from './routes/AppRoutes.jsx';
export default function App() {
  return <MotionConfig reducedMotion="user"><AppRoutes /></MotionConfig>;
}
