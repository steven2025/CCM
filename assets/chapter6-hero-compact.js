(() => {
 const hero=document.getElementById('heroBox');if(!hero)return;
 const titles=[
 ['Cross-Cultural Management of Global Compensation','全球薪酬体系的跨文化管理','การจัดการค่าตอบแทนระดับโลกในบริบทข้ามวัฒนธรรม','Gestion interculturelle de la rémunération mondiale','Manajemen Lintas Budaya dalam Sistem Kompensasi Global','ການຄຸ້ມຄອງຄ່າຕອບແທນລະດັບໂລກໃນບໍລິບົດຂ້າມວັດທະນະທໍາ','عالمی معاوضے کا بین الثقافتی انتظام'],
 ['From Shenzhen to Tokyo to Bangkok: Compensation as Translation','从深圳到东京到曼谷：薪酬是一门翻译学','จากเซินเจิ้นสู่โตเกียวและกรุงเทพฯ: ค่าตอบแทนคือศาสตร์แห่งการแปล','De Shenzhen à Tokyo et Bangkok : la rémunération comme traduction','Dari Shenzhen ke Tokyo hingga Bangkok: Kompensasi sebagai Penerjemahan','ຈາກເຊີນເຈິ້ນສູ່ໂຕກຽວແລະບາງກອກ: ຄ່າຕອບແທນແມ່ນສາດແຫ່ງການແປ','شینژن سے ٹوکیو اور بنکاک تک: معاوضہ بطور ترجمہ'],
 ['Two Acquisitions, Two Integration Challenges','两次并购，两种融合难题','การควบรวมกิจการสองครั้ง กับความท้าทายในการบูรณาการสองแบบ','Deux acquisitions, deux défis d’intégration','Dua Akuisisi, Dua Tantangan Integrasi','ການຊື້ກິດຈະການສອງຄັ້ງ ກັບສິ່ງທ້າທາຍໃນການປະສານສອງແບບ','دو حصول، انضمام کے دو چیلنج'],
 ['PCN · HCN · TCN: Who Is Sent Abroad, and Who Stays?','PCN · HCN · TCN：谁被派出去，谁被留下来','PCN · HCN · TCN: ใครถูกส่งไปต่างประเทศ และใครอยู่ต่อ?','PCN · HCN · TCN : qui part à l’étranger et qui reste ?','PCN · HCN · TCN: Siapa yang Ditugaskan ke Luar Negeri dan Siapa yang Tetap Tinggal?','PCN · HCN · TCN: ໃຜຖືກສົ່ງໄປຕ່າງປະເທດ ແລະໃຜຢູ່ຕໍ່?','PCN · HCN · TCN: کسے بیرونِ ملک بھیجا جاتا ہے اور کون وہیں رہتا ہے؟'],
 ['The Balance Sheet Approach: Every Component Matters','平衡表法：每一项都有讲究','แนวทางงบดุลค่าตอบแทน: ทุกองค์ประกอบมีความสำคัญ','L’approche du bilan : chaque composante compte','Pendekatan Neraca: Setiap Komponen Penting','ວິທີການດຸນດ່ຽງຄ່າຕອບແທນ: ທຸກອົງປະກອບລ້ວນສໍາຄັນ','بیلنس شیٹ طریقہ: ہر جزو اہم ہے'],
 ['Design Compensation That Supports Assignment and Repatriation','为外派者设计一份走得出去、回得来的薪酬','ออกแบบค่าตอบแทนที่รองรับทั้งการไปปฏิบัติงานต่างประเทศและการกลับประเทศ','Concevoir une rémunération qui accompagne l’expatriation et le retour','Merancang Kompensasi yang Mendukung Penugasan ke Luar Negeri dan Kepulangan','ອອກແບບຄ່າຕອບແທນທີ່ຮອງຮັບທັງການໄປເຮັດວຽກຕ່າງປະເທດແລະການກັບຄືນ','ایسا معاوضہ تیار کریں جو بیرونِ ملک تعیناتی اور وطن واپسی میں معاون ہو']
 ];
 const nodes=[hero.querySelector('.hero-head h2'),...hero.querySelectorAll('.hero-title')];
 const skip=hero.querySelector('#heroSkip');if(skip){skip.setAttribute('data-bilingual-skip','');skip.textContent='Skip →';}
 const keys=['en','zh','th','fr','id','lo','ur'];
 for(const el of [hero.querySelector('.eyebrow'),...hero.querySelectorAll('.hero-kicker')]){el.setAttribute('data-bilingual-skip','');const raw=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(raw)el.textContent=raw;}
 nodes.forEach(el=>el.setAttribute('data-bilingual-skip',''));
 function render(){const lang=document.querySelector('#course-bilingual-language')?.value||'zh',index=Math.max(1,keys.indexOf(lang));nodes.forEach((el,i)=>{el.replaceChildren();for(const k of [0,index]){const line=document.createElement('span');line.className='hero-language-line';line.lang=keys[k];if(keys[k]==='ur')line.dir='rtl';line.textContent=titles[i][k];el.append(line);}});}
 document.querySelector('#course-bilingual-language')?.addEventListener('change',render);render();
})();
