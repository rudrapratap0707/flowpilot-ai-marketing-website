import React, { useState } from 'react';
import { Mail, User, Building, Users, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    teamSize: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Work Email is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid work email address.';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company Name is required.';
    }

    if (!formData.teamSize) {
      newErrors.teamSize = 'Please select your team size.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a message explaining your workflow goals.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please explain in a bit more detail (at least 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for that field as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request delay
    await new Promise(r => setTimeout(r, 1200));
    
    setSubmittedName(formData.fullName);
    setSubmittedEmail(formData.email);
    setIsSuccess(true);
    setIsSubmitting(false);

    // Reset form data
    setFormData({
      fullName: '',
      email: '',
      companyName: '',
      teamSize: '',
      message: ''
    });
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 p-8 md:p-12 rounded-3xl text-center shadow-sm max-w-xl mx-auto my-6 animate-fade-in text-left">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-green-200">
          <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Request Received Successfully!</h3>
        <p className="text-slate-650 text-base leading-relaxed mb-8 text-center">
          Thank you, <strong className="text-slate-900">{submittedName}</strong>. Your pipeline request has been logged. A FlowPilot solutions engineer will email you at <strong className="text-slate-900">{submittedEmail}</strong> within 2 hours.
        </p>
        <div className="text-center">
          <Button
            onClick={() => setIsSuccess(false)}
            variant="outline"
            className="border-green-300 text-green-700 hover:bg-green-100/50 rounded-xl px-6 py-2.5 font-bold"
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 p-8 md:p-10 rounded-3xl shadow-sm text-left max-w-xl mx-auto space-y-5"
      noValidate
    >
      {/* Name Input */}
      <div className="space-y-1.5">
        <label htmlFor="fullName" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Full Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <User className="w-5 h-5" />
          </div>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full pl-11 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:ring-offset-1 transition-all ${
              errors.fullName ? 'border-red-400 ring-2 ring-red-400/10 focus:ring-red-400 focus:border-red-400' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
        </div>
        {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>}
      </div>

      {/* Email Input */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Work Email
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Mail className="w-5 h-5" />
          </div>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className={`w-full pl-11 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:ring-offset-1 transition-all ${
              errors.email ? 'border-red-400 ring-2 ring-red-400/10 focus:ring-red-400 focus:border-red-400' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
        </div>
        {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
      </div>

      {/* Company Name */}
      <div className="space-y-1.5">
        <label htmlFor="companyName" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Company Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Building className="w-5 h-5" />
          </div>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Acme Corp"
            className={`w-full pl-11 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:ring-offset-1 transition-all ${
              errors.companyName ? 'border-red-400 ring-2 ring-red-400/10 focus:ring-red-400 focus:border-red-400' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
        </div>
        {errors.companyName && <p className="text-xs text-red-500 font-medium">{errors.companyName}</p>}
      </div>

      {/* Team Size Dropdown */}
      <div className="space-y-1.5">
        <label htmlFor="teamSize" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Team Size
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Users className="w-5 h-5" />
          </div>
          <select
            id="teamSize"
            name="teamSize"
            value={formData.teamSize}
            onChange={handleChange}
            className={`w-full pl-11 pr-4 py-3 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-450 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:ring-offset-1 transition-all appearance-none cursor-pointer ${
              errors.teamSize ? 'border-red-400 ring-2 ring-red-400/10 focus:ring-red-400' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          >
            <option value="" disabled>Select team size</option>
            <option value="1-10">1 to 10 members</option>
            <option value="11-50">11 to 50 members</option>
            <option value="51-200">51 to 200 members</option>
            <option value="201+">201+ members</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
            {/* Custom dropdown arrow if needed, otherwise browser arrow is fine */}
          </div>
        </div>
        {errors.teamSize && <p className="text-xs text-red-500 font-medium">{errors.teamSize}</p>}
      </div>

      {/* Message textarea */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          How can we help?
        </label>
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
            <MessageSquare className="w-5 h-5" />
          </div>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about the platforms you want to sync..."
            className={`w-full pl-11 pr-4 py-3.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-450 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:ring-offset-1 transition-all resize-y min-h-[100px] ${
              errors.message ? 'border-red-400 ring-2 ring-red-400/10 focus:ring-red-400' : 'border-slate-200/80 hover:border-slate-300'
            }`}
          />
        </div>
        {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 py-3.5 font-bold shadow-md rounded-xl"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <Send className="w-4.5 h-4.5" />
              <span>Send Request</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
