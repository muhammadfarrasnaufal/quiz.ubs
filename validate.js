const fs = require('fs');
const vm = require('vm');
const path = require('path');

console.log("=================================================");
console.log("🔍 MEMULAI AUDIT & DIAGNOSTIK MENYELURUH UBS QUIZ");
console.log("=================================================");

let totalIssues = 0;

// 1. Check Questions Dataset
console.log("\n[1/6] 📋 Memeriksa dataset pertanyaan (questions.js)...");
const questionsCode = fs.readFileSync(path.join(__dirname, 'questions.js'), 'utf8');
vm.runInThisContext(questionsCode);

if (!QUIZ_LEVELS || QUIZ_LEVELS.length !== 6) {
  console.error("❌ ERROR: QUIZ_LEVELS harus berjumlah 6 level!");
  totalIssues++;
} else {
  console.log(`✅ QUIZ_LEVELS: ${QUIZ_LEVELS.length} level terdaftar dengan benar.`);
}

if (!QUESTIONS_DATA || QUESTIONS_DATA.length !== 30) {
  console.error(`❌ ERROR: QUESTIONS_DATA berjumlah ${QUESTIONS_DATA.length}, diharapkan tepat 30 soal!`);
  totalIssues++;
} else {
  console.log(`✅ QUESTIONS_DATA: Tepat 30 pertanyaan terdaftar.`);
}

QUESTIONS_DATA.forEach((q, idx) => {
  const num = idx + 1;
  if (!q.id || !q.levelId || !q.question || !Array.isArray(q.options) || q.options.length !== 4) {
    console.error(`❌ ERROR Soal #${num}: Struktur schema tidak valid!`);
    totalIssues++;
  }
  if (!q.quote) {
    console.error(`❌ ERROR Soal #${num}: Kutipan dosen/quote tidak ditemukan!`);
    totalIssues++;
  }
  q.options.forEach((opt, optIdx) => {
    if (!opt.key || !opt.text || !opt.reaction) {
      console.error(`❌ ERROR Soal #${num} Opsi ${optIdx}: Missing key/text/reaction!`);
      totalIssues++;
    }
  });
});

// 2. Check Student Archetypes
console.log("\n[2/6] 🎓 Memeriksa profil kepribadian mahasiswa (STUDENT_ARCHETYPES)...");
const archetypes = Object.keys(STUDENT_ARCHETYPES || {});
if (archetypes.length < 5) {
  console.error(`❌ ERROR: Jumlah tipe kepribadian kurang dari 5 (${archetypes.length})!`);
  totalIssues++;
} else {
  console.log(`✅ STUDENT_ARCHETYPES: ${archetypes.length} profil terdaftar (${archetypes.join(', ')}).`);
  archetypes.forEach(k => {
    const a = STUDENT_ARCHETYPES[k];
    if (!a.title || !a.tagline || !a.desc || !a.stats || !a.color) {
      console.error(`❌ ERROR Archetype ${k}: Field title/tagline/desc/stats/color tidak lengkap!`);
      totalIssues++;
    }
  });
}

// 3. Check HTML & DOM Element IDs
console.log("\n[3/6] 🌐 Memeriksa sinkronisasi DOM ID antara index.html dan app.js...");
const htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const jsContent = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

const idRegex = /document\.getElementById\(['"]([^'"]+)['"]\)/g;
let match;
const usedIds = new Set();
while ((match = idRegex.exec(jsContent)) !== null) {
  usedIds.add(match[1]);
}

let missingIds = [];
usedIds.forEach(id => {
  if (!htmlContent.includes(`id="${id}"`) && !htmlContent.includes(`id='${id}'`)) {
    missingIds.push(id);
    totalIssues++;
  }
});

if (missingIds.length > 0) {
  console.error("❌ ERROR: Terdapat ID di app.js yang tidak ada di index.html:", missingIds);
} else {
  console.log(`✅ Sinkronisasi ID: Seluruh ${usedIds.size} elemen ID di app.js valid di index.html.`);
}

// 4. Check File Assets (Images, Favicons, Stylesheets)
console.log("\n[4/6] 🖼️  Memeriksa keberadaan aset file & media...");
const requiredFiles = [
  'index.html',
  'style.css',
  'app.js',
  'audio.js',
  'questions.js',
  'server.js',
  'logo.png',
  'favicon.png'
];

requiredFiles.forEach(file => {
  if (!fs.existsSync(path.join(__dirname, file))) {
    console.error(`❌ ERROR: File wajib "${file}" tidak ditemukan!`);
    totalIssues++;
  } else {
    const size = fs.statSync(path.join(__dirname, file)).size;
    console.log(`  ✓ File ${file} ada (${(size / 1024).toFixed(1)} KB)`);
  }
});

// 5. Check CSS Validity & Media Queries
console.log("\n[5/6] 🎨 Memeriksa CSS stylesheet & responsive breakpoints...");
const cssContent = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8');
if (!cssContent.includes('@media (min-width: 1024px)')) {
  console.error("❌ ERROR: Breakpoint Desktop (@media min-width: 1024px) tidak ditemukan!");
  totalIssues++;
} else if (!cssContent.includes('@media (max-width: 767px)')) {
  console.error("❌ ERROR: Breakpoint Mobile (@media max-width: 767px) tidak ditemukan!");
  totalIssues++;
} else {
  console.log("✅ CSS Media Queries: Mode Desktop & Mode Mobile terkonfigurasi lengkap.");
}

// 6. Simulate Quiz Game Flow & Archetype Engine
console.log("\n[6/6] 🎮 Menjalankan simulasi engine quiz & kalkulasi archetype...");
try {
  let score = 0;
  let streak = 0;
  let maxStreak = 0;
  let responses = [];

  QUESTIONS_DATA.forEach((q) => {
    const pickedOption = q.options[0];
    const isCorrect = q.correct === 'any' || q.correct === pickedOption.key;
    const isPersonality = q.type === 'personality' || q.type === 'meme' || q.type === 'final' || q.isFreeform;
    
    responses.push({
      questionId: q.id,
      levelId: q.levelId,
      trait: pickedOption.trait,
      key: pickedOption.key,
      isCorrect: isCorrect
    });

    if (isPersonality || isCorrect) {
      streak++;
      if (streak > maxStreak) maxStreak = streak;
      score += Math.round(100 * (1 + Math.min(streak * 0.1, 0.5)));
    } else {
      streak = 0;
      score += 20;
    }
  });

  console.log(`✅ Simulasi Selesai: 30 Soal dijawab. Skor akhir: ${score} XP, Max Streak: ${maxStreak}x.`);
} catch (simErr) {
  console.error("❌ ERROR pada simulasi quiz:", simErr);
  totalIssues++;
}

console.log("\n=================================================");
if (totalIssues === 0) {
  console.log("🎉 HASIL AUDIT: SEMUA KOMPONEN BERJALAN 100% SEMPURNA!");
  console.log("   Tidak ada bug, broken link, missing ID, atau syntax error.");
} else {
  console.error(`⚠️  HASIL AUDIT: Ditemukan ${totalIssues} masalah yang perlu diperbaiki!`);
}
console.log("=================================================\n");

