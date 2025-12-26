import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { motion } from 'framer-motion';
import { Sparkles, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const resetPasswordSchema = z.object({
  password: z.string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password must be less than 128 characters'),
  confirmPassword: z.string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isValidSession, setIsValidSession] = useState<boolean | null>(null);

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  // Check if we have a valid password reset session
  useEffect(() => {
    const checkSession = async () => {
      // Check if we have hash parameters (from email link)
      const hash = window.location.hash;
      const hasHashParams = hash.includes('access_token') || hash.includes('type=recovery');
      
      if (hasHashParams) {
        // Exchange hash for session
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error('Error exchanging hash for session:', error);
          setIsValidSession(false);
          toast.error('Invalid or expired reset link', {
            description: 'Please request a new password reset link.',
          });
          return;
        }
        
        if (data.session) {
          setIsValidSession(true);
          // Clear the hash from URL
          window.history.replaceState(null, '', window.location.pathname);
        } else {
          setIsValidSession(false);
        }
      } else {
        // Check for existing session
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setIsValidSession(true);
        } else {
          setIsValidSession(false);
          toast.error('Invalid or expired reset link', {
            description: 'Please request a new password reset link.',
          });
        }
      }
    };

    checkSession();
  }, [searchParams]);

  const onSubmit = async (data: ResetPasswordValues) => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: data.password,
      });

      if (error) {
        toast.error('Failed to reset password', {
          description: error.message,
        });
      } else {
        setIsSuccess(true);
        toast.success('Password reset successful', {
          description: 'You can now sign in with your new password.',
        });
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigate('/admin/login');
        }, 2000);
      }
    } catch (err) {
      toast.error('An unexpected error occurred', {
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isValidSession === null) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 6%) 100%)' }}>
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-portfolio-primary border-r-transparent border-b-transparent border-l-transparent mx-auto mb-4"></div>
          <p style={{ color: 'hsl(217 15% 55%)' }}>Verifying reset link...</p>
        </div>
      </div>
    );
  }

  if (isValidSession === false) {
    return (
      <>
        <SEO
          title="Invalid Reset Link | net2coder"
          description="Password reset link is invalid or expired"
          noindex={true}
        />
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 6%) 100%)' }}>
          <Card className="w-full max-w-md border-0 shadow-2xl" style={{ background: 'hsl(217 45% 13% / 0.9)', backdropFilter: 'blur(12px)', borderColor: 'hsl(217 30% 25% / 0.5)' }}>
            <CardHeader className="text-center">
              <CardTitle style={{ color: 'hsl(210 40% 95%)' }}>Invalid Reset Link</CardTitle>
              <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                This password reset link is invalid or has expired.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex flex-col gap-4">
              <Link to="/admin/login">
                <Button className="w-full" style={{ 
                  background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                  color: 'hsl(217 45% 10%)',
                }}>
                  Back to Login
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </>
    );
  }

  if (isSuccess) {
    return (
      <>
        <SEO
          title="Password Reset Successful | net2coder"
          description="Your password has been reset successfully"
          noindex={true}
        />
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 6%) 100%)' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <Card className="border-0 shadow-2xl" style={{ background: 'hsl(217 45% 13% / 0.9)', backdropFilter: 'blur(12px)', borderColor: 'hsl(217 30% 25% / 0.5)' }}>
              <CardHeader className="text-center space-y-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="mx-auto h-16 w-16 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))', boxShadow: '0 8px 30px hsl(166 100% 70% / 0.3)' }}
                >
                  <CheckCircle2 className="h-8 w-8" style={{ color: 'hsl(217 45% 10%)' }} />
                </motion.div>
                <div>
                  <CardTitle style={{ color: 'hsl(210 40% 95%)' }}>Password Reset Successful!</CardTitle>
                  <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                    Your password has been updated. Redirecting to login...
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Reset Password | net2coder"
        description="Reset your admin password"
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
                <Lock className="h-8 w-8" style={{ color: 'hsl(217 45% 10%)' }} />
              </motion.div>
              <div>
                <CardTitle className="text-2xl font-bold tracking-tight" style={{ color: 'hsl(210 40% 95%)' }}>
                  Reset Password
                </CardTitle>
                <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                  Enter your new password below
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="pt-4">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: 'hsl(210 40% 85%)' }}>New Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'hsl(217 15% 45%)' }} />
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter new password"
                              autoComplete="new-password"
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
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: 'hsl(210 40% 85%)' }}>Confirm Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'hsl(217 15% 45%)' }} />
                            <Input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm new password"
                              autoComplete="new-password"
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
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                              style={{ color: 'hsl(217 15% 45%)' }}
                            >
                              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full h-12 font-semibold transition-all duration-300"
                    disabled={isLoading}
                    style={{
                      background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                      color: 'hsl(217 45% 10%)',
                    }}
                  >
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </Button>
                </form>
              </Form>
            </CardContent>

            <CardFooter className="flex flex-col gap-4 pt-2">
              <Link
                to="/admin/login"
                className="text-sm transition-colors hover:underline text-center"
                style={{ color: 'hsl(217 15% 55%)' }}
              >
                ← Back to login
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default ResetPassword;

