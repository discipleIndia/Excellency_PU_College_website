// General aptitude test. `answer` is the index (0–3) of the correct option.
// Edit, add or remove questions freely — scoring adjusts automatically.

export const QUIZ_MINUTES = 15;

export const questions = [
  { section: 'Quantitative', q: 'If 3x + 7 = 22, what is the value of x?', options: ['3', '5', '7', '15'], answer: 1 },
  { section: 'Quantitative', q: 'A shirt costs ₹800 after a 20% discount. What was its original price?', options: ['₹960', '₹1,000', '₹1,100', '₹1,200'], answer: 1 },
  { section: 'Quantitative', q: 'What is the average of the first 10 natural numbers?', options: ['5', '5.5', '6', '10'], answer: 1 },
  { section: 'Quantitative', q: 'Simple interest on ₹1,000 at 10% per annum for 2 years is:', options: ['₹100', '₹120', '₹200', '₹210'], answer: 2 },
  { section: 'Reasoning', q: 'Find the next number: 2, 6, 12, 20, 30, ?', options: ['36', '40', '42', '44'], answer: 2 },
  { section: 'Reasoning', q: 'If CAT is written as DBU, how is DOG written?', options: ['EPH', 'EPG', 'FQH', 'DPH'], answer: 0 },
  { section: 'Reasoning', q: 'Find the odd one out:', options: ['Square', 'Triangle', 'Circle', 'Cube'], answer: 3 },
  { section: 'English', q: 'Choose the word closest in meaning to “Diligent”:', options: ['Lazy', 'Hardworking', 'Careless', 'Quick'], answer: 1 },
  { section: 'English', q: 'Choose the correctly spelt word:', options: ['Accomodation', 'Acommodation', 'Accommodation', 'Accommodasion'], answer: 2 },
  { section: 'English', q: 'Choose the word opposite in meaning to “Expand”:', options: ['Contract', 'Enlarge', 'Extend', 'Grow'], answer: 0 },
  { section: 'Science', q: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 1 },
  { section: 'Science', q: 'The chemical formula of common salt is:', options: ['KCl', 'NaOH', 'NaCl', 'HCl'], answer: 2 },
  { section: 'Science', q: 'Which organelle is called the “powerhouse of the cell”?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'], answer: 2 },
  { section: 'General Awareness', q: 'What is the capital of Karnataka?', options: ['Mysuru', 'Bengaluru', 'Hubballi', 'Mangaluru'], answer: 1 },
  { section: 'General Awareness', q: 'In banking, RBI stands for:', options: ['Reserve Bank of India', 'Regional Bank of India', 'Rural Bank of India', 'Royal Bank of India'], answer: 0 },
];
