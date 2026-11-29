/* data.js: the registry. To add a category, call addCategory() or add one line to the list below:
   'id|group|English|اردو|Roman|Tool One,Pro Tool*'   ('*' marks a Pro tool). Nothing else needs changing. */
export const GROUPS = [
  ['create', 'Create & Write', 'تخلیق و تحریر', 'Likhna & Banana'],
  ['work', 'Work & Business', 'کام و کاروبار', 'Kaam & Karobar'],
  ['dev', 'Code & Data', 'کوڈ و ڈیٹا', 'Code & Data'],
  ['media', 'Media & Design', 'میڈیا و ڈیزائن', 'Media & Design'],
  ['learn', 'Learn & Language', 'تعلیم و زبان', 'Taleem & Zubaan'],
  ['money', 'Money & Legal', 'پیسہ و قانون', 'Paisa & Qanoon'],
  ['life', 'Health & Life', 'صحت و زندگی', 'Sehat & Zindagi'],
  ['util', 'Utilities & Security', 'افادی ٹولز و سیکیورٹی', 'Utilities & Security']
].map(([id, en, ur, roman]) => ({ id, name: { en, ur, roman } }));

export const CATS = [];            // category objects
export const TOOLS = new Map();    // tool id -> tool (with its category attached)

export function addCategory(line) {
  const [id, group, en, ur, roman, tools] = line.split('|');
  const cat = { id, group, name: { en, ur, roman }, tools: tools.split(',').map((n, i) => ({ id: `${id}.${i}`, name: n.replace('*', ''), pro: n.endsWith('*'), cat: id })) };
  CATS.push(cat);
  cat.tools.forEach(x => TOOLS.set(x.id, { ...x, cat }));
  return cat;
}

