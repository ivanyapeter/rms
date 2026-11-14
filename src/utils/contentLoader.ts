import { load as yamlLoad } from 'js-yaml';
import { BlogPost, FaqCategory, Language, SiteInfo, Treatment } from '../types';
import { resolveToCloudinaryUrl } from '../constants/images';

// Import all markdown files as raw strings at build time
const rawMarkdownFiles = import.meta.glob('../content/**/*.md', { query: '?raw', eager: true }) as Record<
  string,
  { default: string } | string
>;

function getFileContent(path: string): string {
  const mod = rawMarkdownFiles[path];
  if (!mod) return '';
  return typeof mod === 'string' ? mod : mod.default || '';
}

/**
 * Lightweight zero-dependency frontmatter and markdown parser
 */
function parseFrontmatterAndBody(raw: string): { data: Record<string, any>; content: string } {
  if (!raw.startsWith('---')) {
    return { data: {}, content: raw.trim() };
  }

  const endIdx = raw.indexOf('\n---', 3);
  if (endIdx === -1) {
    return { data: {}, content: raw.trim() };
  }

  const frontmatterStr = raw.substring(3, endIdx).trim();
  const body = raw.substring(endIdx + 4).trim();
  const data: Record<string, any> = {};

  const lines = frontmatterStr.split('\n');
  let currentKey = '';
  let inArray = false;
  let inObjectArray = false;
  let currentObj: Record<string, any> | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) continue;

    // Sub-item in an object array (like additionalServices)
    if (inObjectArray && line.startsWith('    ') && currentObj) {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx !== -1) {
        const subKey = trimmed.substring(0, colonIdx).trim();
        let subVal: any = trimmed.substring(colonIdx + 1).trim();
        if ((subVal.startsWith('"') && subVal.endsWith('"')) || (subVal.startsWith("'") && subVal.endsWith("'"))) {
          subVal = subVal.slice(1, -1);
        } else if (!isNaN(Number(subVal))) {
          subVal = Number(subVal);
        }
        currentObj[subKey] = subVal;
      }
      continue;
    }

    // New item in object array
    if (inObjectArray && trimmed.startsWith('- id:')) {
      const colonIdx = trimmed.indexOf(':');
      const val = trimmed.substring(colonIdx + 1).replace(/['"]/g, '').trim();
      currentObj = { id: val };
      data[currentKey].push(currentObj);
      continue;
    }

    // Sub-key in object (like author.role)
    if (line.startsWith('  ') && !trimmed.startsWith('-') && typeof data[currentKey] === 'object' && !Array.isArray(data[currentKey])) {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx !== -1) {
        const subKey = trimmed.substring(0, colonIdx).trim();
        let subVal: any = trimmed.substring(colonIdx + 1).trim();
        if ((subVal.startsWith('"') && subVal.endsWith('"')) || (subVal.startsWith("'") && subVal.endsWith("'"))) {
          subVal = subVal.slice(1, -1);
        }
        data[currentKey][subKey] = subVal;
      }
      continue;
    }

    // Array item (- "bullet")
    if (inArray && trimmed.startsWith('- ')) {
      let val = trimmed.substring(2).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      data[currentKey].push(val);
      continue;
    }

    // Key-value pair at root
    const colonIdx = line.indexOf(':');
    if (colonIdx !== -1 && !line.startsWith(' ')) {
      inArray = false;
      inObjectArray = false;
      currentObj = null;

      const key = line.substring(0, colonIdx).trim();
      let val = line.substring(colonIdx + 1).trim();
      currentKey = key;

      if (val === '') {
        // Next lines might be array or object
        const nextLine = lines[i + 1]?.trim() || '';
        if (nextLine.startsWith('- id:')) {
          inObjectArray = true;
          data[key] = [];
        } else if (nextLine.startsWith('- ')) {
          inArray = true;
          data[key] = [];
        } else if (lines[i + 1]?.startsWith('  ')) {
          data[key] = {};
        }
        continue;
      }

      // Strip quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      } else if (val === 'true') {
        data[key] = true;
        continue;
      } else if (val === 'false') {
        data[key] = false;
        continue;
      } else if (!isNaN(Number(val))) {
        data[key] = Number(val);
        continue;
      }

      data[key] = val;
    }
  }

  return { data, content: body };
}

import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Loads Site Info for the specified language using SITE_CONFIG as canonical source
 */
