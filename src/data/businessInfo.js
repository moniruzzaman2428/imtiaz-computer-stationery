// ব্যবসার সকল তথ্য শুধু এই ফাইলে রাখা হয়েছে। এখানে বদলালে পুরো সাইটে আপডেট হবে।
const business = {
  name: 'ইমতিয়াজ কম্পিউটার এন্ড স্টেশনারি',
  proprietor: 'শেখ ইমতিয়াজ আহমেদ',
  address: 'কোর্ট রোড, সোনালী ব্যাংক সংলগ্ন, কেন্দুয়া, নেত্রকোণা, বাংলাদেশ।',
  phoneDisplay: '01606-111887',
  phoneTel: '+8801606111887',
  whatsappNumber: '8801606111887', // দেশ কোডসহ, + ছাড়া
  email: 'sheikhimtiazahmed132@gmail.com',

  // যাচাই করা Facebook Page লিংক পেলে এখানে বসান। ফাঁকা থাকলে বাটনটি দেখানো হবে না।
  facebookUrl: 'https://www.facebook.com/nl.imtiaz',

  // Google Maps-এ দোকান খুঁজে "Share > Embed a map" থেকে পাওয়া src URL এখানে বসান।
  // ফাঁকা থাকলে ম্যাপ Embed না দেখিয়ে শুধু "Google Maps-এ খুঁজুন" লিংক দেখানো হবে (ভুল পিন দেওয়া হবে না)।
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3182.0935244932325!2d90.84171707536453!3d24.662018178059206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3756e9002d619c9d%3A0x85dc48a88d9797fd!2sImtiaz%20Computer%20and%20Stationery!5e1!3m2!1sen!2sbd!4v1795945333409!5m2!1sen!2sbd',
  mapSearchUrl:
    'https://google.com' +
    encodeURIComponent('ইমতিয়াজ কম্পিউটার এন্ড স্টেশনারি, কোর্ট রোড, কেন্দুয়া, নেত্রকোণা'),

  tagline: 'আপনার প্রয়োজনীয় ডিজিটাল সেবা ও স্টেশনারি—সবকিছু এক ঠিকানায়।',
}
export default business
