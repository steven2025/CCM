/* Page 48: compact bilingual labels. Original cells, rating handlers and notes stay intact. */
(() => {
  const page=document.querySelector('.slide[data-slide="40"]');if(!page)return;
  const picker=document.getElementById('chapter3Language'),languages=['zh-CN','en','th','fr','id','lo','ur'];
  // Chinese, English, Thai, French, Indonesian, Lao, Urdu.
  const rows=[
    ['接触行为','Physical contact','การสัมผัส','Contact physique','Kontak fisik','ການສຳຜັດ','جسمانی رابطہ'],
    ['陌生同龄','Unfamiliar peer','คนวัยใกล้เคียงที่ไม่รู้จัก','Personne du même âge inconnue','Sebaya yang tidak dikenal','ຄົນໄວໃກ້ຄຽງທີ່ບໍ່ຮູ້ຈັກ','ہم عمر اجنبی'],
    ['陌生长辈','Unfamiliar older person','ผู้มีอายุมากกว่าที่ไม่รู้จัก','Personne plus âgée inconnue','Orang lebih tua yang tidak dikenal','ຄົນອາຍຸຫຼາຍກວ່າທີ່ບໍ່ຮູ້ຈັກ','عمر میں بڑا اجنبی'],
    ['熟悉同龄','Familiar peer','คนวัยใกล้เคียงที่รู้จัก','Personne du même âge connue','Sebaya yang dikenal','ຄົນໄວໃກ້ຄຽງທີ່ຮູ້ຈັກ','ہم عمر واقف شخص'],
    ['熟悉长辈','Familiar older person','ผู้มีอายุมากกว่าที่รู้จัก','Personne plus âgée connue','Orang lebih tua yang dikenal','ຄົນອາຍຸຫຼາຍກວ່າທີ່ຮູ້ຈັກ','عمر میں بڑا واقف شخص'],
    ['拍肩膀','Patting the shoulder','ตบไหล่เบา ๆ','Tapoter l’épaule','Menepuk bahu','ຕົບບ່າເບົາໆ','کندھے پر تھپکی دینا'],
    ['摸头','Touching the head','สัมผัสศีรษะ','Toucher la tête','Menyentuh kepala','ສຳຜັດຫົວ','سر کو چھونا'],
    ['握手','Shaking hands','จับมือ','Serrer la main','Berjabat tangan','ຈັບມື','ہاتھ ملانا'],
    ['搂腰','Arm around the waist','โอบเอว','Passer le bras autour de la taille','Merangkul pinggang','ໂອບແອວ','کمر کے گرد بازو ڈالنا'],
    ['耳语','Whispering in the ear','กระซิบข้างหู','Chuchoter à l’oreille','Berbisik di telinga','ກະຊິບຂ້າງຫູ','کان میں سرگوشی کرنا'],
    ['Part 1：同性之间','Part 1: Same-gender contact','ส่วนที่ 1: การสัมผัสระหว่างเพศเดียวกัน','Partie 1 : contacts entre personnes du même genre','Bagian 1: Kontak sesama gender','ພາກ 1: ການສຳຜັດລະຫວ່າງເພດດຽວກັນ','حصہ 1: ہم جنس افراد کے درمیان رابطہ'],
    ['Part 2：异性之间','Part 2: Opposite-gender contact','ส่วนที่ 2: การสัมผัสระหว่างเพศตรงข้าม','Partie 2 : contacts entre personnes de genres différents','Bagian 2: Kontak berbeda gender','ພາກ 2: ການສຳຜັດລະຫວ່າງຕ່າງເພດ','حصہ 2: مخالف جنس کے افراد کے درمیان رابطہ'],
    ['你的性别：','Your gender:','เพศของคุณ:','Votre genre :','Gender Anda:','ເພດຂອງທ່ານ:','آپ کی جنس:'],
    ['女生','Female','หญิง','Féminin','Perempuan','ຍິງ','خاتون'],
    ['男生','Male','ชาย','Masculin','Laki-laki','ຊາຍ','مرد'],
    ['你的身体距离画像','Your physical-contact profile','รูปแบบการยอมรับการสัมผัสของคุณ','Votre profil de contact physique','Profil kontak fisik Anda','ຮູບແບບການຍອມຮັບການສຳຜັດຂອງທ່ານ','جسمانی رابطے کے بارے میں آپ کا خاکہ'],
    ['查看我的结果','View my results','ดูผลของฉัน','Voir mes résultats','Lihat hasil saya','ເບິ່ງຜົນຂອງຂ້ອຍ','میرے نتائج دیکھیں'],
    ['根据你的真实感受，为每种身体接触打分。','Rate how acceptable each type of physical contact would be to you.','ให้คะแนนการยอมรับการสัมผัสแต่ละแบบตามความรู้สึกจริงของคุณ','Évaluez dans quelle mesure chaque type de contact physique vous paraît acceptable.','Nilai seberapa dapat Anda menerima setiap jenis kontak fisik sesuai perasaan Anda yang sebenarnya.','ໃຫ້ຄະແນນການຍອມຮັບການສຳຜັດແຕ່ລະແບບຕາມຄວາມຮູ້ສຶກແທ້ຈິງຂອງທ່ານ.','اپنے حقیقی احساسات کے مطابق بتائیں کہ ہر قسم کا جسمانی رابطہ آپ کے لیے کتنا قابلِ قبول ہے۔'],
    ['1 = 完全不接受','1 = Not at all acceptable','1 = ยอมรับไม่ได้เลย','1 = Pas du tout acceptable','1 = Sama sekali tidak dapat diterima','1 = ຍອມຮັບບໍ່ໄດ້ເລີຍ','1 = بالکل قابلِ قبول نہیں'],
    ['2 = 不太接受','2 = Somewhat unacceptable','2 = ไม่ค่อยยอมรับ','2 = Plutôt inacceptable','2 = Kurang dapat diterima','2 = ບໍ່ຄ່ອຍຍອມຮັບ','2 = کسی حد تک ناقابلِ قبول'],
    ['3 = 中性','3 = Neutral','3 = เป็นกลาง','3 = Neutre','3 = Netral','3 = ປານກາງ','3 = غیر جانب دار'],
    ['4 = 比较接受','4 = Somewhat acceptable','4 = ค่อนข้างยอมรับ','4 = Plutôt acceptable','4 = Cukup dapat diterima','4 = ຂ້ອນຂ້າງຍອມຮັບ','4 = کسی حد تک قابلِ قبول'],
    ['5 = 完全接受','5 = Fully acceptable','5 = ยอมรับได้อย่างเต็มที่','5 = Tout à fait acceptable','5 = Sepenuhnya dapat diterima','5 = ຍອມຮັບໄດ້ຢ່າງເຕັມທີ່','5 = مکمل طور پر قابلِ قبول'],
    ['选择完所有格子后，这里显示你的结果。','Your results will appear here after you rate the cells.','ผลของคุณจะแสดงที่นี่หลังจากให้คะแนนในช่องต่าง ๆ','Vos résultats apparaîtront ici après votre évaluation.','Hasil Anda akan muncul di sini setelah Anda memberi nilai pada sel-sel tabel.','ຜົນຂອງທ່ານຈະສະແດງຢູ່ນີ້ຫຼັງຈາກໃຫ້ຄະແນນໃນຊ່ອງຕ່າງໆ.','خانوں میں درجہ بندی کرنے کے بعد آپ کے نتائج یہاں ظاہر ہوں گے۔'],
    ['同性平均得分','Same-gender average','คะแนนเฉลี่ยสำหรับเพศเดียวกัน','Moyenne — même genre','Rata-rata sesama gender','ຄະແນນສະເລ່ຍສຳລັບເພດດຽວກັນ','ہم جنس رابطے کا اوسط'],
    ['异性平均得分','Opposite-gender average','คะแนนเฉลี่ยสำหรับเพศตรงข้าม','Moyenne — genre différent','Rata-rata berbeda gender','ຄະແນນສະເລ່ຍສຳລັບຕ່າງເພດ','مخالف جنس سے رابطے کا اوسط'],
    ['开放型（身体接触接受度高）','High acceptance of physical contact','ยอมรับการสัมผัสได้มาก','Forte acceptation du contact physique','Penerimaan kontak fisik tinggi','ຍອມຮັບການສຳຜັດໄດ້ຫຼາຍ','جسمانی رابطے کی زیادہ قبولیت'],
    ['中间型','Moderate acceptance','ยอมรับในระดับปานกลาง','Acceptation modérée','Penerimaan sedang','ຍອມຮັບໃນລະດັບປານກາງ','درمیانی قبولیت'],
    ['保守型（身体接触接受度低）','Low acceptance of physical contact','ยอมรับการสัมผัสได้น้อย','Faible acceptation du contact physique','Penerimaan kontak fisik rendah','ຍອມຮັບການສຳຜັດໄດ້ໜ້ອຍ','جسمانی رابطے کی کم قبولیت'],
    ['你是女生。跨文化研究显示，女性通常在异性身体接触上比男性更谨慎。','You selected female. Cross-cultural research suggests that women are often more cautious than men about physical contact with the opposite gender.','คุณเลือกเพศหญิง งานวิจัยข้ามวัฒนธรรมระบุว่าผู้หญิงมักระมัดระวังการสัมผัสกับเพศตรงข้ามมากกว่าผู้ชาย','Vous avez sélectionné le genre féminin. Les recherches interculturelles indiquent que les femmes sont souvent plus prudentes que les hommes concernant les contacts physiques avec l’autre genre.','Anda memilih perempuan. Penelitian lintas budaya menunjukkan bahwa perempuan sering lebih berhati-hati daripada laki-laki dalam kontak fisik dengan lawan jenis.','ທ່ານເລືອກເພດຍິງ. ການຄົ້ນຄວ້າຂ້າມວັດທະນະທຳຊີ້ວ່າຜູ້ຍິງມັກລະມັດລະວັງການສຳຜັດກັບເພດກົງກັນຂ້າມຫຼາຍກວ່າຜູ້ຊາຍ.','آپ نے خاتون منتخب کیا ہے۔ بین الثقافتی تحقیق کے مطابق خواتین اکثر مخالف جنس سے جسمانی رابطے میں مردوں سے زیادہ محتاط ہوتی ہیں۔'],
    ['你是男生。跨文化研究显示，男性通常在同性身体接触上的接受度差异更大。','You selected male. Cross-cultural research suggests greater variation in men’s acceptance of physical contact with the same gender.','คุณเลือกเพศชาย งานวิจัยข้ามวัฒนธรรมระบุว่าการยอมรับการสัมผัสระหว่างเพศเดียวกันของผู้ชายมักมีความแตกต่างมากกว่า','Vous avez sélectionné le genre masculin. Les recherches interculturelles indiquent une plus grande variation de l’acceptation, chez les hommes, des contacts physiques avec des personnes du même genre.','Anda memilih laki-laki. Penelitian lintas budaya menunjukkan variasi yang lebih besar dalam penerimaan laki-laki terhadap kontak fisik dengan sesama gender.','ທ່ານເລືອກເພດຊາຍ. ການຄົ້ນຄວ້າຂ້າມວັດທະນະທຳຊີ້ວ່າຜູ້ຊາຍມັກມີຄວາມແຕກຕ່າງດ້ານການຍອມຮັບການສຳຜັດກັບເພດດຽວກັນຫຼາຍກວ່າ.','آپ نے مرد منتخب کیا ہے۔ بین الثقافتی تحقیق کے مطابق مردوں میں ہم جنس افراد سے جسمانی رابطے کی قبولیت میں عموماً زیادہ فرق پایا جاتا ہے۔'],
    ['反思：哪些格子你打了最低分？这和你自己的文化背景一致吗？','Reflect: Which cells received your lowest ratings? How do these relate to your cultural background?','สะท้อนคิด: คุณให้คะแนนต่ำที่สุดในช่องใดบ้าง? สิ่งนี้สัมพันธ์กับภูมิหลังทางวัฒนธรรมของคุณอย่างไร?','Réflexion : À quelles cases avez-vous attribué les notes les plus faibles ? Quel lien faites-vous avec votre contexte culturel ?','Refleksi: Sel mana yang Anda beri nilai terendah? Bagaimana kaitannya dengan latar belakang budaya Anda?','ສະທ້ອນຄິດ: ຊ່ອງໃດທີ່ທ່ານໃຫ້ຄະແນນຕ່ຳທີ່ສຸດ? ສິ່ງນີ້ກ່ຽວຂ້ອງກັບພື້ນຫຼັງທາງວັດທະນະທຳຂອງທ່ານແນວໃດ?','غور کریں: آپ نے کن خانوں میں سب سے کم نمبر دیے؟ ان کا آپ کے ثقافتی پس منظر سے کیا تعلق ہے؟']
  ];
  const dictionary=Object.fromEntries(rows.map(row=>[row[0],row]));
  let snapshot=null;
  function pair(key){const lang=picker?.value||'zh-CN',index=languages.indexOf(lang),group=document.createElement('span');group.className='bd-inline-pair';for(const i of [1,index<0?0:index]){const line=document.createElement('span');line.className=i===1?'bd-en':'bd-local';line.lang=languages[i];line.dir=i===6?'rtl':'ltr';line.textContent=dictionary[key][i];group.append(line);}return group;}
  const result=page.querySelector('#bdResult');result.setAttribute('data-bilingual-skip','');
  function renderResult(){result.replaceChildren();if(!snapshot){result.append(pair('选择完所有格子后，这里显示你的结果。'));return;}
    for(const [category,label] of [['same','同性平均得分'],['diff','异性平均得分']]){const score=snapshot[category],band=score>=4?'开放型（身体接触接受度高）':score>=2.5?'中间型':'保守型（身体接触接受度低）',box=document.createElement('section'),heading=document.createElement('div'),value=document.createElement('b');box.className='bd-profile-score';heading.className='bd-profile-heading';value.textContent=score+' / 5';heading.append(pair(label),value);box.append(heading,pair(band));result.append(box);}
    const note=document.createElement('p');note.className='bd-profile-reflection';note.append(pair(snapshot.gender==='F'?'你是女生。跨文化研究显示，女性通常在异性身体接触上比男性更谨慎。':'你是男生。跨文化研究显示，男性通常在同性身体接触上的接受度差异更大。'));result.append(note);
    const reflection=document.createElement('p');reflection.className='bd-profile-reflection';reflection.append(pair('反思：哪些格子你打了最低分？这和你自己的文化背景一致吗？'));result.append(reflection);
  }
  function update(){
    for(const host of page.querySelectorAll('[data-bd-label]'))host.replaceChildren(pair(host.dataset.bdLabel));
    const instructions=page.querySelector('#bdCompactInstructions');instructions.replaceChildren(pair('根据你的真实感受，为每种身体接触打分。'));
    const scale=document.createElement('div');scale.className='bd-compact-scale';for(const key of ['1 = 完全不接受','2 = 不太接受','3 = 中性','4 = 比较接受','5 = 完全接受']){const chip=document.createElement('span');chip.append(pair(key));scale.append(chip);}instructions.append(scale);renderResult();
  }
  page.querySelector('#bdSubmit').addEventListener('click',()=>{snapshot={gender:page.querySelector('[name=bdGender]:checked').value};for(const category of ['same','diff']){const values=[...page.querySelectorAll(`[data-cat="${category}"] .bd-btn.selected`)].map(btn=>Number(btn.dataset.val));snapshot[category]=values.length?(values.reduce((a,b)=>a+b,0)/values.length).toFixed(1):0;}renderResult();});
  picker?.addEventListener('change',update);update();
})();