[
  // create
  'write|create|AI Writing|اے آئی تحریر|AI Likhai|Essay Writer,Blog Planner*',
  'summ|create|Summarizer|خلاصہ ساز|Khulasa|Text Summarizer,Article TL;DR*',
  'para|create|Paraphraser|دوبارہ تحریر|Dobara Likhna|Rephraser,Tone Changer*',
  'story|create|Stories & Scripts|کہانی و اسکرپٹ|Kahani & Script|Story Starter,Video Script*',
  'social|create|Social Captions|سوشل کیپشن|Social Caption|Caption Maker,Hashtag Finder*',
  'seo|create|SEO Content|ایس ای او مواد|SEO Content|Keyword Ideas,Meta Writer*',
  'email|create|Email & Letters|ای میل و خطوط|Email & Khat|Email Drafter,Application Letter*',
  // work
  'resume|work|Resume & CV|ریزیومے و سی وی|Resume & CV|CV Builder,CV Scorer*',
  'market|work|Marketing|مارکیٹنگ|Marketing|Ad Copy,Campaign Planner*',
  'sales|work|Sales & CRM|سیلز|Sales & CRM|Pitch Writer,Lead Tracker*',
  'project|work|Project Planning|منصوبہ بندی|Mansooba Bandi|Task Breakdown,Gantt Planner*',
  'support|work|Customer Support|کسٹمر سپورٹ|Customer Support|Reply Assistant,FAQ Builder*',
  'hr|work|HR & Hiring|ایچ آر و بھرتی|HR & Bharti|Job Post Writer,Interview Questions*',
  'slides|work|Presentations|پریزنٹیشن|Presentation|Slide Outline,Pitch Deck*',
  // dev
  'code|dev|Code Assistant|کوڈ اسسٹنٹ|Code Assistant|Code Explainer,Bug Finder*',
  'web|dev|Web Dev Tools|ویب ڈیولپمنٹ|Web Development|HTML Formatter,CSS Generator*',
  'api|dev|API Tools|اے پی آئی ٹولز|API Tools|JSON Formatter,Request Tester*',
  'data|dev|Data Analysis|ڈیٹا تجزیہ|Data Tajziya|CSV Cleaner,Insight Finder*',
  'sheet|dev|Spreadsheets|اسپریڈ شیٹ|Spreadsheet|Formula Helper,Table Builder*',
  'auto|dev|Automation|آٹومیشن|Automation|Workflow Ideas,Cron Builder*',
  'sql|dev|Databases|ڈیٹا بیس|Database|SQL Writer,Schema Designer*',
  // media
  'img|media|Image Generation|تصویر سازی|Tasveer Banana|Prompt Builder,Art Styles*',
  'edit|media|Image Editing|تصویر ایڈیٹنگ|Tasveer Editing|Resize Image,Background Remover*',
  'logo|media|Logo & Branding|لوگو و برانڈنگ|Logo & Branding|Brand Names,Color Palette*',
  'video|media|Video Tools|ویڈیو ٹولز|Video Tools|Video Ideas,Subtitle Maker*',
  'audio|media|Audio & Voice|آڈیو و آواز|Audio & Awaz|Text to Speech,Transcriber*',
  'thumb|media|Thumbnails|تھمب نیل|Thumbnail|Title Ideas,Thumbnail Brief*',
  // learn
  'trans|learn|Translation|ترجمہ|Tarjuma|Translator,Document Translator*',
  'urdu|learn|Urdu Tools|اردو ٹولز|Urdu Tools|Roman to Urdu,Urdu Proofreader*',
  'study|learn|Study Helper|مطالعہ معاون|Parhai Helper|Notes Maker,Flashcards*',
  'quiz|learn|Quiz Maker|کوئز ساز|Quiz Banao|MCQ Generator,Exam Paper*',
  'lang|learn|Language Learning|زبان سیکھیں|Zubaan Seekhein|Vocabulary Coach,Conversation Practice*',
  'research|learn|Research|تحقیق|Tehqeeq|Source Finder,Citation Maker*',
  // money
  'calc|money|Calculators|کیلکولیٹرز|Calculator|Percentage Calculator,Loan Calculator*',
  'invoice|money|Invoicing|انوائس|Invoice|Invoice Maker,Receipt Maker*',
  'tax|money|Tax & Zakat|ٹیکس و زکوٰۃ|Tax & Zakat|Zakat Calculator,Tax Estimator*',
  'budget|money|Budgeting|بجٹ|Budget|Expense Tracker,Savings Planner*',
  'legal|money|Legal Docs|قانونی دستاویزات|Qanooni Documents|Agreement Draft,Notice Writer*',
  'fx|money|Currency|کرنسی|Currency|Currency Converter,Rate Alerts*',
  // life
  'health|life|Health & Fitness|صحت و فٹنس|Sehat & Fitness|BMI Calculator,Workout Planner*',
  'food|life|Recipes|کھانے کی ترکیبیں|Khana Recipes|Recipe Finder,Meal Planner*',
  'travel|life|Travel|سفر|Safar|Trip Planner,Packing List*',
  'plan|life|Daily Planner|روزانہ منصوبہ|Rozana Planner|To-do List,Habit Tracker*',
  'shop|life|Shopping|خریداری|Khareedari|Price Compare,Gift Ideas*',
  'home|life|Home & Family|گھر و خاندان|Ghar & Khandan|Chore Planner,Kids Activities*',
  // util
  'pdf|util|PDF Tools|پی ڈی ایف ٹولز|PDF Tools|PDF Merge,PDF to Word*',
  'conv|util|File Converters|فائل کنورٹر|File Converter|Image Converter,Unit Converter*',
  'qr|util|QR & Barcode|کیو آر کوڈ|QR Code|QR Generator,Barcode Maker*',
  'text|util|Text Utilities|ٹیکسٹ ٹولز|Text Tools|Word Counter,Case Converter*',
  'sec|util|Security|سیکیورٹی|Security|Password Generator,Privacy Checker*'
].forEach(addCategory);