export function getSiteInfo(lang: Language): SiteInfo {
  const content = getFileContent(`../content/${lang}/site-info.md`);
  const { data } = parseFrontmatterAndBody(content);
  return {
    studioName: data.studioName || SITE_CONFIG.studioName,
    tagline: data.tagline || (lang === 'id' ? SITE_CONFIG.tagline.id : SITE_CONFIG.tagline.en),
    address: data.address || SITE_CONFIG.contact.address,
    phone: data.phone || SITE_CONFIG.contact.phone,
    whatsappNumber: data.whatsappNumber || SITE_CONFIG.contact.whatsappNumber,
    email: data.email || SITE_CONFIG.contact.email,
    hours: data.hours || (lang === 'id' ? SITE_CONFIG.openingHours.display.id : SITE_CONFIG.openingHours.display.en),
    googleAdsId: data.googleAdsId || '',
    instagram: data.instagram || SITE_CONFIG.socials.instagram,
    facebook: data.facebook || SITE_CONFIG.socials.facebook,
    googleMapsDirectionsUrl: data.googleMapsDirectionsUrl || SITE_CONFIG.contact.googleMapsDirectionsUrl,
  };
}

function getDefaultPrecautions(category: string, title: string, lang: Language): string[] {
  const cat = (category || '').toLowerCase();
  const tit = (title || '').toLowerCase();

  if (lang === 'id') {
    if (cat.includes('ritual') || tit.includes('revive') || tit.includes('royal')) {
      return [
        'Disarankan hadir 15 menit lebih awal untuk memilih racikan minyak aromatik dan scrub.',
        'Hindari mencukur atau waxing dalam 24 jam sebelum scrub tubuh eksfoliasi.',
        'Beri tahu terapis Anda jika Anda memiliki alergi bahan botani atau sedang hamil.',
      ];
    }
    if (tit.includes('deep tissue') || tit.includes('hot stone') || cat.includes('massage') || cat.includes('pijat')) {
      return [
        'Harap beri tahu terapis Anda mengenai cedera otot, riwayat operasi terbaru, atau tekanan darah tinggi.',
        'Hindari makan berat dalam kurun waktu 1 jam sebelum sesi perawatan.',
        'Dianjurkan minum banyak air putih seusai sesi untuk membantu proses pelepasan ketegangan otot.',
      ];
    }
    if (cat.includes('facial') || tit.includes('facial') || tit.includes('guasha')) {
      return [
        'Beri tahu terapis jika Anda sedang menggunakan retinoid atau baru saja melakukan eksfoliasi kimiawi.',
        'Hindari paparan sinar matahari terik langsung segera setelah perawatan wajah.',
        'Semua produk facial menggunakan ekstrak botani lembut yang menenangkan kulit sensitif.',
      ];
    }
    if (cat.includes('nail') || cat.includes('kuku')) {
      return [
        'Harap beri tahu staf kami jika Anda memiliki sensitivitas kulit atau luka terbuka di area jari.',
        'Pengeringan gel polish menggunakan lampu LED steril bersertifikat salon profesional.',
      ];
    }
    if (cat.includes('hair') || cat.includes('rambut') || tit.includes('creambath')) {
      return [
        'Menggunakan racikan masker botani segar; aman untuk semua jenis kulit kepala.',
        'Pemijatan leher dan bahu sudah termasuk dalam ritual creambath rambut.',
      ];
    }
    return [
      'Harap hadir 10–15 menit sebelum jadwal reservasi Anda untuk menikmati minuman sambutan herbal.',
      'Beri tahu terapis Anda jika Anda memiliki kondisi kesehatan khusus atau area tubuh yang sensitif.',
    ];
  } else {
    if (cat.includes('ritual') || tit.includes('revive') || tit.includes('royal')) {
      return [
        'Please arrive 15 minutes before your ritual to select your personalized botanical oil and scrub variety.',
        'Avoid shaving or waxing within 24 hours prior to the exfoliating body scrub.',
        'Please notify your therapist if you have nut/botanical allergies or are in your first trimester of pregnancy.',
      ];
    }
    if (tit.includes('deep tissue') || tit.includes('hot stone') || cat.includes('massage')) {
      return [
        'Please inform your therapist of any muscle injuries, recent surgeries, or high blood pressure.',
        'Avoid heavy meals within 1 hour prior to your treatment session.',
        'Drink plenty of room-temperature water before and after treatment to assist in lactic acid release.',
      ];
    }
    if (cat.includes('facial') || tit.includes('facial') || tit.includes('guasha')) {
      return [
        'Please inform your therapist if you are using prescription retinoids or had recent peel treatments.',
        'Avoid intense direct sunlight immediately following facial exfoliation.',
        'All facial products are formulated with soothing botanicals suitable for sensitive skin.',
      ];
    }
    if (cat.includes('nail')) {
      return [
        'Please let our nail specialist know of any skin sensitivities or brittle nail conditions.',
        'UV/LED curing is performed with gentle, regulated professional salon devices.',
      ];
    }
    if (cat.includes('hair') || tit.includes('creambath')) {
      return [
        'Formulated with fresh botanical conditioning extracts suitable for sensitive scalps.',
        'A restorative neck and shoulder acupressure sequence is included with the creambath.',
      ];
    }
    return [
      'Please arrive 10–15 minutes early to unwind with our welcome herbal tea and consultation.',
      'Notify your therapist of any allergies, pregnancy, or physical conditions prior to starting.',
    ];
  }
}

