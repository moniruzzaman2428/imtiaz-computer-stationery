import {
  FaBriefcase, FaFileSignature, FaBaby, FaPassport, FaPlaneDeparture, FaGlobeAsia, FaTrain, FaFileAlt,
  FaCamera, FaPrint, FaScroll, FaDownload, FaKeyboard, FaLaptop,
  FaBook, FaPen, FaFolderOpen, FaPaperclip, FaShapes, FaBoxOpen,
  FaSpa, FaPaintBrush, FaMagic, FaTint, FaLeaf, FaGem,
} from 'react-icons/fa'

export const categories = [
  {
    id: 'digital', title: 'ডিজিটাল ও অনলাইন সেবা',
    items: [
      { icon: FaBriefcase, title: 'চাকরির অনলাইন আবেদন', desc: 'সরকারি ও বেসরকারি চাকরির আবেদন সহজে সম্পন্ন করুন।' },
      { icon: FaFileSignature, title: 'ফরম পূরণ', desc: 'সরকারি ও বেসরকারি বিভিন্ন ফরম পূরণের সহযোগিতা।' },
      { icon: FaBaby, title: 'জন্মনিবন্ধন আবেদন', desc: 'জন্মনিবন্ধন সংক্রান্ত অনলাইন আবেদন।' },
      { icon: FaPassport, title: 'পাসপোর্ট আবেদন', desc: 'পাসপোর্টের অনলাইন আবেদনে সহযোগিতা।' },
      { icon: FaPlaneDeparture, title: 'ভিসা চেক', desc: 'অনলাইনে ভিসার অবস্থা যাচাই।' },
      { icon: FaGlobeAsia, title: 'BMET রেজিস্ট্রেশন', desc: 'BMET রেজিস্ট্রেশন সংক্রান্ত সেবা।' },
      { icon: FaTrain, title: 'ট্রেনের টিকিট', desc: 'ট্রেনের টিকিট বুকিং ও সংগ্রহে সহায়তা।' },
      { icon: FaFileAlt, title: 'প্রফেশনাল CV তৈরি', desc: 'আপনার তথ্য অনুযায়ী গোছানো CV তৈরি।' },
    ],
  },
  {
    id: 'printing', title: 'প্রিন্টিং ও কম্পিউটার সেবা',
    items: [
      { icon: FaCamera, title: 'পাসপোর্ট সাইজ ছবি', desc: 'প্রয়োজন অনুযায়ী পাসপোর্ট সাইজ ছবি।' },
      { icon: FaPrint, title: 'কালার প্রিন্ট', desc: 'রঙিন ও সাদাকালো প্রিন্টিং সুবিধা।' },
      { icon: FaScroll, title: 'ডকুমেন্ট স্ক্যান', desc: 'কাগজপত্র স্ক্যান করে ডিজিটাল কপি।' },
      { icon: FaDownload, title: 'অনলাইন ডকুমেন্ট ডাউনলোড', desc: 'প্রয়োজনীয় অনলাইন ডকুমেন্ট ডাউনলোড ও প্রিন্ট।' },
      { icon: FaKeyboard, title: 'বাংলা ও ইংরেজি টাইপিং', desc: 'বাংলা ও ইংরেজিতে কম্পিউটার কম্পোজ।' },
      { icon: FaLaptop, title: 'কম্পিউটার সংক্রান্ত সেবা', desc: 'কম্পিউটার-সম্পর্কিত বিভিন্ন কাজ।' },
    ],
  },
  {
    id: 'stationery', title: 'স্টেশনারি ও লাইব্রেরি সামগ্রী',
    items: [
      { icon: FaBook, title: 'স্কুল ও কলেজ খাতা', desc: 'শিক্ষার্থীদের প্রয়োজনীয় খাতা।' },
      { icon: FaPen, title: 'কলম ও পেন্সিল', desc: 'দৈনন্দিন লেখার কলম, পেন্সিলসহ সামগ্রী।' },
      { icon: FaFolderOpen, title: 'ফাইল ও ফোল্ডার', desc: 'কাগজপত্র গুছিয়ে রাখার ফাইল ও ফোল্ডার।' },
      { icon: FaPaperclip, title: 'অফিস সামগ্রী', desc: 'অফিসের প্রয়োজনীয় সরঞ্জাম।' },
      { icon: FaShapes, title: 'শিক্ষা উপকরণ', desc: 'শিক্ষা সহায়ক বিভিন্ন উপকরণ।' },
      { icon: FaBoxOpen, title: 'অন্যান্য স্টেশনারি', desc: 'অন্যান্য প্রয়োজনীয় স্টেশনারি সামগ্রী।' },
    ],
  },
  {
    id: 'cosmetics', title: 'কসমেটিক্স ও পার্সোনাল কেয়ার',
    items: [
      { icon: FaSpa, title: 'স্কিন কেয়ার ও ফেসিয়াল', desc: 'ত্বকের যত্নে বিভিন্ন ক্রিম, লোশন ও ফেসিয়াল সামগ্রী।' },
      { icon: FaPaintBrush, title: 'মেকআপ সামগ্রী', desc: 'লিপস্টিক, আইশ্যাডো, ফাউন্ডেশনসহ মেকআপ পণ্য।' },
      { icon: FaMagic, title: 'চুলের যত্নের সামগ্রী', desc: 'শ্যাম্পু, কন্ডিশনার ও হেয়ার স্টাইলিং পণ্য।' },
      { icon: FaTint, title: 'পারফিউম ও বডি স্প্রে', desc: 'বিভিন্ন ব্র্যান্ডের পারফিউম ও বডি স্প্রে।' },
      { icon: FaLeaf, title: 'হারবাল ও ন্যাচারাল কসমেটিক্স', desc: 'প্রাকৃতিক ও হারবাল উপাদানে তৈরি কসমেটিক্স।' },
      { icon: FaGem, title: 'অন্যান্য পার্সোনাল কেয়ার', desc: 'সাবান, টুথপেস্টসহ অন্যান্য ব্যক্তিগত যত্নের সামগ্রী।' },
    ],
  },
]

export const serviceOptions = categories.map((c) => c.title)