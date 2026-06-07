"use client"; 

import React, { useState } from 'react';
import { supabase } from '../../lib/page'; 
import { useRouter } from 'next/navigation';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const router = useRouter();

  // 2. الدالة السحرية الموحدة لتحديث أي حقل عند الـ onChange
  const handleChange = (e) => {
    const { name, value } = e.target; // قراءة اسم الحقل وقيمته الحالية
    setFormData({
      ...formData,  
      [name]: value  
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      alert("خطأ: " + error.message);
    } else {
      // بما أننا ألغينا تأكيد الإيميل، الـ session سيكون موجوداً ومعه التوكن مخزن تلقائياً!
      alert("تم تسجيل الدخول بنجاح! جاري تحويلك للصفحة الرئيسية...");
            router.push('/'); 
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h1>Login Page</h1>

      {/* استخدام وسم form إجباري لكي يعمل الـ submit */}
      <form onSubmit={handleSubmit}>
        
        {/* حقل الإيميل */}
        <div className="mb-3">
          <label htmlFor="emailField" className="form-label">Email</label>
          <input 
            type="email" 
            id="emailField" 
            name="email" // الـ name يجب أن يطابق تماماً المفتاح في الـ State
            className="form-control" 
            value={formData.email}
            onChange={handleChange} // تمرير الدالة الموحدة
            required 
          />
          <div className="form-text">Your email must be a valid email address.</div>
        </div>


        {/* حقل الباسورد */}
        <div className="mb-3">
          <label htmlFor="passwordField" className="form-label">Password</label>
          <input 
            type="password" 
            id="passwordField" 
            name="password" // الـ name يطابق المفتاح في الـ State
            className="form-control" 
            value={formData.password}
            onChange={handleChange} // تمرير الدالة الموحدة
            required 
          />
          <div className="form-text">Your password must be 8-20 characters long.</div>
        </div>

        <div className="col-12">
          <button className="btn btn-primary mt-2 w-100" type="submit">Submit form</button>
        </div>
      </form>

      <p className="mt-3">Already have an account? <a href="/Register">Register</a></p>
    </div>
  );
}