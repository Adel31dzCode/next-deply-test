"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../lib/page';

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // دالة تفحص التوكن المخزن تلقائياً في المتصفح وتجلب بيانات المستخدم
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      console.log("بيانات المستخدم:", user); // تحقق من البيانات في الكونسول
      setLoading(false);
    }
    
    checkUser();
  }, []);

  if (loading) return <div className="container mt-5">جاري التحقق من التوكن...</div>;

  return (
    <div className="container mt-5 text-center">
      {user ? (
        // في حال كان المستخدم مسجلاً (التوكن موجود وصحيح)
        <div className="card p-5 bg-success text-white shadow">
          <h2>حالة الحساب: متصل ومسجل بنجاح ✅</h2>
          <p className="mt-3">أهلاً بك مجدداً: {user.user_metadata.display_name || user.email}</p>
          <button 
            className="btn btn-danger mt-3" 
            onClick={async () => {
              await supabase.auth.signOut(); // دالة تسجيل الخروج (تمسح التوكن تلقائياً)
              window.location.reload(); // إعادة تحميل الصفحة لتحديث الحالة
            }}
          >
            تسجيل الخروج
          </button>
        </div>
      ) : (
        // في حال كان المستخدم غير مسجل
        <div className="card p-5 bg-light shadow">
          <h2>حالة الحساب: غير مسجل دخول ❌</h2>
          <p className="text-muted">يرجى تسجيل الدخول أو إنشاء حساب لتتمكن من رؤية مهامك.</p>
          <div className="mt-4">
            <a href="/Register" className="btn btn-primary me-2">إنشاء حساب جديد</a>
            <a href="/Login" className="btn btn-outline-primary">تسجيل الدخول</a>
          </div>
        </div>
      )}
    </div>
  );
}