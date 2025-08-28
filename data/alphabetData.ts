
export interface AlphabetLetter {
  letter: string;
  name: string; // How the letter is pronounced in English
  arabicName: string; // Phonetic spelling in Arabic
  pronunciationTip: string; // Tip for Arabic speakers
}

export const alphabetData: AlphabetLetter[] = [
  { letter: 'A', name: 'Ei', arabicName: 'اي', pronunciationTip: 'يُنطق مثل الياء الممدودة في كلمة "بيت".' },
  { letter: 'B', name: 'Bee', arabicName: 'بي', pronunciationTip: 'يُنطق مثل حرف الباء مع ياء ممدودة.' },
  { letter: 'C', name: 'See', arabicName: 'سي', pronunciationTip: 'يُنطق مثل حرف السين مع ياء ممدودة.' },
  { letter: 'D', name: 'Dee', arabicName: 'دي', pronunciationTip: 'يُنطق مثل حرف الدال مع ياء ممدودة.' },
  { letter: 'E', name: 'Ee', arabicName: 'إي', pronunciationTip: 'يُنطق مثل الياء الممدودة في كلمة "فيل".' },
  { letter: 'F', name: 'Ef', arabicName: 'إف', pronunciationTip: 'يُنطق مثل كلمة "إف" باللغة العربية.' },
  { letter: 'G', name: 'Jee', arabicName: 'جي', pronunciationTip: 'يُنطق مثل حرف الجيم مع ياء ممدودة.' },
  { letter: 'H', name: 'Eitch', arabicName: 'ايتش', pronunciationTip: 'يُنطق "اي" ثم "تش" كما في كلمة "شاي".' },
  { letter: 'I', name: 'Ai', arabicName: 'آي', pronunciationTip: 'يُنطق مثل كلمة "آي" عند الشعور بالألم.' },
  { letter: 'J', name: 'Jay', arabicName: 'جاي', pronunciationTip: 'يُنطق مثل كلمة "جاي" (بمعنى قادم) بالعامية.' },
  { letter: 'K', name: 'Kay', arabicName: 'كاي', pronunciationTip: 'يُنطق مثل حرف الكاف مع ياء ممدودة.' },
  { letter: 'L', name: 'El', arabicName: 'إل', pronunciationTip: 'يُنطق مثل كلمة "إل" باللغة العربية.' },
  { letter: 'M', name: 'Em', arabicName: 'إم', pronunciationTip: 'يُنطق مثل كلمة "إم" باللغة العربية.' },
  { letter: 'N', name: 'En', arabicName: 'إن', pronunciationTip: 'يُنطق مثل كلمة "إن" باللغة العربية.' },
  { letter: 'O', name: 'Oh', arabicName: 'أو', pronunciationTip: 'يُنطق مثل حرف الواو الممدودة.' },
  { letter: 'P', name: 'Pee', arabicName: 'بي', pronunciationTip: 'يُنطق مثل حرف الباء مع ياء ممدودة (مع إخراج نفس).' },
  { letter: 'Q', name: 'Cue', arabicName: 'كيو', pronunciationTip: 'يُنطق مثل "كي" ثم "يو".' },
  { letter: 'R', name: 'Ar', arabicName: 'آر', pronunciationTip: 'يُنطق مثل كلمة "آر" باللغة العربية.' },
  { letter: 'S', name: 'Ess', arabicName: 'إس', pronunciationTip: 'يُنطق مثل كلمة "إس" باللغة العربية.' },
  { letter: 'T', name: 'Tee', arabicName: 'تي', pronunciationTip: 'يُنطق مثل حرف التاء مع ياء ممدودة.' },
  { letter: 'U', name: 'You', arabicName: 'يو', pronunciationTip: 'يُنطق مثل كلمة "أنت" بالإنجليزية (You).' },
  { letter: 'V', name: 'Vee', arabicName: 'ڤي', pronunciationTip: 'يُنطق مثل حرف الفاء مع اهتزاز (ڤ) مع ياء ممدودة.' },
  { letter: 'W', name: 'Double-u', arabicName: 'دبليو', pronunciationTip: 'يُنطق "دبل" ثم "يو".' },
  { letter: 'X', name: 'Eks', arabicName: 'إكس', pronunciationTip: 'يُنطق مثل كلمة "إكس" باللغة العربية.' },
  { letter: 'Y', name: 'Wai', arabicName: 'واي', pronunciationTip: 'يُنطق مثل كلمة "لماذا" بالإنجليزية (Why).' },
  { letter: 'Z', name: 'Zee', arabicName: 'زي', pronunciationTip: 'يُنطق مثل حرف الزاي مع ياء ممدودة.' },
];