/**
 * Loads Treatments for the specified language from the single treatments.md CMS file
 */
export function getTreatments(lang: Language): Treatment[] {
  // Primary CMS: Single treatments.md file
  const singleFileContent = getFileContent(`../content/${lang}/treatments.md`);
  if (singleFileContent) {
    try {
      const match = singleFileContent.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const yamlStr = match ? match[1] : singleFileContent;
      const parsed = yamlLoad(yamlStr) as { treatments?: any[] } | null;
      if (parsed && Array.isArray(parsed.treatments) && parsed.treatments.length > 0) {
        return parsed.treatments.map((data: any) => {
          const rawPrecautions =
            Array.isArray(data.precautions) && data.precautions.length > 0
              ? data.precautions
              : getDefaultPrecautions(data.category || '', data.title || '', lang);

          return {
            id: data.id || data.slug,
            slug: data.slug || data.id,
            title: data.title || '',
            category: data.category || 'Full Body Massage',
            subCategory: data.subCategory,
            duration: data.duration || '60 mins',
            price: data.price || 'IDR 250K',
            priceNumber: Number(data.priceNumber) || 250000,
            isFavourite: Boolean(data.isFavourite),
            image: resolveToCloudinaryUrl(data.image),
            pressure: data.pressure || '',
            features: Array.isArray(data.features) ? data.features : [],
            printedMenu: data.printedMenu || '',
            summary: data.summary || '',
            description: data.description || '',
            additionalTreatments: Array.isArray(data.additionalTreatments) ? data.additionalTreatments : [],
            relatedTreatments: Array.isArray(data.relatedTreatments) ? data.relatedTreatments : [],
            bullets: Array.isArray(data.bullets) ? data.bullets : [],
            steps: Array.isArray(data.steps) ? data.steps : [],
            massageOptions: Array.isArray(data.massageOptions) ? data.massageOptions : [],
            scrubOptions: Array.isArray(data.scrubOptions) ? data.scrubOptions : [],
            precautions: rawPrecautions,
            additionalServices: Array.isArray(data.additionalServices) ? data.additionalServices : [],
          };
        });
      }
    } catch (err) {
      console.warn('Failed to parse single treatments.md with yaml, falling back:', err);
    }
  }

  // Fallback to individual markdown files if treatments.md is not found
  const treatments: Treatment[] = [];
  const prefix = `../content/${lang}/treatments/`;

  for (const path in rawMarkdownFiles) {
    if (path.startsWith(prefix) && path.endsWith('.md')) {
      const raw = getFileContent(path);
      const { data, content } = parseFrontmatterAndBody(raw);
      if (data.id && data.title) {
        treatments.push({
          id: data.id,
          slug: data.slug || data.id,
          title: data.title,
          category: data.category || 'Full Body Massage',
          subCategory: data.subCategory,
          duration: data.duration || '60 mins',
          price: data.price || 'IDR 300K',
          priceNumber: data.priceNumber || 300000,
          isFavourite: Boolean(data.isFavourite),
          image: resolveToCloudinaryUrl(data.image),
          summary: data.summary || '',
          bullets: Array.isArray(data.bullets) ? data.bullets : [],
          description: content,
          steps: Array.isArray(data.steps) ? data.steps : [],
          massageOptions: Array.isArray(data.massageOptions) ? data.massageOptions : [],
          scrubOptions: Array.isArray(data.scrubOptions) ? data.scrubOptions : [],
          precautions: Array.isArray(data.precautions) ? data.precautions : [],
          additionalServices: Array.isArray(data.additionalServices) ? data.additionalServices : [],
        });
      }
    }
  }

  return treatments;
}

/**
 * Loads Blog Posts for the specified language
 */
