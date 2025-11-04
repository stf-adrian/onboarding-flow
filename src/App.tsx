import { SignupCarousel } from './components/SignUpCarousel';
import { SignupForm } from './components/SignUpForm';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Visual Storytelling Carousel */}
      <div className="hidden lg:block lg:w-1/2 xl:w-2/5">
        <div className="h-screen sticky top-0">
          <SignupCarousel />
        </div>
      </div>

      {/* Right Panel - Signup Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-white">
        <SignupForm />
      </div>
    </div>
  );
}
