import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/healthcare';
import { Heart, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const LoginPage: React.FC = () => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('admin');
  const [error, setError] = useState('');

  // Patient fields
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [address, setAddress] = useState('');

  // Doctor fields
  const [specialization, setSpecialization] = useState('');
  const [department, setDepartment] = useState('');
  const [experience, setExperience] = useState('');
  const [qualification, setQualification] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [consultationFee, setConsultationFee] = useState('');

  // Function to clear all form fields
  const clearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setPhone('');
    setAge('');
    setGender('');
    setBloodGroup('');
    setAddress('');
    setSpecialization('');
    setDepartment('');
    setExperience('');
    setQualification('');
    setLicenseNumber('');
    setConsultationFee('');
    setError('');
  };

  // Clear form when component mounts (after logout)
  useEffect(() => {
    clearForm();
  }, []);

  // Toggle between login and register with form reset
  const toggleMode = () => {
    setIsLogin(!isLogin);
    clearForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (!isLogin && !name) {
      setError('Please enter your name');
      setLoading(false);
      return;
    }

    try {
      let success = false;

      if (isLogin) {
        success = await login(email, password, role);
      } else {
        let additionalData: any = { phone };

        if (role === 'patient') {
          if (!age || !gender || !bloodGroup || !address) {
            setError('Please fill in all patient information');
            setLoading(false);
            return;
          }
          additionalData = {
            ...additionalData,
            age: parseInt(age),
            gender,
            bloodGroup,
            address,
          };
        } else if (role === 'doctor') {
          if (!specialization || !department || !experience || !qualification || !licenseNumber || !consultationFee) {
            setError('Please fill in all doctor information');
            setLoading(false);
            return;
          }
          additionalData = {
            ...additionalData,
            specialization,
            department,
            experience: parseInt(experience),
            qualification,
            licenseNumber,
            consultationFee: parseInt(consultationFee),
          };
        }

        success = await register(name, email, password, role, additionalData);
      }

      if (!success) {
        if (isLogin) {
          setError('Login failed. Please check your email, password, and selected role.');
        } else {
          setError('Registration failed. Please try again.');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roles: { value: UserRole; label: string; desc: string }[] = [
    { value: 'admin', label: 'Admin', desc: 'Full system access' },
    { value: 'doctor', label: 'Doctor', desc: 'Patient & appointment management' },
    { value: 'patient', label: 'Patient', desc: 'Book appointments & view records' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="relative">
              <Heart className="h-16 w-16 text-white" fill="currentColor" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-5 w-5 rounded-full bg-purple-600" />
              </div>
            </div>
            <span className="text-5xl font-bold text-white">Healix</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Excellence in Medical Care
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Empowering healthcare professionals and patients with seamless digital solutions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center hover:bg-white/20 transition-all">
            <div className="text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-white/90">Expert Doctors</div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center hover:bg-white/20 transition-all">
            <div className="text-4xl font-bold text-white mb-2">10K+</div>
            <div className="text-white/90">Happy Patients</div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center hover:bg-white/20 transition-all">
            <div className="text-4xl font-bold text-white mb-2">24/7</div>
            <div className="text-white/90">Support Available</div>
          </div>
        </div>

        {/* Login/Register Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-600">
              {isLogin ? 'Sign in to access your dashboard' : 'Register to get started with Healix'}
            </p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {roles.map((r) => (
              <button
                key={r.value}
                onClick={() => setRole(r.value)}
                type="button"
                className={`p-4 rounded-xl border-2 text-center transition-all ${
                  role === r.value
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-gray-300 hover:border-primary/40 hover:bg-gray-50'
                }`}
              >
                <div className={`font-bold mb-1 ${role === r.value ? 'text-primary' : 'text-black'}`}>
                  {r.label}
                </div>
                <div className="text-xs text-gray-700 font-medium">{r.desc}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off" key={isLogin ? 'login' : 'register'}>
            {!isLogin && (
              <>
                <div>
                  <Label htmlFor="name" className="text-black font-bold">Full Name *</Label>
                  <div className="relative mt-2">
                    <Input 
                      id="name" 
                      placeholder="John Doe" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                      className="h-12 text-black font-medium"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone" className="text-black font-bold">Phone Number</Label>
                  <div className="relative mt-2">
                    <Input 
                      id="phone" 
                      placeholder="1234567890" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      className="h-12 text-black font-medium"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <Label htmlFor="email" className="text-black font-bold">Email *</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600" />
                <Input 
                  id="email" 
                  type="email" 
                  className="pl-11 h-12 text-black font-medium" 
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  autoComplete="off"
                  required 
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-black font-bold">Password *</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600" />
                <Input 
                  id="password" 
                  type="password" 
                  className="pl-11 h-12 text-black font-medium" 
                  placeholder="••••••••" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  autoComplete="new-password"
                  required 
                />
              </div>
            </div>

            {/* Patient-specific fields */}
            {!isLogin && role === 'patient' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="age" className="text-black font-bold">Age *</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      className="mt-2 h-12 text-black font-medium" 
                      placeholder="25" 
                      value={age} 
                      onChange={(e) => setAge(e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender" className="text-black font-bold">Gender *</Label>
                    <Select value={gender} onValueChange={setGender} required>
                      <SelectTrigger className="mt-2 h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="bloodGroup" className="text-black font-bold">Blood Group *</Label>
                  <Select value={bloodGroup} onValueChange={setBloodGroup} required>
                    <SelectTrigger className="mt-2 h-12">
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                        <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="address" className="text-black font-bold">Address *</Label>
                  <Input 
                    id="address" 
                    className="mt-2 h-12 text-black font-medium" 
                    placeholder="123 Main St, City, State" 
                    value={address} 
                    onChange={(e) => setAddress(e.target.value)} 
                    required 
                  />
                </div>
              </>
            )}

            {/* Doctor-specific fields */}
            {!isLogin && role === 'doctor' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="specialization" className="text-black font-bold">Specialization *</Label>
                    <Input 
                      id="specialization" 
                      className="mt-2 h-12 text-black font-medium" 
                      placeholder="Cardiology" 
                      value={specialization} 
                      onChange={(e) => setSpecialization(e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="department" className="text-black font-bold">Department *</Label>
                    <Input 
                      id="department" 
                      className="mt-2 h-12 text-black font-medium" 
                      placeholder="Cardiology" 
                      value={department} 
                      onChange={(e) => setDepartment(e.target.value)} 
                      required 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="experience" className="text-black font-bold">Experience (years) *</Label>
                    <Input 
                      id="experience" 
                      type="number" 
                      className="mt-2 h-12 text-black font-medium" 
                      placeholder="10" 
                      value={experience} 
                      onChange={(e) => setExperience(e.target.value)} 
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="consultationFee" className="text-black font-bold">Consultation Fee *</Label>
                    <Input 
                      id="consultationFee" 
                      type="number" 
                      className="mt-2 h-12 text-black font-medium" 
                      placeholder="500" 
                      value={consultationFee} 
                      onChange={(e) => setConsultationFee(e.target.value)} 
                      required 
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="qualification" className="text-black font-bold">Qualification *</Label>
                  <Input 
                    id="qualification" 
                    className="mt-2 h-12 text-black font-medium" 
                    placeholder="MD, FACC" 
                    value={qualification} 
                    onChange={(e) => setQualification(e.target.value)} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="licenseNumber" className="text-black font-bold">License Number *</Label>
                  <Input 
                    id="licenseNumber" 
                    className="mt-2 h-12 text-black font-medium" 
                    placeholder="DOC123456" 
                    value={licenseNumber} 
                    onChange={(e) => setLicenseNumber(e.target.value)} 
                    required 
                  />
                </div>
              </>
            )}

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold gap-2 bg-primary hover:bg-primary/90 shadow-lg" 
              disabled={loading}
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-700 font-medium">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button 
                onClick={toggleMode} 
                className="text-primary font-bold hover:underline" 
                type="button"
              >
                {isLogin ? 'Register' : 'Sign In'}
              </button>
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center gap-8 text-sm text-gray-700 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Trusted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