export function getBlogPosts(lang: Language): BlogPost[] {
  const posts: BlogPost[] = [];
  const prefix = `../content/${lang}/blog/`;

  for (const path in rawMarkdownFiles) {
    if (path.startsWith(prefix) && path.endsWith('.md')) {
      const raw = getFileContent(path);
      const { data, content } = parseFrontmatterAndBody(raw);

      // Auto-derive slug from filename if missing
      const fileSlug = path.replace(/^.*\/([^/]+)\.md$/, '$1');
      const id = data.id || fileSlug;
      const title = data.title || fileSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      posts.push({
        id,
        slug: data.slug || id,
        title,
        kicker: data.kicker || (lang === 'id' ? 'TIPS KESEHATAN & SPA · BALI' : 'WELLNESS INSIGHTS & RITUALS · BALI'),
        category: data.category || 'WELLNESS',
        date: data.date || 'RECENT',
        readTime: data.readTime || (lang === 'id' ? '5 MENIT BACA' : '5 MINS READ'),
        image: resolveToCloudinaryUrl(data.image) || 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg',
        author: {
          name: data.author?.name || 'Melissa Nindyawati',
          role: data.author?.role || (lang === 'id' ? 'Terapis Holistik' : 'Lead Holistic Therapist'),
          bio: data.author?.bio || '',
          avatar: data.author?.avatar,
        },
        summary: data.summary || '',
        content: content ? content.split('\n\n').filter(Boolean) : [],
        pullQuote: data.pullQuote,
        relatedIds: Array.isArray(data.relatedIds) ? data.relatedIds : [],
      });
    }
  }

  return posts;
}

/**
 * Loads FAQs for the specified language
 */
export function getFaqs(lang: Language): FaqCategory[] {
  const raw = getFileContent(`../content/${lang}/faqs.md`);
  const categories: FaqCategory[] = [];
  const lines = raw.split('\n');

  let currentCategory: FaqCategory | null = null;
  let currentQuestion = '';
  let currentAnswerLines: string[] = [];
  let questionCounter = 0;

  const flushQuestion = () => {
    if (currentCategory && currentQuestion) {
      questionCounter++;
      currentCategory.questions.push({
        id: `faq-${currentCategory.id}-${questionCounter}`,
        question: currentQuestion,
        answer: currentAnswerLines.join('\n').trim(),
      });
      currentQuestion = '';
      currentAnswerLines = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      flushQuestion();
      const rawCatTitle = trimmed.substring(3).trim();
      const numMatch = rawCatTitle.match(/^(\d+)\s+(.*)$/);
      const number = numMatch ? numMatch[1] : `0${categories.length + 1}`;
      const title = numMatch ? numMatch[2] : rawCatTitle;

      currentCategory = {
        id: `cat-${number}`,
        number,
        title,
        questions: [],
      };
      categories.push(currentCategory);
    } else if (trimmed.startsWith('### ')) {
      flushQuestion();
      currentQuestion = trimmed.substring(4).trim();
    } else if (currentQuestion && trimmed) {
      currentAnswerLines.push(trimmed);
    }
  }

  flushQuestion();
  return categories;
}

/**
 * Loads Treatment-specific FAQs (Preparation & Aftercare) for the specified language
 */
export function getTreatmentFaqs(lang: Language): FaqCategory[] {
  const raw = getFileContent(`../content/${lang}/treatment-faq.md`);
  if (!raw) return [];
  const categories: FaqCategory[] = [];
  const lines = raw.split('\n');

  let currentCategory: FaqCategory | null = null;
  let currentQuestion = '';
  let currentAnswerLines: string[] = [];
  let questionCounter = 0;

  const flushQuestion = () => {
    if (currentCategory && currentQuestion) {
      questionCounter++;
      currentCategory.questions.push({
        id: `treat-faq-${currentCategory.id}-${questionCounter}`,
        question: currentQuestion,
        answer: currentAnswerLines.join('\n').trim(),
      });
      currentQuestion = '';
      currentAnswerLines = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      flushQuestion();
      const rawCatTitle = trimmed.substring(3).trim();
      const numMatch = rawCatTitle.match(/^(\d+)\s+(.*)$/);
      const number = numMatch ? numMatch[1] : `0${categories.length + 1}`;
      const title = numMatch ? numMatch[2] : rawCatTitle;

      currentCategory = {
        id: `treat-cat-${number}`,
        number,
        title,
        questions: [],
      };
      categories.push(currentCategory);
    } else if (trimmed.startsWith('### ')) {
      flushQuestion();
      currentQuestion = trimmed.substring(4).trim();
    } else if (currentQuestion && trimmed) {
      currentAnswerLines.push(trimmed);
    }
  }

  flushQuestion();
  return categories;
}

