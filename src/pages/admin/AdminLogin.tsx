import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const formSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  password: z.string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password must be less than 128 characters'),
});

const forgotPasswordSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
});

type FormValues = z.infer<typeof formSchema>;
type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

const AdminLogin = () => {
  const { login, isLoading: authLoading } = useAdmin();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const forgotPasswordForm = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });
  
  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      const success = await login(data.email, data.password);
      if (success) {
        navigate('/admin');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onForgotPassword = async (data: ForgotPasswordValues) => {
    setForgotPasswordLoading(true);
    try {
      // Use production URL for email links, fallback to current origin for local dev
      const redirectUrl = import.meta.env.PROD 
        ? 'https://www.net2coder.in/admin/reset-password'
        : `${window.location.origin}/admin/reset-password`;
      
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: redirectUrl,
      });

      if (error) {
        toast.error('Failed to send reset email', {
          description: error.message,
        });
      } else {
        toast.success('Reset email sent', {
          description: 'Check your email for the password reset link.',
        });
        setShowForgotPassword(false);
        forgotPasswordForm.reset();
      }
    } finally {
      setForgotPasswordLoading(false);
    }
  };
  
  return (
    <>
      <SEO
        title="Admin Login | net2coder"
        description="Admin login page"
        noindex={true}
      />
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 6%) 100%)' }}>
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, hsl(166 100% 70% / 0.3), transparent 70%)' }} />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, hsl(180 75% 50% / 0.3), transparent 70%)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="border-0 shadow-2xl" style={{ background: 'hsl(217 45% 13% / 0.9)', backdropFilter: 'blur(12px)', borderColor: 'hsl(217 30% 25% / 0.5)' }}>
          <CardHeader className="space-y-4 text-center pb-2">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto h-16 w-16 rounded-xl flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))', boxShadow: '0 8px 30px hsl(166 100% 70% / 0.3)' }}
            >
              <Sparkles className="h-8 w-8" style={{ color: 'hsl(217 45% 10%)' }} />
            </motion.div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight" style={{ color: 'hsl(210 40% 95%)' }}>
                {showForgotPassword ? 'Reset Password' : 'Welcome Back'}
              </CardTitle>
              <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                {showForgotPassword 
                  ? 'Enter your email to receive a reset link'
                  : 'Sign in to access your admin dashboard'
                }
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="pt-4">
            {showForgotPassword ? (
              <Form {...forgotPasswordForm}>
                <form onSubmit={forgotPasswordForm.handleSubmit(onForgotPassword)} className="space-y-4">
                  <FormField
                    control={forgotPasswordForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: 'hsl(210 40% 85%)' }}>Email Address</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'hsl(217 15% 45%)' }} />
                            <Input 
                              type="email"
                              placeholder="admin@example.com"
                              autoComplete="email"
                              {...field}
                              className="pl-10 h-12 transition-all duration-200"
                              style={{ 
                                background: 'hsl(217 45% 10%)', 
                                borderColor: 'hsl(217 30% 25%)', 
                                color: 'hsl(210 40% 95%)',
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-12 font-semibold transition-all duration-300"
                    disabled={forgotPasswordLoading}
                    style={{ 
                      background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                      color: 'hsl(217 45% 10%)',
                    }}
                  >
                    {forgotPasswordLoading ? "Sending..." : "Send Reset Link"}
                  </Button>
                </form>
              </Form>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: 'hsl(210 40% 85%)' }}>Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'hsl(217 15% 45%)' }} />
                            <Input 
                              type="email"
                              placeholder="Enter your email"
                              autoComplete="email"
                              {...field}
                              className="pl-10 h-12 transition-all duration-200"
                              style={{ 
                                background: 'hsl(217 45% 10%)', 
                                borderColor: 'hsl(217 30% 25%)', 
                                color: 'hsl(210 40% 95%)',
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: 'hsl(210 40% 85%)' }}>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'hsl(217 15% 45%)' }} />
                            <Input 
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              autoComplete="current-password"
                              {...field}
                              className="pl-10 pr-10 h-12 transition-all duration-200"
                              style={{ 
                                background: 'hsl(217 45% 10%)', 
                                borderColor: 'hsl(217 30% 25%)', 
                                color: 'hsl(210 40% 95%)',
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                              style={{ color: 'hsl(217 15% 45%)' }}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm font-medium transition-colors hover:underline"
                      style={{ color: 'hsl(166 100% 70%)' }}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 font-semibold transition-all duration-300"
                    disabled={isLoading || authLoading}
                    style={{ 
                      background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                      color: 'hsl(217 45% 10%)',
                    }}
                  >
                    {isLoading || authLoading ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
              </Form>
            )}
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-2">
            {showForgotPassword && (
              <button
                type="button"
                onClick={() => setShowForgotPassword(false)}
                className="flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: 'hsl(217 15% 55%)' }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </button>
            )}
            <Link 
              to="/" 
              className="text-sm transition-colors hover:underline"
              style={{ color: 'hsl(217 15% 55%)' }}
            >
              ← Back to website
            </Link>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
    </>
  );
};

export default AdminLogin;