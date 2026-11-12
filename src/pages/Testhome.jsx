import React, { useState } from 'react';
import { User, Lock, Mail } from 'lucide-react';

export default function AuthForm() {
  // Tracking your active class flag natively with React state
  const [isActive, setIsActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#e2e2e2] to-[#c9d6ff] font-['Poppins'] text-slate-800 antialiased p-4">
      
      {/* 
        .container 
        Tracks your custom 850x550 desktop bounds & switches to full screen responsive constraints 
      */}
      <div className={`relative w-full max-w-[850px] h-[550px] bg-white max-sm:h-[calc(100vh-40px)] rounded-[30px] shadow-[0_0_30px_rgba(0,0,0,0.2)] overflow-hidden m-5 transition-all duration-300`}>
        
        {/* =========================================================================
            1. LOGIN FORM PANEL
           ========================================================================= */}
        <div 
          className={`absolute right-0 w-1/2 h-full bg-white flex items-center text-center p-10 max-sm:p-5 max-sm:bottom-0 max-sm:w-full max-sm:height-[70%] z-[1] transition-all duration-[600ms] ease-in-out delay-[1200ms] max-sm:delay-0
            ${isActive 
              ? 'right-1/2 max-sm:right-0 max-sm:bottom-[30%]' 
              : 'right-0'
            }`}
        >
          <form onSubmit={handleSubmit} className="w-full max-w-[320px] mx-auto flex flex-col items-center">
            <h1 className="text-[36px] font-bold text-[#333] tracking-tight mb-2 -mt-2">Login</h1>
            
            <div className="relative w-full my-[30px]">
              <input 
                type="text" 
                placeholder="Username" 
                required 
                className="w-full py-[13px] pl-5 pr-[50px] bg-[#eee] rounded-handle rounded-lg border-none outline-none text-base text-[#333] font-medium placeholder-[#888] font-normal"
              />
              <User className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <div className="relative w-full mb-[15px]">
              <input 
                type="password" 
                placeholder="Password" 
                required 
                className="w-full py-[13px] pl-5 pr-[50px] bg-[#eee] rounded-lg border-none outline-none text-base text-[#333] font-medium placeholder-[#888] font-normal"
              />
              <Lock className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <div className="w-full text-right -mt-1 mb-[15px]">
              <a href="#" className="text-[14.5px] text-[#333] hover:underline">Forgot Password?</a>
            </div>

            <button type="submit" className="w-full h-12 bg-[#7494ec] rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.1)] border-none text-white font-semibold text-base cursor-pointer hover:bg-[#6383db] active:scale-[0.99] transition-all">
              Login
            </button>

            <p className="text-[14.5px] text-[#333] my-[15px]">or login with social platforms</p>
            
            <div className="flex justify-center">
              <SocialButton href="#">G</SocialButton>
              <SocialButton href="#">F</SocialButton>
              <SocialButton href="#">Git</SocialButton>
              <SocialButton href="#">In</SocialButton>
            </div>
          </form>
        </div>

        {/* =========================================================================
            2. REGISTRATION FORM PANEL
           ========================================================================= */}
        <div 
          className={`absolute right-0 w-1/2 h-full bg-white flex items-center text-center p-10 max-sm:p-5 max-sm:bottom-0 max-sm:w-full max-sm:height-[70%] z-[1] transition-all duration-[600ms] ease-in-out delay-[1200ms] max-sm:delay-0
            ${isActive 
              ? 'right-1/2 max-sm:right-0 max-sm:bottom-[30%] visible' 
              : 'right-0 invisible'
            }`}
        >
          <form onSubmit={handleSubmit} className="w-full max-w-[320px] mx-auto flex flex-col items-center">
            <h1 className="text-[36px] font-bold text-[#333] tracking-tight mb-2 -mt-2 max-sm:text-[30px]">Registration</h1>

            <div className="relative w-full my-[30px]">
              <input 
                type="text" 
                placeholder="Username" 
                required 
                className="w-full py-[13px] pl-5 pr-[50px] bg-[#eee] rounded-lg border-none outline-none text-base text-[#333] font-medium placeholder-[#888] font-normal"
              />
              <User className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <div className="relative w-full mb-[30px]">
              <input 
                type="email" 
                placeholder="Email" 
                required 
                className="w-full py-[13px] pl-5 pr-[50px] bg-[#eee] rounded-lg border-none outline-none text-base text-[#333] font-medium placeholder-[#888] font-normal"
              />
              <Mail className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <div className="relative w-full mb-[30px]">
              <input 
                type="password" 
                placeholder="Password" 
                required 
                className="w-full py-[13px] pl-5 pr-[50px] bg-[#eee] rounded-lg border-none outline-none text-base text-[#333] font-medium placeholder-[#888] font-normal"
              />
              <Lock className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            </div>

            <button type="submit" className="w-full h-12 bg-[#7494ec] rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.1)] border-none text-white font-semibold text-base cursor-pointer hover:bg-[#6383db] active:scale-[0.99] transition-all">
              Register
            </button>

            <p className="text-[14.5px] text-[#333] my-[15px]">or register with social platforms</p>

            <div className="flex justify-center">
              <SocialButton href="#">G</SocialButton>
              <SocialButton href="#">F</SocialButton>
              <SocialButton href="#">Git</SocialButton>
              <SocialButton href="#">In</SocialButton>
            </div>
          </form>
        </div>

        {/* =========================================================================
            3. TOGGLE SLIDING CANVAS BACKGROUND
           ========================================================================= */}
        <div className="absolute w-full h-full pointer-events-none">
          {/* 
            Sliding Shape Mask Layer (Equivalent to your .toggle-box::before) 
          */}
          <div 
            className={`absolute h-full transition-all duration-[1800ms] ease-in-out bg-[#7494ec] z-[2]
              ${isActive 
                ? 'left-1/2 w-[300%] rounded-[150px] max-sm:left-0 max-sm:top-[70%] max-sm:w-full max-sm:h-[300%] max-sm:rounded-[20vw]' 
                : 'left-[-250%] w-[300%] rounded-[150px] max-sm:left-0 max-sm:top-[-270%] max-sm:w-full max-sm:h-[300%] max-sm:rounded-[20vw]'
              }`}
          />

          {/* LEFT PANEL OVERLAY (Triggers on Registration state) */}
          <div 
            className={`absolute w-1/2 max-sm:w-full h-full max-sm:h-[30%] flex flex-col justify-center items-center text-white z-[2] transition-all duration-[600ms] ease-in-out pointer-events-auto
              ${isActive 
                ? 'left-[-50%] delay-[600ms] max-sm:left-0 max-sm:top-[-30%]' 
                : 'left-0 delay-[1200ms] max-sm:top-0'
              }`}
          >
            <h1 className="text-[36px] font-bold tracking-tight mb-2 max-sm:text-[30px]">Hello, Welcome!</h1>
            <p className="text-[14.5px] mb-5">Don't have an account?</p>
            <button 
              onClick={() => setIsActive(true)}
              className="w-[160px] h-[46px] bg-transparent border-2 border-white rounded-lg text-white font-semibold text-base cursor-pointer tracking-wide hover:bg-white/10 active:scale-95 transition-all"
            >
              Register
            </button>
          </div>

          {/* RIGHT PANEL OVERLAY (Triggers on Login state) */}
          <div 
            className={`absolute w-1/2 max-sm:w-full h-full max-sm:h-[30%] flex flex-col justify-center items-center text-white z-[2] transition-all duration-[600ms] ease-in-out pointer-events-auto
              ${isActive 
                ? 'right-0 delay-[1200ms] max-sm:bottom-0' 
                : 'right-[-50%] delay-[600ms] max-sm:right-0 max-sm:bottom-[-30%]'
              }`}
          >
            <h1 className="text-[36px] font-bold tracking-tight mb-2 max-sm:text-[30px]">Welcome Back!</h1>
            <p className="text-[14.5px] mb-5">Already have an account?</p>
            <button 
              onClick={() => setIsActive(false)}
              className="w-[160px] h-[46px] bg-transparent border-2 border-white rounded-lg text-white font-semibold text-base cursor-pointer tracking-wide hover:bg-white/10 active:scale-95 transition-all"
            >
              Login
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

// Micro UI component mapping your social link parameters
function SocialButton({ href, children }) {
  return (
    <a 
      href={href} 
      className="inline-flex justify-center items-center w-11 h-11 border-2 border-[#ccc] rounded-lg text-2xl text-[#333] font-semibold mx-2 hover:border-[#7494ec] hover:text-[#7494ec] transition-all"
    >
      {children}
    </a>
  );
}

// import React from 'react';
// import { Sparkles, LayoutGrid, Zap } from 'lucide-react';

// export default function FeaturesSection() {
//   return (
//     <section className="w-full bg-[#fcfcfd] min-h-screen py-20 px-6 font-sans">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Top Header Section */}
//         <div className="max-w-2xl mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
//             Empower your design: <br />
//             explore <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-orange-400 bg-clip-text text-transparent">all-in-one</span> platform.
//           </h2>
//           <p className="mt-4 text-slate-500 text-sm md:text-base leading-relaxed">
//             All-in-one AI wireframing platform. Generating interfaces smartly, accelerating product development workflows.
//           </p>
          
//           {/* Action Buttons */}
//           <div className="mt-8 flex items-center gap-3">
//             <button className="px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
//               Try for free!
//             </button>
//             <button className="px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
//               View Demo
//             </button>
//           </div>
//         </div>

//         {/* Features Cards */}
// <div className="relative mt-10">
//   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">

//     {/* ================= Card 1 ================= */}

//     <div className="group lg:translate-y-12 transition-all duration-500">

//       <div className=" h-full overflow-hidden rounded-[32px] border border-[#ECECEC] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(0,0,0,0.08)] transition-all duration-500">

//         {/* Top Area */}

//         <div className="relative h-58 overflow-hidden rounded-t-[32px] bg-[#fafafa]">

//           {/* Grid */}

//           <div
//             className="absolute inset-0 opacity-40"
//             style={{
//               backgroundImage:
//                 "linear-gradient(#ECECEC 1px, transparent 1px),linear-gradient(90deg,#ECECEC 1px,transparent 1px)",
//               backgroundSize: "22px 22px",
//             }}
//           />

//           {/* Floating Squares */}

//           <div className="absolute left-8 top-10 h-6 w-6 rounded-xl bg-pink-100" />
//           <div className="absolute right-10 top-16 h-5 w-5 rounded-lg bg-orange-100" />
//           <div className="absolute left-16 bottom-12 h-5 w-5 rounded-lg bg-purple-100" />
//           <div className="absolute right-20 bottom-20 h-4 w-4 rounded-lg bg-cyan-100" />

//           {/* Glow */}

//           <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300/20 blur-3xl" />

//           {/* Badge */}

//           <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

//             <div className="relative flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-orange-400 via-pink-500 to-fuchsia-500 shadow-[0_15px_40px_rgba(236,72,153,.35)]">

//               <div className="absolute inset-1 rounded-[22px] bg-white/20 backdrop-blur-xl" />

//               <Sparkles
//                 size={34}
//                 strokeWidth={2}
//                 className="relative z-10 text-white"
//               />

//             </div>

//           </div>

//         </div>

//         {/* Bottom */}

//         <div className="border-t border-[#F2F2F2] bg-white px-8 py-7 text-center">

//           <h3 className="text-xl font-semibold text-slate-900">
//             Prompt → Wireframe
//           </h3>

//           <p className="mx-auto mt-4 max-w-xs text-[15px] leading-7 text-slate-500">
//             Transform natural language into responsive wireframes
//             within seconds using advanced AI.
//           </p>

//         </div>

//       </div>

//     </div>



//     {/* ================= Card 2 ================= */}

//     <div className="group transition-all duration-500">

//       <div className=" h-full overflow-hidden rounded-[32px] border border-[#ECECEC] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(0,0,0,0.08)] transition-all duration-500">

//         {/* Top */}

//         <div className="relative h-56 overflow-hidden rounded-t-[32px] bg-[#fafafa]">

//           <div
//             className="absolute inset-0 opacity-40"
//             style={{
//               backgroundImage:
//                 "linear-gradient(#ECECEC 1px, transparent 1px),linear-gradient(90deg,#ECECEC 1px,transparent 1px)",
//               backgroundSize: "22px 22px",
//             }}
//           />

//           <div className="absolute top-12 right-12 h-6 w-6 rounded-xl bg-violet-100" />
//           <div className="absolute bottom-12 left-12 h-6 w-6 rounded-xl bg-pink-100" />
//           <div className="absolute left-20 top-24 h-5 w-5 rounded-lg bg-indigo-100" />
//           <div className="absolute right-24 bottom-20 h-4 w-4 rounded-lg bg-cyan-100" />

//           <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/20 blur-3xl" />

//           <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

//             <div className="relative flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 shadow-[0_15px_40px_rgba(139,92,246,.35)]">

//               <div className="absolute inset-1 rounded-[22px] bg-white/20 backdrop-blur-xl" />

//               <LayoutGrid
//                 size={34}
//                 strokeWidth={2}
//                 className="relative z-10 text-white"
//               />

//             </div>

//           </div>

//         </div>

//         <div className="border-t border-[#F2F2F2] bg-white px-8 py-7 text-center">

//           <h3 className="text-xl font-semibold text-slate-900">
//             Interactive Prototype
//           </h3>

//           <p className="mx-auto mt-4 max-w-xs text-[15px] leading-7 text-slate-500">
//             Preview responsive layouts instantly and validate
//             user experience before development.
//           </p>

//         </div>

//       </div>

//     </div>

//                {/* ================= Card 3 ================= */}

//     <div className="group lg:-translate-y-12 transition-all duration-500">

//       <div className="overflow-hidden rounded-[32px] border border-[#ECECEC] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:-translate-y-3 hover:shadow-[0_30px_80px_rgba(0,0,0,0.08)] transition-all duration-500">

//         {/* Top Area */}

//         <div className="relative h-[14rem] overflow-hidden rounded-t-[32px] bg-[#fafafa]">

//           {/* Grid */}

//           <div
//             className="absolute inset-0 opacity-40"
//             style={{
//               backgroundImage:
//                 "linear-gradient(#ECECEC 1px, transparent 1px),linear-gradient(90deg,#ECECEC 1px,transparent 1px)",
//               backgroundSize: "22px 22px",
//             }}
//           />

//           {/* Floating Squares */}

//           <div className="absolute left-10 top-14 h-6 w-6 rounded-xl bg-cyan-100" />
//           <div className="absolute right-12 top-10 h-5 w-5 rounded-lg bg-blue-100" />
//           <div className="absolute left-16 bottom-20 h-5 w-5 rounded-lg bg-violet-100" />
//           <div className="absolute right-20 bottom-10 h-6 w-6 rounded-xl bg-sky-100" />

//           {/* Glow */}

//           <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />

//           {/* Badge */}

//           <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

//             <div className="relative flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-sky-400 via-cyan-500 to-blue-600 shadow-[0_15px_40px_rgba(6,182,212,.35)]">

//               <div className="absolute inset-1 rounded-[22px] bg-white/20 backdrop-blur-xl" />

//               <Zap
//                 size={34}
//                 strokeWidth={2}
//                 className="relative z-10 text-white"
//               />

//             </div>

//           </div>

//         </div>

//         {/* Bottom */}

//         <div className="border-t border-[#F2F2F2] bg-white px-8 py-7 text-center">

//           <h3 className="text-xl font-semibold text-slate-900">
//             Export → React Code
//           </h3>

//           <p className="mx-auto mt-4 max-w-xs text-[15px] leading-7 text-slate-500">
//             Export production-ready React, Tailwind CSS and HTML
//             with clean components and developer-friendly code.
//           </p>

//         </div>

//       </div>

//     </div>

//   </div>
// </div>
// </div>
//     </section>
//   );
// }