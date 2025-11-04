import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';

type FormData = {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    company: string;
    role: string;
};

// Animation constants
const ANIMATION_CONFIG = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.3 },
};

export function SignupForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        company: '',
        role: ''
    });

    const totalSteps = 3;
    const progress = (step / totalSteps) * 100;

    const handleInputChange = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle form submission
    };

    const handleSocialSignup = (provider: 'google' | 'apple') => {
        console.log(`Sign up with ${provider}`);
        // Handle social signup
    };

    return (
        <div className="w-full max-w-md">
            {/* Progress bar */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-gray-600">Step {step} of {totalSteps}</span>
                    <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
            </div>

            {/* Header */}
            <div className="mb-8">
                <h1 className="mb-2 font-semibold">Create your account</h1>
                <p className="text-gray-600">Join us and start your journey today</p>
            </div>

            {step === 1 && (
                <div className="space-y-3 mb-6">
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full justify-center gap-3"
                        onClick={() => handleSocialSignup('google')}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                fill="#4285F4"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Continue with Google
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full justify-center gap-3"
                        onClick={() => handleSocialSignup('apple')}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                        </svg>
                        Continue with Apple
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-gray-500">Or continue with email</span>
                        </div>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className='h-35'>
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={ANIMATION_CONFIG.initial}
                                animate={ANIMATION_CONFIG.animate}
                                exit={ANIMATION_CONFIG.exit}
                                transition={ANIMATION_CONFIG.transition}
                                className="space-y-4"
                            >
                                <div>
                                    <Label htmlFor="fullName">Full Name</Label>
                                    <Input
                                        id="fullName"
                                        type="text"
                                        placeholder="John Doe"
                                        value={formData.fullName}
                                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                                        required
                                        className="mt-1.5"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        required
                                        className="mt-1.5"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={ANIMATION_CONFIG.initial}
                                animate={ANIMATION_CONFIG.animate}
                                exit={ANIMATION_CONFIG.exit}
                                transition={ANIMATION_CONFIG.transition}
                                className="space-y-4"
                            >
                                <div>
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Create a strong password"
                                        value={formData.password}
                                        onChange={(e) => handleInputChange('password', e.target.value)}
                                        required
                                        className="mt-1.5"
                                    />
                                    <p className="text-sm text-gray-500 mt-1.5">
                                        Must be at least 8 characters
                                    </p>
                                </div>

                                <div>
                                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="Re-enter your password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                        required
                                        className="mt-1.5"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={ANIMATION_CONFIG.initial}
                                animate={ANIMATION_CONFIG.animate}
                                exit={ANIMATION_CONFIG.exit}
                                transition={ANIMATION_CONFIG.transition}
                                className="space-y-4"
                            >
                                <div>
                                    <Label htmlFor="company">Company (Optional)</Label>
                                    <Input
                                        id="company"
                                        type="text"
                                        placeholder="Your company name"
                                        value={formData.company}
                                        onChange={(e) => handleInputChange('company', e.target.value)}
                                        className="mt-1.5"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="role">Role (Optional)</Label>
                                    <Input
                                        id="role"
                                        type="text"
                                        placeholder="e.g., Designer, Developer, Manager"
                                        value={formData.role}
                                        onChange={(e) => handleInputChange('role', e.target.value)}
                                        className="mt-1.5"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                {/* Navigation buttons */}
                <div className="flex gap-3 mt-6">
                    {step > 1 && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleBack}
                            className="gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </Button>
                    )}

                    {step < totalSteps ? (
                        <Button
                            type="button"
                            onClick={handleNext}
                            className="flex-1 gap-2"
                        >
                            Next
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            className="flex-1 gap-2"
                        >
                            <Check className="w-4 h-4" />
                            Create Account
                        </Button>
                    )}
                </div>
            </form>

            {/* Sign in link */}
            <p className="text-center text-sm text-gray-600 mt-6">
                Already have an account?{' '}
                <a href="#" className="text-indigo-600 hover:text-indigo-700 hover:underline">
                    Sign in
                </a>
            </p>
        </div>
    );
}
