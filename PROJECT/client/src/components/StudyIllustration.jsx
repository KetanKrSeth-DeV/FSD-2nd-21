export function StudyIllustration() {
  return <svg className="study-illustration" viewBox="0 0 380 200" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="bookTop" x1="80" y1="40" x2="258" y2="150" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9184f5"/><stop offset="1" stopColor="#6254cf"/>
      </linearGradient>
      <linearGradient id="bookRose" x1="120" y1="110" x2="265" y2="176" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f4a2bd"/><stop offset="1" stopColor="#d879a4"/>
      </linearGradient>
      <filter id="bookShadow" x="25" y="15" width="330" height="185" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>
    <circle cx="220" cy="99" r="76" fill="#c7c3f4" opacity=".55"/>
    <circle cx="220" cy="99" r="91" stroke="#aaa4e8" strokeDasharray="3 5"/>
    <path d="M29 113c23-25 48-39 77-43M283 151c32-12 53-30 69-52" stroke="#aaa4e8" strokeWidth="1.4"/>
    <path d="m65 57 3 7 7 3-7 3-3 7-3-7-7-3 7-3zM309 43l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#8075df"/>
    <circle cx="327" cy="119" r="3" fill="#a39aed"/><circle cx="94" cy="39" r="2.5" fill="#e599b9"/>
    <ellipse cx="205" cy="174" rx="115" ry="12" fill="#5c51ad" opacity=".2" filter="url(#bookShadow)"/>
    <path d="m100 134 108-36 100 39-110 42z" fill="url(#bookRose)" stroke="#bd658e" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m104 140 94 35 105-39v11l-105 40-94-36z" fill="#f9e9e5" stroke="#bd658e" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m104 151 94 36 109-40M199 180l100-37M113 145l78 29" stroke="#d48ca7" strokeWidth="1.2"/>
    <path d="m115 111 105-37 86 34-107 40z" fill="#7267d4" stroke="#574bb8" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m119 116 80 32 103-38v12l-103 39-80-33z" fill="#f2edff" stroke="#574bb8" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m119 128 80 33 107-39M203 152l94-35" stroke="#9d91e7" strokeWidth="1.2"/>
    <path d="m111 86 101-37 88 34-105 41z" fill="url(#bookTop)" stroke="#5e50c4" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="m115 92 80 32 101-39v12l-101 40-80-34z" fill="#f5f0ff" stroke="#5e50c4" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="m115 103 80 34 105-40M199 129l92-36" stroke="#a79bea" strokeWidth="1.2"/>
    <path d="m153 83 60-22 41 16-60 23z" stroke="#c8c1ff" strokeWidth="1.5"/>
    <path d="m169 83 39-14m-28 19 40-15" stroke="#d4ceff" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="m245 108 10-4v22l-5-3-5 7z" fill="#f6b478" stroke="#d88c61" strokeWidth="1"/>
    <path d="M89 117c-13-11-17-23-12-36 12 8 17 19 12 36z" fill="#a59ce9"/>
    <path d="M89 117c-2-16 4-27 18-34 2 14-4 27-18 34z" fill="#8177d9"/>
    <path d="M89 123v-16" stroke="#675bc5" strokeWidth="1.5"/>
  </svg>;
}
