import React, { useState, useEffect, useRef } from 'react';

// URL ของ Backend API
const API_URL = '/api';

// รายการประเภท Set Dressing
const SET_TYPES = [
  "Set ทำแผล (Dressing Set)",
  "Set เย็บแผล (Suture Set)",
  "Set ตัดไหม (Stitch Off Set)",
  "Set สายสวนปัสสาวะ (Foley Cath Set)",
  "Set ล้างตา (Eye Irrigation Set)"
];

// --- ชุดไอคอน (Inline SVGs) ---
const Icons = {
  Package: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>),
  Hospital: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>),
  User: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>),
  UserCircle: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>),
  Lock: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>),
  Send: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>),
  TrendingUp: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>),
  Edit: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>),
  RotateCcw: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>),
  CheckCircle: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>),
  LogOut: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>),
  Plus: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>),
  Trash2: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>),
  AlertTriangle: ({ size = 24, className = "" }) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>)
};

// Helper Functions
const addDays = (dateString, days) => {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

const getDaysDiff = (targetDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);
  const diffTime = target - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  
  // States สำหรับหน้า Login
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [records, setRecords] = useState([]);
  const [dispatchForm, setDispatchForm] = useState({
      hospital: "รพ.สต. วังใหญ่",
      productionDate: new Date().toISOString().split('T')[0],
      items: [{ id: 1, name: SET_TYPES[0], qty: 1 }]
  });

  const [isLoading, setIsLoading] = useState(false);
  const alertedRecords = useRef(new Set());

  // ฟังก์ชันยิง API ไปหา Backend เพื่อส่ง Telegram Notification
  const sendNotification = async (message) => {
    try {
      await fetch(`${API_URL}/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      console.log("ส่งคำสั่งแจ้งเตือน Telegram:", message);
    } catch (error) {
      console.error("Telegram Notification Error:", error);
    }
  };

  const fetchRecords = async () => {
    if (!currentUser) return;
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        role: currentUser.role,
        hospital_name: currentUser.hospital_name || currentUser.hospital || ''
      });
      
      const response = await fetch(`${API_URL}/sets?${queryParams}`);
      if (!response.ok) throw new Error('เกิดข้อผิดพลาดในการดึงข้อมูล');
      const data = await response.json();
      setRecords(data);
    } catch (error) {
      console.error("Fetch Error:", error);
      alert(`ไม่สามารถเชื่อมต่อฐานข้อมูลได้ กรุณาตรวจสอบว่า Backend Server รันอยู่ที่ ${API_URL} หรือไม่`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) fetchRecords();
  }, [currentUser]);

  // ระบบแจ้งเตือนอัตโนมัติเมื่อข้อมูลโหลดมา
  useEffect(() => {
    if (!currentUser || records.length === 0) return;
    const checkAlerts = () => {
      records.forEach(rec => {
        if (rec.status === 'active') {
          const daysLeft = getDaysDiff(rec.expiry_date);
          const remain = rec.quantity_sent - rec.quantity_used;
          
          if (daysLeft <= 2 && daysLeft >= 0 && remain > 0) {
            // เช็คว่า Lot นี้เคยแจ้งเตือนไปแล้วหรือยัง เพื่อป้องกันการแจ้งเตือนซ้ำซ้อน
            if (!alertedRecords.current.has(rec.id)) {
               const alertMsg = `⚠️ ระบบแจ้งเตือนอัตโนมัติ:\nSet Dressing ของ ${rec.hospital_name}\n(Lot: ${rec.production_date})\nกำลังจะหมดอายุในอีก ${daysLeft} วัน!\nคงเหลือที่ยังไม่ได้ใช้: ${remain} เซ็ต\n📌 โปรดพิจารณานำส่งคืน`;
               sendNotification(alertMsg);
               alertedRecords.current.add(rec.id);
            }
          }
        }
      });
    };
    checkAlerts();
  }, [records, currentUser]);

  const handleLoginSubmit = async (e) => {
      e.preventDefault();
      setLoginError('');
      setIsLoggingIn(true);
      
      try {
          const res = await fetch(`${API_URL}/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(loginForm)
          });
          const data = await res.json();
          
          if (res.ok) {
              setCurrentUser(data.user);
              setLoginForm({ username: '', password: '' });
          } else {
              setLoginError(data.error || 'ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง');
          }
      } catch (error) {
          setLoginError(`ไม่สามารถเชื่อมต่อฐานข้อมูลได้ (โปรดตรวจสอบว่า Backend รันอยู่)`);
      } finally {
          setIsLoggingIn(false);
      }
  };
  
  const handleLogout = () => setCurrentUser(null);

  const handleAddItem = () => {
      const newItemId = dispatchForm.items.length > 0 ? Math.max(...dispatchForm.items.map(i => i.id)) + 1 : 1;
      setDispatchForm(prev => ({
          ...prev, items: [...prev.items, { id: newItemId, name: SET_TYPES[0], qty: 1 }]
      }));
  };

  const handleRemoveItem = (id) => {
      setDispatchForm(prev => ({
          ...prev, items: prev.items.filter(item => item.id !== id)
      }));
  };

  const handleItemChange = (id, field, value) => {
      setDispatchForm(prev => ({
          ...prev, items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
      }));
  };

  const handleDispatch = async (e) => {
    e.preventDefault();
    if (dispatchForm.items.length === 0) return alert("กรุณาเพิ่มรายการ Set Dressing อย่างน้อย 1 รายการ");

    const expDate = addDays(dispatchForm.productionDate, 6);
    const totalQuantity = dispatchForm.items.reduce((sum, item) => sum + parseInt(item.qty || 0), 0);

    const payload = {
        hospital_name: dispatchForm.hospital,
        items: dispatchForm.items,
        quantity_sent: totalQuantity,
        production_date: dispatchForm.productionDate,
        expiry_date: expDate
    };

    try {
        const response = await fetch(`${API_URL}/sets/dispatch`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        });

        if (response.ok) {
            fetchRecords();
            setDispatchForm(prev => ({ ...prev, items: [{ id: 1, name: SET_TYPES[0], qty: 1 }] }));
            alert(`✅ บันทึกจ่ายออกเรียบร้อยแล้ว!`);
            sendNotification(`📦 [จ่ายกลาง] ส่ง Set ไปที่ ${payload.hospital_name}\nจำนวน: ${totalQuantity} เซ็ต\nผลิต: ${payload.production_date}\nหมดอายุ: ${expDate}`);
        } else alert('เกิดข้อผิดพลาดในการบันทึก');
    } catch (error) {
        console.error("Dispatch Error:", error);
    }
  };

  const handleUpdateStatus = async (id, status, hospital, remainingQty) => {
     try {
         const response = await fetch(`${API_URL}/sets/${id}/status`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status })
         });
         
         if (response.ok) {
             fetchRecords();
             if (status === 'returned') {
                 sendNotification(`✅ [จ่ายกลาง] ได้รับคืนของจาก ${hospital} เรียบร้อยแล้ว (จำนวน ${remainingQty} เซ็ต)`);
             } else if (status === 'returning') {
                 sendNotification(`🚨 [${hospital}] แจ้งนำส่งคืน Set ใกล้หมดอายุ กลับจ่ายกลาง (จำนวน ${remainingQty} เซ็ต)`);
             }
         }
     } catch (error) {
         console.error("Status Update Error:", error);
     }
  };

  const handleUseSet = async (e, id, currentUsed, totalSent) => {
    e.preventDefault();
    const useQty = parseInt(e.target.useQty.value);
    if (!useQty || useQty <= 0) return;

    const newUsed = currentUsed + useQty;
    const finalUsed = newUsed <= totalSent ? newUsed : totalSent;
    const newRemain = totalSent - finalUsed;

    try {
         const response = await fetch(`${API_URL}/sets/${id}/use`, {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ quantity_used: finalUsed })
         });
         
         if (response.ok) {
             fetchRecords();
             e.target.reset();
             sendNotification(`📝 [${currentUser.hospital_name || currentUser.hospital}] เบิกใช้ Set จำนวน ${useQty} เซ็ต (ยอดคงเหลือในคลังย่อย: ${newRemain})`);
         }
     } catch (error) {
         console.error("Use Set Error:", error);
     }
  };

  const StatusBadge = ({ status, daysLeft }) => {
    if (status === 'returned') return <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium border border-gray-200">รับคืนแล้ว</span>;
    if (status === 'returning') return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium animate-pulse border border-blue-200">กำลังส่งคืน</span>;
    
    if (daysLeft < 0) return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium border border-red-200">หมดอายุแล้ว</span>;
    if (daysLeft <= 2) return <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium flex items-center gap-1 border border-orange-200"><Icons.AlertTriangle size={12}/> ใกล้หมดอายุ ({daysLeft} วัน)</span>;
    return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium border border-emerald-200">ปกติ ({daysLeft} วัน)</span>;
  };

  // --- หน้าจอ Login ---
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#f0f4f8] flex items-center justify-center p-4 font-sans text-slate-800">
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-5/12 bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-white flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
            
            <Icons.Package size={80} className="mb-6 drop-shadow-md" />
            <h1 className="text-3xl font-bold mb-2 tracking-wide">Set Dressing</h1>
            <h2 className="text-lg opacity-90 mb-6 font-light">Management System</h2>
            <div className="w-12 h-1 bg-blue-400 rounded mb-6"></div>
            <p className="text-blue-100 text-sm leading-relaxed">
              ระบบบริหารจัดการคลังจ่ายกลางและ รพ.สต. <br/> แจ้งเตือนวันหมดอายุอัตโนมัติ (รองรับ Telegram)
            </p>
          </div>
          
          <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-800">เข้าสู่ระบบ</h3>
              <p className="text-slate-500 text-sm mt-2">กรุณากรอกข้อมูลเพื่อเข้าใช้งานระบบ</p>
            </div>
            
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">ชื่อผู้ใช้งาน (Username)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icons.UserCircle size={18} className="text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    required
                    className="bg-white text-slate-800 block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                    placeholder="เช่น admin, wangyai"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">รหัสผ่าน (Password)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icons.Lock size={18} className="text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    required
                    className="bg-white text-slate-800 block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {loginError && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-start gap-2 border border-red-100">
                  <Icons.AlertTriangle size={16} className="mt-0.5 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoggingIn}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2 mt-4"
              >
                {isLoggingIn ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ'}
              </button>
            </form>

            <div className="mt-10 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">📋 ข้อมูลสำหรับทดสอบ (Demo Accounts)</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="block text-xs text-blue-600 font-bold mb-1">จ่ายกลาง (CSSD)</span>
                  <span className="text-slate-600">User: <strong className="text-slate-800">admin</strong></span><br/>
                  <span className="text-slate-600">Pass: <strong className="text-slate-800">1234</strong></span>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="block text-xs text-emerald-600 font-bold mb-1">รพ.สต. วังใหญ่</span>
                  <span className="text-slate-600">User: <strong className="text-slate-800">wangyai</strong></span><br/>
                  <span className="text-slate-600">Pass: <strong className="text-slate-800">1234</strong></span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // --- หน้าจอ Main App (หลังจาก Login) ---
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${currentUser.role === 'cssd' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
               <Icons.Package size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">ระบบบริหาร Set Dressing</h1>
              <p className="text-sm text-slate-500">
                {currentUser.role === 'cssd' ? 'มุมมอง: จ่ายกลาง (CSSD)' : `มุมมอง: ${currentUser.hospital_name || currentUser.hospital}`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             {isLoading && <span className="text-sm text-blue-500 animate-pulse">กำลังโหลดข้อมูล...</span>}
            <div className="flex items-center gap-2 text-sm font-medium bg-slate-100 px-3 py-1.5 rounded-full text-slate-700">
              <Icons.User size={16} className={currentUser.role === 'cssd' ? 'text-blue-600' : 'text-emerald-600'} />
              {currentUser.role === 'cssd' ? 'Admin จ่ายกลาง' : `เจ้าหน้าที่ ${currentUser.hospital_name || currentUser.hospital}`}
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-1 text-slate-500 hover:text-red-600 transition-colors text-sm font-medium"
            >
              <Icons.LogOut size={18} /> ออกจากระบบ
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6 relative">
          
          {/* --- VIEW: CSSD (จ่ายกลาง) --- */}
          {currentUser.role === 'cssd' && (
            <div className="space-y-6">
              
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Icons.Send size={20} className="text-blue-500" /> บันทึกการจ่าย Set Dressing ให้ รพ.สต.
                </h2>
                
                <form onSubmit={handleDispatch} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">หน่วยงาน รพ.สต. ปลายทาง</label>
                      <select 
                        value={dispatchForm.hospital}
                        onChange={(e) => setDispatchForm({...dispatchForm, hospital: e.target.value})}
                        className="w-full border-slate-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border bg-white text-slate-800"
                      >
                        <option value="รพ.สต. วังใหญ่">รพ.สต. วังใหญ่</option>
                        <option value="รพ.สต. ท่าม่วง">รพ.สต. ท่าม่วง</option>
                        <option value="รพ.สต. ลำไพล">รพ.สต. ลำไพล</option>
                        <option value="รพ.สต. สะกอม">รพ.สต. สะกอม</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">วันที่ผลิต (Lot Date)</label>
                      <input 
                        type="date" 
                        value={dispatchForm.productionDate}
                        onChange={(e) => setDispatchForm({...dispatchForm, productionDate: e.target.value})}
                        required 
                        onClick={(e) => e.target.showPicker && e.target.showPicker()}
                        style={{ colorScheme: 'light' }}
                        className="w-full border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-2 border bg-white text-slate-800 cursor-pointer" 
                      />
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                      <div className="flex justify-between items-center mb-3">
                          <label className="block text-sm font-bold text-slate-800">รายการ Set ที่จ่ายใน Lot นี้</label>
                          <button type="button" onClick={handleAddItem} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                              <Icons.Plus size={16} /> เพิ่มรายการ
                          </button>
                      </div>
                      
                      <div className="space-y-3">
                          {dispatchForm.items.map((item, index) => (
                              <div key={item.id} className="flex items-center gap-3 bg-white p-2 border border-slate-200 rounded-md shadow-sm">
                                  <span className="text-slate-400 font-medium w-6 text-center">{index + 1}.</span>
                                  <select 
                                      value={item.name}
                                      onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                                      className="flex-1 border-slate-300 rounded-md p-1.5 text-sm border focus:ring-blue-500 bg-white text-slate-800"
                                  >
                                      {SET_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                  </select>
                                  <div className="flex items-center gap-2">
                                      <span className="text-sm text-slate-600">จำนวน:</span>
                                      <input 
                                          type="number" 
                                          min="1" 
                                          value={item.qty}
                                          onChange={(e) => handleItemChange(item.id, 'qty', parseInt(e.target.value))}
                                          className="w-20 border-slate-300 rounded-md p-1.5 text-sm border focus:ring-blue-500 bg-white text-slate-800" 
                                      />
                                      <span className="text-sm text-slate-600">เซ็ต</span>
                                  </div>
                                  {dispatchForm.items.length > 1 && (
                                      <button type="button" onClick={() => handleRemoveItem(item.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-md">
                                          <Icons.Trash2 size={16} />
                                      </button>
                                  )}
                              </div>
                          ))}
                      </div>
                      <div className="mt-3 text-right text-sm font-medium text-slate-700">
                          ยอดรวมทั้งหมด: {dispatchForm.items.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0)} เซ็ต
                      </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2">
                      <Icons.Send size={18} /> บันทึกจ่ายออก (Save to Database)
                    </button>
                  </div>
                </form>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Icons.TrendingUp size={20} className="text-slate-500" /> สถานะยอดคงเหลือคลังย่อย รพ.สต.
                  </h2>
                  <button onClick={fetchRecords} className="text-sm text-blue-600 hover:underline">รีเฟรชข้อมูล</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3 font-medium">รพ.สต.</th>
                        <th className="px-4 py-3 font-medium w-1/4">รายการ (Lot Date)</th>
                        <th className="px-4 py-3 font-medium text-center bg-blue-50/50">รับไปทั้งหมด</th>
                        <th className="px-4 py-3 font-medium text-center bg-emerald-50/50">เบิกใช้ไปแล้ว</th>
                        <th className="px-4 py-3 font-medium text-center bg-orange-50/50">คงเหลือปัจจุบัน</th>
                        <th className="px-4 py-3 font-medium">วันหมดอายุ</th>
                        <th className="px-4 py-3 font-medium">สถานะ</th>
                        <th className="px-4 py-3 font-medium">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {records.map(rec => {
                        const daysLeft = getDaysDiff(rec.expiry_date);
                        const isReturning = rec.status === 'returning';
                        const remain = rec.quantity_sent - rec.quantity_used;
                        
                        return (
                          <tr key={rec.id} className={`hover:bg-slate-50 transition-colors ${isReturning ? 'bg-blue-50/50' : ''}`}>
                            <td className="px-4 py-3 font-medium text-slate-800">{rec.hospital_name}</td>
                            <td className="px-4 py-3 text-slate-600 text-xs">
                                <div className="font-medium text-slate-700">ผลิต: {rec.production_date}</div>
                                {rec.items && rec.items.length > 0 ? (
                                    <ul className="mt-1 pl-3 list-disc text-slate-500 space-y-0.5">
                                        {rec.items.map((it, idx) => (
                                            <li key={idx}>{it.name} <span className="text-blue-600">({it.qty})</span></li>
                                        ))}
                                    </ul>
                                ) : <span className="text-slate-400 mt-1 block">Set รวม</span>}
                            </td>
                            <td className="px-4 py-3 text-center text-slate-800 font-medium bg-blue-50/20">{rec.quantity_sent}</td>
                            <td className="px-4 py-3 text-center text-emerald-600 font-medium bg-emerald-50/20">{rec.quantity_used}</td>
                            <td className="px-4 py-3 text-center font-bold text-orange-600 bg-orange-50/20 text-lg">{remain}</td>
                            <td className="px-4 py-3 text-slate-600">{rec.expiry_date}</td>
                            <td className="px-4 py-3">
                              <StatusBadge status={rec.status} daysLeft={daysLeft} />
                            </td>
                            <td className="px-4 py-3">
                              {isReturning && (
                                <button 
                                  onClick={() => handleUpdateStatus(rec.id, 'returned', rec.hospital_name, remain)}
                                  className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-md text-xs font-bold transition-colors shadow-sm"
                                >
                                  <Icons.CheckCircle size={14} /> รับคืน (ติดป้ายแดง)
                                </button>
                              )}
                              {rec.status === 'returned' && <span className="text-xs text-slate-400">นำเข้าใช้เร่งด่วน</span>}
                              {rec.status === 'active' && <span className="text-xs text-slate-400">-</span>}
                            </td>
                          </tr>
                        );
                      })}
                      {records.length === 0 && <tr><td colSpan="8" className="text-center py-8 text-slate-400">ยังไม่มีข้อมูลในระบบ</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* --- VIEW: รพ.สต. --- */}
          {currentUser.role === 'rpst' && (
            <div className="space-y-6">
              
              <div className="bg-white rounded-xl border border-emerald-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-emerald-100 bg-emerald-50/80 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                    <Icons.Package size={20} /> คลังย่อย Set Dressing ของ {currentUser.hospital_name || currentUser.hospital}
                  </h2>
                  <button onClick={fetchRecords} className="text-sm text-emerald-600 hover:underline font-medium">รีเฟรชข้อมูล</button>
                </div>
                <div className="p-5 bg-slate-50/50 min-h-[400px]">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {records.map(rec => {
                      const daysLeft = getDaysDiff(rec.expiry_date);
                      const isWarning = daysLeft <= 2 && daysLeft >= 0;
                      const remain = rec.quantity_sent - rec.quantity_used;
                      
                      return (
                        <div key={rec.id} className={`border rounded-2xl p-5 relative shadow-sm transition-all bg-white ${
                          rec.status === 'returned' ? 'border-slate-200 opacity-60' :
                          isWarning ? 'border-orange-300 shadow-orange-100/50' : 
                          daysLeft < 0 ? 'border-red-300 shadow-red-100/50' : 'border-slate-200 hover:shadow-md'
                        }`}>
                          <div className="absolute top-4 right-4">
                            <StatusBadge status={rec.status} daysLeft={daysLeft} />
                          </div>
                          
                          <div className="mb-4 pr-24">
                            <h3 className="font-bold text-slate-800 text-lg mb-1 border-b border-slate-100 pb-2">Lot ผลิต: {rec.production_date}</h3>
                            <div className="mt-3 text-sm text-slate-600">
                                {rec.items && rec.items.length > 0 && (
                                     <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 mb-3">
                                         <p className="text-xs font-semibold text-slate-500 mb-1.5">รายการใน Lot นี้:</p>
                                         <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                                             {rec.items.map((it, idx) => (
                                                 <li key={idx}>{it.name} <span className="font-bold text-blue-600">({it.qty})</span></li>
                                             ))}
                                         </ul>
                                     </div>
                                )}
                                <div className="flex items-center gap-2">
                                  <span className="text-slate-500 text-xs">วันหมดอายุ:</span>
                                  <span className={`font-bold ${isWarning ? 'text-orange-600' : daysLeft < 0 ? 'text-red-600' : 'text-slate-800'}`}>
                                    {rec.expiry_date}
                                  </span>
                                </div>
                            </div>
                          </div>

                          <div className="flex justify-between items-center bg-slate-50 border border-slate-100 shadow-inner p-3.5 rounded-xl mb-5">
                            <div className="text-center w-1/3">
                              <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1 font-semibold">รับมา</p>
                              <p className="font-bold text-xl text-slate-700">{rec.quantity_sent}</p>
                            </div>
                            <div className="w-px h-8 bg-slate-200"></div>
                            <div className="text-center w-1/3">
                              <p className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold mb-1">ใช้ไป</p>
                              <p className="font-bold text-xl text-emerald-600">{rec.quantity_used}</p>
                            </div>
                            <div className="w-px h-8 bg-slate-200"></div>
                            <div className="text-center w-1/3">
                              <p className="text-[10px] uppercase tracking-wider text-orange-600 font-bold mb-1">คงเหลือ</p>
                              <p className="font-bold text-2xl text-orange-600">{remain}</p>
                            </div>
                          </div>

                          {/* เมนูเบิกใช้งาน */}
                          {rec.status === 'active' && remain > 0 && (
                            <div className="border border-emerald-100 bg-emerald-50/50 rounded-xl p-3.5 mb-4">
                              <label className="block text-sm font-bold text-emerald-800 mb-2 flex items-center gap-1.5">
                                <Icons.Edit size={16} /> เบิกเพื่อนำไปใช้งาน
                              </label>
                              <form onSubmit={(e) => handleUseSet(e, rec.id, rec.quantity_used, rec.quantity_sent)} className="flex gap-2">
                                <input 
                                  type="number" 
                                  name="useQty"
                                  min="1" 
                                  max={remain}
                                  required
                                  placeholder="ระบุจำนวนเซ็ต"
                                  className="w-full border-emerald-200 rounded-lg p-2 text-sm border focus:ring-emerald-500 focus:border-emerald-500 bg-white text-slate-800 shadow-sm"
                                />
                                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shadow-sm">
                                  เบิกใช้
                                </button>
                              </form>
                            </div>
                          )}

                          {/* ปุ่มส่งคืน */}
                          {rec.status === 'active' && (isWarning || daysLeft < 0) && remain > 0 && (
                            <button 
                              onClick={() => handleUpdateStatus(rec.id, 'returning', rec.hospital_name, remain)}
                              className="w-full bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md"
                            >
                              <Icons.RotateCcw size={18} /> แจ้งส่งคืน {remain} เซ็ต ไป CSSD ทันที
                            </button>
                          )}
                          
                          {rec.status === 'returning' && (
                            <div className="text-center text-sm text-blue-700 font-medium bg-blue-50 p-3.5 rounded-xl border border-blue-200 flex items-center justify-center gap-2">
                              <Icons.RotateCcw size={16} className="animate-spin" /> แจ้งเรื่องส่งคืนกลับ CSSD แล้ว
                            </div>
                          )}
                           {rec.status === 'returned' && (
                            <div className="text-center text-sm text-slate-500 font-medium bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-center gap-2">
                              <Icons.CheckCircle size={16} className="text-emerald-500" /> ส่งคืนถึง CSSD เรียบร้อยแล้ว
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {records.length === 0 && (
                      <div className="col-span-full flex flex-col items-center justify-center py-16 text-slate-400">
                        <Icons.Package size={64} className="mb-4 opacity-20 text-slate-400" />
                        <p className="text-lg font-medium">ไม่มีรายการ Set Dressing ในคลังย่อยของคุณขณะนี้</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}