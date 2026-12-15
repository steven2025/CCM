(() => {
  const languages = ['en', 'zh-CN', 'th', 'fr', 'id', 'lo', 'ur'];
  const picker = document.getElementById('chapter3Language');
  const rows = Object.fromEntries([
    "ctxTitle|Decode These Workplace Lines|解码中国职场话|ถอดความคำพูดในที่ทำงานของจีน|Décoder les expressions au travail en Chine|Menafsirkan ungkapan di tempat kerja di Tiongkok|ຖອດຄວາມຄຳເວົ້າໃນບ່ອນເຮັດວຽກຂອງຈີນ|چینی دفتری جملوں کا مفہوم سمجھیں",
    "ctxColumn|High-context phrase|高语境原话|คำพูดแบบบริบทสูง|Expression à contexte fort|Ungkapan berkonteks tinggi|ຄຳເວົ້າແບບບໍລິບົດສູງ|زیادہ سیاقی جملہ",
    "c2|“Let’s look into it later.”|“我们回头再研究一下。”|“ไว้ค่อยพิจารณาเรื่องนี้อีกที”|« Nous examinerons cela plus tard. »|“Nanti kita kaji lagi.”|“ໄວ້ເຮົາຄ່ອຍພິຈາລະນາອີກເທື່ອ.”|”اس پر بعد میں غور کریں گے۔“",
    "c4|“You’re a smart person.”|“你是个聪明人。”|“คุณเป็นคนฉลาด”|« Vous êtes quelqu’un d’intelligent. »|“Anda orang yang cerdas.”|“ເຈົ້າເປັນຄົນສະຫຼາດ.”|”آپ سمجھ دار ہیں۔“",
    "ctx1|Don’t count on me getting it done.|别指望我能做成。|อย่าเพิ่งคาดหวังว่าฉันจะทำสำเร็จ|Ne comptez pas sur moi pour y arriver.|Jangan mengandalkan saya untuk menyelesaikannya.|ຢ່າຫວັງວ່າຂ້ອຍຈະເຮັດສຳເລັດ.|مجھ سے یہ کام ہو جانے کی توقع نہ رکھیں۔",
    "ctx2|Let’s not bring this up again.|这事别再提了。|อย่าหยิบเรื่องนี้มาพูดอีก|N’en reparlons plus.|Jangan bahas hal ini lagi.|ຢ່າຍົກເລື່ອງນີ້ມາເວົ້າອີກ.|یہ بات دوبارہ نہ چھیڑیں۔",
    "ctx3|You should understand what I mean without my spelling it out.|你应该懂我的意思，不用我说明。|คุณน่าจะเข้าใจว่าฉันหมายถึงอะไรโดยไม่ต้องพูดให้ชัด|Vous devriez comprendre ce que je veux dire sans que je l’explique.|Anda seharusnya menangkap maksud saya tanpa perlu saya jelaskan.|ເຈົ້າຄວນເຂົ້າໃຈຄວາມໝາຍຂອງຂ້ອຍໂດຍບໍ່ຕ້ອງອະທິບາຍ.|میں کھول کر نہ بھی بتاؤں تو آپ کو میرا مطلب سمجھ آ جانا چاہیے۔",
    "ctx4|I actually disagree.|其实我不同意。|จริง ๆ แล้วฉันไม่เห็นด้วย|En réalité, je ne suis pas d’accord.|Sebenarnya saya tidak setuju.|ແທ້ຈິງແລ້ວຂ້ອຍບໍ່ເຫັນດີ.|درحقیقت میں متفق نہیں۔",
    "trial|Try It First|试错|ลองตอบก่อน|Essayez d’abord|Coba dulu|ລອງຕອບກ່ອນ|پہلے خود کوشش کریں",
    "analysis|Initial Analysis|初步解析|การวิเคราะห์เบื้องต้น|Première analyse|Analisis awal|ການວິເຄາະເບື້ອງຕົ້ນ|ابتدائی تجزیہ",
    "theory|Key Concepts|理论知识点|แนวคิดสำคัญ|Notions clés|Konsep utama|ແນວຄິດສຳຄັນ|اہم تصورات",
    "reflect|Reflection|反思|การสะท้อนคิด|Réflexion|Refleksi|ການສະທ້ອນຄິດ|غور و فکر",
    "see|View the analysis|查看解析|ดูการวิเคราะห์|Voir l’analyse|Lihat analisis|ເບິ່ງການວິເຄາະ|تجزیہ دیکھیں",
    "firstTen|The First Ten Minutes|前十分钟聊什么|สิบนาทีแรกจะคุยเรื่องอะไร|Les dix premières minutes|Sepuluh menit pertama|ສິບນາທີທຳອິດຈະລົມຫຍັງ|پہلے دس منٹ میں کیا بات کریں؟",
    "stuttgart|You fly to Stuttgart to meet a German client for the first time. You sit down across from each other, and neither of you speaks.|你飞到斯图加特，第一次见德国客户。两人相对坐下，一时都没开口。|คุณบินไปสตุทท์การ์ทเพื่อพบลูกค้าชาวเยอรมันครั้งแรก ทั้งสองนั่งตรงข้ามกันและยังไม่พูดอะไร|Vous vous rendez à Stuttgart pour rencontrer un client allemand pour la première fois. Vous vous asseyez face à face, en silence.|Anda terbang ke Stuttgart untuk pertama kali menemui klien asal Jerman. Anda duduk berhadapan dan sama-sama terdiam.|ເຈົ້າບິນໄປສະຕຸດກາດເພື່ອພົບລູກຄ້າຊາວເຢຍລະມັນຄັ້ງທຳອິດ. ທັງສອງນັ່ງປະເຊີນໜ້າກັນ ແຕ່ຍັງບໍ່ມີໃຜເວົ້າ.|آپ پہلی بار ایک جرمن گاہک سے ملنے شٹٹ گارٹ جاتے ہیں۔ دونوں آمنے سامنے بیٹھتے ہیں اور خاموش رہتے ہیں۔",
    "manager|Challenge 1 · You are the Chinese manager|挑战一 · 你是中方经理|โจทย์ 1 · คุณเป็นผู้จัดการฝ่ายจีน|Défi 1 · Vous êtes le responsable chinois|Tantangan 1 · Anda manajer dari pihak Tiongkok|ໂຈດ 1 · ເຈົ້າເປັນຜູ້ຈັດການຝ່າຍຈີນ|مرحلہ 1 · آپ چینی فریق کے مینیجر ہیں",
    "client|Challenge 2 · You are the German client|挑战二 · 你是德国客户|โจทย์ 2 · คุณเป็นลูกค้าชาวเยอรมัน|Défi 2 · Vous êtes le client allemand|Tantangan 2 · Anda klien asal Jerman|ໂຈດ 2 · ເຈົ້າເປັນລູກຄ້າຊາວເຢຍລະມັນ|مرحلہ 2 · آپ جرمن گاہک ہیں",
    "open|You speak first. What do you talk about?|你先开口，聊什么？|คุณเป็นฝ่ายเริ่มพูด จะคุยเรื่องอะไร?|Vous prenez la parole en premier. De quoi parlez-vous ?|Anda membuka percakapan. Apa yang Anda bahas?|ເຈົ້າເລີ່ມເວົ້າກ່ອນ. ຈະລົມເລື່ອງຫຍັງ?|آپ بات شروع کرتے ہیں۔ کس موضوع پر بات کریں گے؟",
    "expect|What would you like the Chinese manager to bring up first?|你希望中方经理先聊什么？|คุณอยากให้ผู้จัดการฝ่ายจีนเริ่มพูดเรื่องอะไร?|Quel sujet souhaitez-vous que le responsable chinois aborde en premier ?|Apa yang Anda ingin manajer dari pihak Tiongkok bahas terlebih dahulu?|ເຈົ້າຢາກໃຫ້ຜູ້ຈັດການຝ່າຍຈີນເລີ່ມລົມເລື່ອງຫຍັງ?|آپ چاہتے ہیں کہ چینی مینیجر پہلے کس موضوع پر بات کرے؟",
    "deal|Get straight to contract terms and pricing.|直接谈合同条款和价格。|คุยเงื่อนไขสัญญาและราคาโดยตรง|Aborder directement les clauses du contrat et les prix.|Langsung bahas ketentuan kontrak dan harga.|ເຂົ້າເລື່ອງເງື່ອນໄຂສັນຍາແລະລາຄາເລີຍ.|سیدھا معاہدے کی شرائط اور قیمت پر بات کریں۔",
    "chat|Talk about family, travel or weekend plans.|聊聊家庭、旅行或周末怎么过。|คุยเรื่องครอบครัว การเดินทาง หรือแผนวันหยุดสุดสัปดาห์|Parler de la famille, des voyages ou du programme du week-end.|Bicarakan keluarga, perjalanan, atau rencana akhir pekan.|ລົມເລື່ອງຄອບຄົວ, ການເດີນທາງ ຫຼື ແຜນທ້າຍອາທິດ.|خاندان، سفر یا ہفتے کے آخر کے منصوبوں پر بات کریں۔",
    "profile|Introduce the company’s capabilities, size and past projects.|先介绍公司实力、规模和过往项目。|แนะนำศักยภาพ ขนาด และผลงานที่ผ่านมาของบริษัท|Présenter les capacités, la taille et les projets passés de l’entreprise.|Perkenalkan kemampuan, skala, dan proyek perusahaan sebelumnya.|ແນະນຳຄວາມສາມາດ, ຂະໜາດ ແລະໂຄງການຜ່ານມາຂອງບໍລິສັດ.|کمپنی کی صلاحیت، حجم اور گزشتہ منصوبوں کا تعارف کرائیں۔",
    "business|Get straight to business and terms.|直接谈业务和条款。|คุยเรื่องธุรกิจและเงื่อนไขทันที|Passer directement aux affaires et aux conditions.|Langsung bahas bisnis dan ketentuannya.|ເຂົ້າເລື່ອງທຸລະກິດແລະເງື່ອນໄຂເລີຍ.|سیدھا کاروبار اور شرائط کی بات کریں۔",
    "rapport|Start with small talk to build rapport.|先寒暄，建立关系。|เริ่มคุยเรื่องทั่วไปเพื่อสร้างความคุ้นเคย|Commencer par quelques échanges informels pour établir le contact.|Mulai dengan obrolan ringan untuk membangun hubungan.|ເລີ່ມລົມເລື່ອງທົ່ວໄປເພື່ອສ້າງຄວາມຄຸ້ນເຄີຍ.|تعلقات بنانے کے لیے پہلے ہلکی پھلکی گفتگو کریں۔",
    "depends|It depends. I don’t mind how we start.|看情况，不介意先聊什么。|แล้วแต่สถานการณ์ เริ่มเรื่องอะไรก็ได้|Cela dépend. Le sujet d’ouverture m’importe peu.|Tergantung situasinya. Saya tidak keberatan topik apa pun sebagai pembuka.|ແລ້ວແຕ່ສະຖານະການ. ຂ້ອຍບໍ່ຕິດໃຈວ່າຈະເລີ່ມລົມເລື່ອງຫຍັງ.|یہ صورت حال پر ہے۔ گفتگو کسی بھی موضوع سے شروع ہو سکتی ہے۔",
    "relTask|Relationship First vs. Task First|先建关系还是先谈事|สร้างความสัมพันธ์ก่อนหรือคุยงานก่อน|La relation d’abord ou la tâche d’abord ?|Hubungan dulu atau urusan kerja dulu?|ສ້າງສາຍສຳພັນກ່ອນ ຫຼື ລົມວຽກກ່ອນ?|پہلے تعلق بنائیں یا کام کی بات کریں؟",
    "dealWhy|Opening with terms suits a client who expects a task-focused meeting. A partner who values rapport first may find it abrupt.|直接谈条款符合任务导向客户的预期。重视先建立关系的伙伴可能会觉得生硬。|การเริ่มด้วยเงื่อนไขเหมาะกับลูกค้าที่คาดว่าจะคุยงานทันที ส่วนคู่ค้าที่อยากสร้างความคุ้นเคยก่อนอาจรู้สึกว่าห้วนเกินไป|Commencer par les conditions convient à un client qui souhaite aller droit au but. Un partenaire qui privilégie la relation peut trouver cette entrée en matière abrupte.|Membuka dengan ketentuan cocok bagi klien yang mengutamakan urusan kerja. Mitra yang mendahulukan hubungan mungkin merasa cara itu terlalu mendadak.|ການເລີ່ມດ້ວຍເງື່ອນໄຂເໝາະກັບລູກຄ້າທີ່ຢາກລົມວຽກໂດຍກົງ. ຄູ່ຮ່ວມງານທີ່ເນັ້ນສາຍສຳພັນກ່ອນອາດຮູ້ສຶກວ່າຫ້ວນເກີນໄປ.|شرائط سے آغاز کام پر توجہ رکھنے والے گاہک کے لیے موزوں ہے۔ پہلے تعلق کو اہمیت دینے والے شریک کو یہ انداز خشک لگ سکتا ہے۔",
    "chatWhy|Small talk can build rapport. In this scenario, the German client expects you to get to business sooner.|寒暄有助于建立关系。这个情境中的德国客户期待更早进入正题。|การคุยเรื่องทั่วไปช่วยสร้างความคุ้นเคย แต่ลูกค้าชาวเยอรมันในกรณีนี้คาดว่าจะเข้าเรื่องเร็วขึ้น|L’échange informel aide à établir le contact. Dans ce scénario, le client allemand s’attend à aborder les affaires plus tôt.|Obrolan ringan dapat membangun hubungan. Dalam skenario ini, klien asal Jerman berharap pembicaraan segera masuk ke urusan bisnis.|ການລົມເລື່ອງທົ່ວໄປຊ່ວຍສ້າງຄວາມຄຸ້ນເຄີຍ. ໃນເຫດການນີ້ ລູກຄ້າຊາວເຢຍລະມັນຢາກເຂົ້າເລື່ອງວຽກໄວກວ່າ.|ہلکی پھلکی گفتگو تعلق قائم کرنے میں مدد دیتی ہے۔ اس صورت حال میں جرمن گاہک جلد کاروبار کی بات کرنا چاہتا ہے۔",
    "profileWhy|A company introduction is a softer opening than discussing terms, but it still puts the task first. A relationship-first opening gives people time to get acquainted.|介绍公司比直接谈条款更缓和，但仍然是任务导向。关系导向的开场会先给双方留一点互相了解的时间。|การแนะนำบริษัทนุ่มนวลกว่าการเปิดด้วยเงื่อนไข แต่ยังเน้นงานเป็นหลัก หากเน้นความสัมพันธ์จะให้เวลาทั้งสองฝ่ายทำความรู้จักกันก่อน|Présenter l’entreprise est une entrée en matière plus souple que négocier les clauses, mais reste centré sur la tâche. Une approche relationnelle laisse d’abord le temps de faire connaissance.|Memperkenalkan perusahaan lebih halus daripada langsung membahas ketentuan, tetapi tetap berfokus pada tugas. Pendekatan yang mengutamakan hubungan memberi waktu untuk saling mengenal.|ການແນະນຳບໍລິສັດອ່ອນໂຍນກວ່າເລີ່ມດ້ວຍເງື່ອນໄຂ ແຕ່ຍັງເນັ້ນວຽກກ່ອນ. ຖ້າເນັ້ນສາຍສຳພັນ ຈະໃຫ້ທັງສອງຝ່າຍມີເວລາຮູ້ຈັກກັນກ່ອນ.|کمپنی کا تعارف شرائط سے آغاز کی نسبت نرم ہے، مگر توجہ اب بھی کام پر ہے۔ تعلق کو مقدم رکھنے والا انداز پہلے ایک دوسرے کو جاننے کا وقت دیتا ہے۔",
    "trust|Before doing business, do you build trust by getting to know each other or by demonstrating your capabilities?|谈生意之前，你会先通过相互了解建立信任，还是先展示自己的能力？|ก่อนคุยธุรกิจ คุณสร้างความไว้วางใจด้วยการทำความรู้จักกันหรือด้วยการแสดงความสามารถ?|Avant de parler affaires, bâtissez-vous la confiance en faisant connaissance ou en démontrant vos compétences ?|Sebelum berbisnis, apakah Anda membangun kepercayaan dengan saling mengenal atau dengan menunjukkan kemampuan?|ກ່ອນລົມທຸລະກິດ ເຈົ້າສ້າງຄວາມໄວ້ໃຈດ້ວຍການຮູ້ຈັກກັນ ຫຼື ສະແດງຄວາມສາມາດ?|کاروبار سے پہلے آپ ایک دوسرے کو جان کر اعتماد بناتے ہیں یا اپنی صلاحیت دکھا کر؟",
    "orientation|Relationship vs. Task Orientation|关系导向与任务导向|การมุ่งความสัมพันธ์และการมุ่งงาน|Orientation relationnelle et orientation vers la tâche|Orientasi hubungan dan orientasi tugas|ການເນັ້ນສາຍສຳພັນ ແລະ ການເນັ້ນວຽກ|تعلقات اور کام کی طرف رجحان",
    "rel|Relationship-oriented|关系导向|มุ่งความสัมพันธ์|Orientation relationnelle|Berorientasi hubungan|ເນັ້ນສາຍສຳພັນ|تعلقات پر توجہ",
    "task|Task-oriented|任务导向|มุ่งงาน|Orientation vers la tâche|Berorientasi tugas|ເນັ້ນວຽກ|کام پر توجہ",
    "relDesc|Get to know people first. Pay attention to the atmosphere and allow time for the conversation.|先人后事，注重气氛，给对方留充裕时间。|ทำความรู้จักกันก่อน ใส่ใจบรรยากาศ และเผื่อเวลาสำหรับการพูดคุย|Faire connaissance d’abord, soigner l’ambiance et laisser du temps à l’échange.|Kenali orangnya terlebih dahulu, perhatikan suasana, dan luangkan waktu untuk percakapan.|ຮູ້ຈັກກັນກ່ອນ, ໃສ່ໃຈບັນຍາກາດ ແລະ ເຜື່ອເວລາສົນທະນາ.|پہلے لوگوں کو جانیں، ماحول کا خیال رکھیں اور گفتگو کے لیے وقت دیں۔",
    "taskDesc|Start with the task. Be direct and efficient, and respect each other’s time.|先谈事，直接高效，珍惜彼此的时间。|เริ่มจากงาน พูดตรงประเด็นอย่างมีประสิทธิภาพ และเคารพเวลาของกันและกัน|Aborder d’abord la tâche, être direct et efficace, et respecter le temps de chacun.|Mulai dari tugas, bicara langsung dan efisien, serta hargai waktu masing-masing.|ລົມວຽກກ່ອນ, ເວົ້າກົງປະເດັນ ແລະ ເຄົາລົບເວລາຂອງກັນ.|پہلے کام کی بات کریں، براہِ راست اور مؤثر انداز اپنائیں اور ایک دوسرے کے وقت کا احترام کریں۔",
    "lpcTitle|LPC scale instructions|LPC 量表指引|วิธีทำแบบประเมิน LPC|Consignes de l’échelle LPC|Petunjuk skala LPC|ຄຳແນະນຳມາດວັດ LPC|LPC پیمانے کی ہدایات",
    "lpcIntro|Fiedler’s Least Preferred Coworker (LPC) scale explores leadership orientation. Think of the colleague, classmate or partner you found hardest to work with. For each pair of adjectives, select the rating that best describes that person in your experience.|菲德勒的最难共事者（LPC）量表用于了解领导风格倾向。回想你最难合作的一位同事、同学或伙伴，在每组形容词中选出最符合你对这个人感受的分数。|มาตรวัดเพื่อนร่วมงานที่อยากร่วมงานด้วยน้อยที่สุด (LPC) ของฟีดเลอร์ใช้สำรวจแนวโน้มรูปแบบการนำ ให้นึกถึงเพื่อนร่วมงาน เพื่อนร่วมชั้น หรือคู่ร่วมงานที่ร่วมงานด้วยยากที่สุด แล้วให้คะแนนแต่ละคู่คำคุณศัพท์ตามประสบการณ์ของคุณ|L’échelle du collaborateur le moins apprécié (LPC) de Fiedler explore l’orientation du leadership. Pensez au collègue, camarade ou partenaire avec qui il vous a été le plus difficile de travailler. Pour chaque paire d’adjectifs, choisissez la note qui décrit le mieux cette personne selon votre expérience.|Skala rekan kerja yang paling tidak disukai (LPC) dari Fiedler menelaah orientasi kepemimpinan. Ingat rekan kerja, teman sekelas, atau mitra yang paling sulit diajak bekerja sama. Untuk setiap pasangan kata sifat, pilih nilai yang paling menggambarkan orang itu menurut pengalaman Anda.|ມາດວັດ LPC ຂອງ Fiedler ໃຊ້ສຳຫຼວດແນວໂນ້ມການນຳພາ. ໃຫ້ນຶກເຖິງເພື່ອນຮ່ວມງານ, ເພື່ອນຮ່ວມຫ້ອງ ຫຼື ຄູ່ຮ່ວມງານທີ່ເຮັດວຽກນຳຍາກທີ່ສຸດ. ເລືອກຄະແນນໃນແຕ່ລະຄູ່ຄຳຄຸນນາມຕາມປະສົບການຂອງເຈົ້າ.|فیڈلر کا سب سے کم پسندیدہ ساتھی (LPC) پیمانہ قیادت کے رجحان کا جائزہ لیتا ہے۔ اس ساتھی، ہم جماعت یا شریک کو یاد کریں جس کے ساتھ کام کرنا سب سے مشکل تھا۔ ہر جوڑے میں وہ درجہ چنیں جو آپ کے تجربے میں اس شخص کی بہترین عکاسی کرے۔",
    "submit|Submit results|提交结果|ส่งผลประเมิน|Valider les résultats|Kirim hasil|ສົ່ງຜົນປະເມີນ|نتیجہ جمع کریں",
    "score|Score|得分|คะแนน|Score|Skor|ຄະແນນ|اسکور",
    "bands|Score interpretation|评分标准|การแปลผลคะแนน|Interprétation du score|Interpretasi skor|ການແປຜົນຄະແນນ|اسکور کی تشریح",
    "missing|Please rate the remaining {n} item(s) before submitting.|还有 {n} 组未评分，请选完再提交。|กรุณาให้คะแนนอีก {n} ข้อก่อนส่ง|Évaluez les {n} élément(s) restant(s) avant de valider.|Beri nilai pada {n} butir yang tersisa sebelum mengirim.|ກະລຸນາໃຫ້ຄະແນນອີກ {n} ຂໍ້ກ່ອນສົ່ງ.|جمع کرنے سے پہلے باقی {n} سوالات کی درجہ بندی کریں۔",
    "trip|Was This Trip a Success?|这次中国之行算成功吗？|การเดินทางไปจีนครั้งนี้สำเร็จหรือไม่?|Ce voyage en Chine a-t-il été un succès ?|Apakah perjalanan ke Tiongkok ini berhasil?|ການເດີນທາງໄປຈີນຄັ້ງນີ້ສຳເລັດບໍ?|کیا چین کا یہ دورہ کامیاب رہا؟",
    "john1|John is a tourism product marketing manager at Flight Centre, Australia’s largest travel retailer. He travels to China to identify cultural tourism destinations for Australian customers and reach a preliminary agreement with a partner.|John 是澳大利亚最大的旅游零售商 Flight Centre 的旅游产品市场经理。他来中国考察，任务是选出适合澳洲客户的文化旅游目的地，并与合作伙伴达成意向协议。|จอห์นเป็นผู้จัดการการตลาดผลิตภัณฑ์ท่องเที่ยวของ Flight Centre ผู้ค้าปลีกด้านการท่องเที่ยวรายใหญ่ที่สุดของออสเตรเลีย เขาไปจีนเพื่อคัดเลือกจุดหมายท่องเที่ยวเชิงวัฒนธรรมสำหรับลูกค้าชาวออสเตรเลียและบรรลุข้อตกลงเบื้องต้นกับพันธมิตร|John est responsable du marketing des produits touristiques chez Flight Centre, le plus grand distributeur de voyages australien. Il se rend en Chine pour repérer des destinations de tourisme culturel adaptées à sa clientèle et conclure un accord préliminaire avec un partenaire.|John adalah manajer pemasaran produk wisata di Flight Centre, peritel perjalanan terbesar Australia. Ia ke Tiongkok untuk memilih tujuan wisata budaya bagi pelanggan Australia dan mencapai kesepakatan awal dengan mitra.|ຈອນເປັນຜູ້ຈັດການການຕະຫຼາດສິນຄ້າທ່ອງທ່ຽວຂອງ Flight Centre, ຜູ້ຂາຍບໍລິການເດີນທາງລາຍໃຫຍ່ສຸດໃນອົດສະຕຣາລີ. ລາວໄປຈີນເພື່ອຄັດເລືອກແຫຼ່ງທ່ອງທ່ຽວວັດທະນະທຳໃຫ້ລູກຄ້າອົດສະຕຣາລີ ແລະບັນລຸຂໍ້ຕົກລົງເບື້ອງຕົ້ນກັບຄູ່ຮ່ວມງານ.|جان آسٹریلیا کے سب سے بڑے سفری خوردہ ادارے Flight Centre میں سیاحتی مصنوعات کا مارکیٹنگ مینیجر ہے۔ وہ آسٹریلوی گاہکوں کے لیے ثقافتی سیاحت کی منزلیں منتخب کرنے اور کسی شریک سے ابتدائی معاہدہ کرنے چین جاتا ہے۔",
    "john2|His Chinese partners show him several promising projects. The project owners welcome him warmly. John sees the potential of China’s cultural tourism market and makes lasting connections in the industry.|中方伙伴带他考察了多个优质项目，业主热情接待。他看到了中国文化旅游的市场潜力，也在业内结交了朋友，建立了深厚的友谊。|พันธมิตรจีนพาเขาไปดูโครงการที่มีศักยภาพหลายแห่ง เจ้าของโครงการต้อนรับอย่างอบอุ่น จอห์นเห็นศักยภาพของตลาดท่องเที่ยวเชิงวัฒนธรรมของจีนและสร้างมิตรภาพในวงการ|Ses partenaires chinois lui présentent plusieurs projets prometteurs. Les responsables l’accueillent chaleureusement. John découvre le potentiel du tourisme culturel en Chine et tisse des liens durables dans le secteur.|Mitra Tiongkok mengajaknya melihat beberapa proyek yang menjanjikan. Para pemilik menyambutnya dengan hangat. John melihat potensi pasar wisata budaya Tiongkok dan menjalin persahabatan di industri tersebut.|ຄູ່ຮ່ວມງານຝ່າຍຈີນພາລາວໄປເບິ່ງຫຼາຍໂຄງການທີ່ມີທ່າແຮງ. ເຈົ້າຂອງໂຄງການຕ້ອນຮັບຢ່າງອົບອຸ່ນ. ຈອນເຫັນທ່າແຮງຂອງຕະຫຼາດທ່ອງທ່ຽວວັດທະນະທຳຈີນ ແລະໄດ້ສ້າງມິດຕະພາບໃນວົງການ.|چینی شراکت دار اسے کئی امید افزا منصوبے دکھاتے ہیں۔ ان کے مالکان گرمجوشی سے استقبال کرتے ہیں۔ جان چین کی ثقافتی سیاحت کی گنجائش دیکھتا ہے اور صنعت میں دیرپا تعلقات بناتا ہے۔",
    "john3|Policy issues and disagreement over commercial terms prevent him from reaching an agreement with any partner. When his assignment ends, John returns home.|由于政策方面的原因，商业条件也没谈拢，他最终没能与任何一家合作伙伴达成协议。在华工作期满后，John 回国。|ปัญหาด้านนโยบายและความเห็นต่างเรื่องเงื่อนไขทางธุรกิจทำให้เขาไม่สามารถบรรลุข้อตกลงกับพันธมิตรรายใด เมื่อสิ้นสุดภารกิจจอห์นก็เดินทางกลับ|Des difficultés liées aux politiques en vigueur et un désaccord sur les conditions commerciales empêchent tout accord. À la fin de sa mission, John rentre chez lui.|Kendala kebijakan dan perbedaan mengenai syarat komersial menghalanginya mencapai kesepakatan dengan mitra mana pun. Setelah masa tugasnya berakhir, John pulang.|ບັນຫາດ້ານນະໂຍບາຍ ແລະການບໍ່ເຫັນພ້ອມໃນເງື່ອນໄຂທຸລະກິດ ເຮັດໃຫ້ລາວຕົກລົງກັບຄູ່ຮ່ວມງານລາຍໃດບໍ່ໄດ້. ເມື່ອໝົດກຳນົດວຽກ ຈອນຈຶ່ງກັບປະເທດ.|پالیسی کے مسائل اور کاروباری شرائط پر اختلاف کی وجہ سے کسی شریک کے ساتھ معاہدہ نہیں ہو سکا۔ مدتِ کار ختم ہونے پر جان وطن واپس آ گیا۔",
    "johnQ|How would you assess John’s trip?|你怎么评价 John 这次中国之行？|คุณประเมินการเดินทางไปจีนของจอห์นอย่างไร?|Comment évaluez-vous le voyage de John ?|Bagaimana Anda menilai perjalanan John?|ເຈົ້າປະເມີນການເດີນທາງຂອງຈອນແນວໃດ?|آپ جان کے دورے کا کیا جائزہ لیں گے؟",
    "johnA|He missed his target, but the friends he made laid the groundwork for future cooperation.|虽然没完成任务，但他结交了不少中国朋友，为今后合作打下基础，这趟没有白来。|แม้ไม่บรรลุเป้าหมาย แต่มิตรภาพที่สร้างไว้เป็นพื้นฐานของความร่วมมือในอนาคต การเดินทางจึงไม่สูญเปล่า|Il n’a pas atteint son objectif, mais les amitiés nouées posent les bases d’une coopération future.|Ia tidak mencapai target, tetapi persahabatan yang terjalin menjadi dasar kerja sama di masa depan.|ລາວບໍ່ບັນລຸເປົ້າໝາຍ ແຕ່ມິດຕະພາບທີ່ສ້າງໄວ້ເປັນພື້ນຖານໃຫ້ການຮ່ວມມືໃນອະນາຄົດ.|ہدف پورا نہیں ہوا، مگر اس کی دوستیوں نے آئندہ تعاون کی بنیاد رکھ دی۔",
    "johnB|He failed to complete the assignment, so the trip was a waste of company resources.|任务没完成就是失败，这趟白跑，也浪费了公司资源。|เมื่อไม่ทำภารกิจสำเร็จ การเดินทางก็ล้มเหลวและสิ้นเปลืองทรัพยากรบริษัท|Comme il n’a pas accompli sa mission, ce voyage a gaspillé les ressources de l’entreprise.|Karena tugas tidak selesai, perjalanan itu gagal dan membuang sumber daya perusahaan.|ເມື່ອວຽກບໍ່ສຳເລັດ ການເດີນທາງກໍລົ້ມເຫຼວ ແລະເສຍຊັບພະຍາກອນບໍລິສັດ.|مشن پورا نہیں ہوا، اس لیے دورہ ناکام رہا اور کمپنی کے وسائل ضائع ہوئے۔",
    "johnC|We should weigh both sides. The trip produced some gains, but John fell short of his target.|要综合看。他有收获，但也没有达标。|ควรพิจารณาทั้งสองด้าน การเดินทางมีผลดีอยู่บ้าง แต่จอห์นยังไม่บรรลุเป้าหมาย|Il faut peser les deux aspects. Le voyage a apporté des bénéfices, mais l’objectif n’a pas été atteint.|Kedua sisi perlu dipertimbangkan. Ada hasil positif, tetapi target John belum tercapai.|ຄວນພິຈາລະນາທັງສອງດ້ານ. ການເດີນທາງໃຫ້ຜົນດີບາງຢ່າງ ແຕ່ຈອນຍັງບໍ່ບັນລຸເປົ້າໝາຍ.|دونوں پہلو دیکھنے چاہییں۔ دورے سے کچھ فائدہ ہوا، مگر جان ہدف حاصل نہیں کر سکا۔",
    "hotel|Who Gets Served First?|谁先办入住？|ใครได้เช็กอินก่อน?|Qui est servi en premier ?|Siapa yang dilayani dahulu?|ໃຜຈະເຊັກອິນກ່ອນ?|پہلے کس کا چیک اِن ہوگا؟",
    "desk|At the hotel front desk, Xiao Huang is checking in Mr. White, a US guest. The key card is about to be issued.|酒店前台，小黄正在为美国客人怀特先生办理入住，已经到了制房卡这一步。|ที่เคาน์เตอร์โรงแรม เสี่ยวหวงกำลังเช็กอินให้นายไวต์ แขกชาวอเมริกัน เหลือเพียงออกคีย์การ์ด|À la réception de l’hôtel, Xiao Huang enregistre M. White, un client américain. La carte de chambre est sur le point d’être délivrée.|Di resepsionis hotel, Xiao Huang sedang melakukan check-in untuk Tuan White, tamu asal AS. Kartu kamarnya hampir siap diterbitkan.|ຢູ່ເຄົາເຕີໂຮງແຮມ ສຽວຫວງກຳລັງເຊັກອິນໃຫ້ທ່ານໄວ ແຂກຊາວອາເມຣິກາ. ກຳລັງຈະອອກບັດຫ້ອງ.|ہوٹل کے استقبالیے پر شیاؤ ہوانگ امریکی مہمان مسٹر وائٹ کا چیک اِن کر رہا ہے۔ کمرے کا کارڈ جاری ہونے والا ہے۔",
    "queue|A Chinese guest behind Mr. White steps forward. “Can I check in now? I’m in a hurry to get to a meeting.”|怀特先生身后一位中国客人走上前：“我现在能办入住吗？我赶时间要开会。”|แขกชาวจีนที่ยืนอยู่ด้านหลังนายไวต์เดินเข้ามา “ผมเช็กอินตอนนี้ได้ไหม? ผมรีบไปประชุม”|Un client chinois derrière M. White s’avance. « Puis-je m’enregistrer maintenant ? Je suis pressé, j’ai une réunion. »|Seorang tamu asal Tiongkok di belakang Tuan White maju. “Bisa check-in sekarang? Saya harus segera menghadiri rapat.”|ແຂກຊາວຈີນທີ່ຢືນຢູ່ຫຼັງທ່ານໄວຍ່າງຂຶ້ນມາ. “ຂ້ອຍເຊັກອິນຕອນນີ້ໄດ້ບໍ? ຂ້ອຍຟ້າວໄປປະຊຸມ.”|مسٹر وائٹ کے پیچھے سے ایک چینی مہمان آگے آتا ہے۔ ”کیا میں ابھی چیک اِن کر سکتا ہوں؟ مجھے اجلاس کے لیے جلدی ہے۔“",
    "surprised|Mr. White is taken aback as the other guest begins checking in.|身后的客人已经开始办入住，怀特先生愣住了。|นายไวต์ประหลาดใจเมื่อแขกอีกคนเริ่มเช็กอิน|M. White est surpris de voir l’autre client commencer son enregistrement.|Tuan White terkejut ketika tamu di belakangnya mulai check-in.|ທ່ານໄວແປກໃຈເມື່ອແຂກອີກຄົນເລີ່ມເຊັກອິນ.|دوسرے مہمان کا چیک اِن شروع ہوتے ہی مسٹر وائٹ حیران رہ جاتے ہیں۔",
    "huang|Challenge 1 · You are Xiao Huang|挑战一 · 你是小黄|โจทย์ 1 · คุณคือเสี่ยวหวง|Défi 1 · Vous êtes Xiao Huang|Tantangan 1 · Anda adalah Xiao Huang|ໂຈດ 1 · ເຈົ້າຄືສຽວຫວງ|مرحلہ 1 · آپ شیاؤ ہوانگ ہیں",
    "white|Challenge 2 · You are Mr. White|挑战二 · 你是怀特先生|โจทย์ 2 · คุณคือนายไวต์|Défi 2 · Vous êtes M. White|Tantangan 2 · Anda adalah Tuan White|ໂຈດ 2 · ເຈົ້າຄືທ່ານໄວ|مرحلہ 2 · آپ مسٹر وائٹ ہیں",
    "do|What would you do?|你会怎么做？|คุณจะทำอย่างไร?|Que feriez-vous ?|Apa yang akan Anda lakukan?|ເຈົ້າຈະເຮັດແນວໃດ?|آپ کیا کریں گے؟",
    "think|What do you think when the other guest jumps the queue?|看到身后的客人插队，你怎么想？|คุณคิดอย่างไรเมื่อเห็นแขกอีกคนแซงคิว?|Que pensez-vous en voyant l’autre client passer devant vous ?|Apa pendapat Anda saat tamu lain menyerobot antrean?|ເຈົ້າຄິດແນວໃດເມື່ອແຂກອີກຄົນແຊງແຖວ?|دوسرے مہمان کو قطار توڑتے دیکھ کر آپ کیا سوچتے ہیں؟",
    "serve|Serve the next guest first because he says he’s in a hurry.|先给后面的客人办理，他说赶时间。|ให้บริการแขกคนถัดไปก่อนเพราะเขาบอกว่ารีบ|Servir d’abord le client suivant, puisqu’il dit être pressé.|Layani tamu berikutnya dahulu karena ia mengatakan sedang terburu-buru.|ບໍລິການແຂກຄົນຕໍ່ໄປກ່ອນ ເພາະລາວບອກວ່າຟ້າວ.|اگلے مہمان کو پہلے نمٹائیں، کیونکہ وہ کہتا ہے کہ اسے جلدی ہے۔",
    "finish|Finish Mr. White’s check-in before helping the other guest.|先办完怀特先生的入住，再处理另一位客人的请求。|เช็กอินให้นายไวต์ให้เสร็จแล้วค่อยช่วยแขกอีกคน|Terminer l’enregistrement de M. White avant d’aider l’autre client.|Selesaikan check-in Tuan White sebelum membantu tamu lainnya.|ເຊັກອິນໃຫ້ທ່ານໄວສຳເລັດກ່ອນ ແລ້ວຈຶ່ງຊ່ວຍແຂກອີກຄົນ.|پہلے مسٹر وائٹ کا چیک اِن مکمل کریں، پھر دوسرے مہمان کی مدد کریں۔",
    "wait|Ask the other guest to wait in line.|请后面的客人排队等候。|ขอให้แขกอีกคนรอตามคิว|Demander à l’autre client d’attendre dans la file.|Minta tamu lain menunggu dalam antrean.|ຂໍໃຫ້ແຂກອີກຄົນລໍຖ້າຕາມແຖວ.|دوسرے مہمان سے قطار میں انتظار کو کہیں۔",
    "unfair|That’s unfair. He should wait his turn.|不公平，他应该排队。|ไม่ยุติธรรม เขาควรรอตามคิว|C’est injuste. Il devrait attendre son tour.|Tidak adil. Ia seharusnya menunggu giliran.|ບໍ່ຍຸດຕິທຳ. ລາວຄວນລໍຖ້າຄິວ.|یہ ناانصافی ہے۔ اسے اپنی باری کا انتظار کرنا چاہیے۔",
    "hurry|I understand. He’s in a hurry.|可以理解，他赶时间。|เข้าใจได้ เขากำลังรีบ|Je comprends, il est pressé.|Saya mengerti. Ia sedang terburu-buru.|ເຂົ້າໃຈໄດ້. ລາວກຳລັງຟ້າວ.|بات سمجھ میں آتی ہے، اسے جلدی ہے۔",
    "fine|I don’t mind. It doesn’t affect me.|我不介意，这不影响我。|ไม่เป็นไร เรื่องนี้ไม่กระทบฉัน|Cela ne me dérange pas. Ça ne change rien pour moi.|Saya tidak keberatan. Ini tidak berdampak pada saya.|ຂ້ອຍບໍ່ຕິດໃຈ. ມັນບໍ່ກະທົບຂ້ອຍ.|مجھے اعتراض نہیں۔ مجھ پر اس کا اثر نہیں پڑتا۔",
    "monoPoly|Monochronic vs. Polychronic Time|单线时间与多向时间|มุมมองเวลาแบบทีละงานและแบบหลายงาน|Temps monochrone et temps polychrone|Waktu monokronik dan polikronik|ເວລາແບບເສັ້ນດຽວ ແລະ ແບບຫຼາຍທິດທາງ|وقت کا یک کاری اور کثیر کاری تصور",
    "whyWhite|Why is Mr. White surprised?|怀特先生为什么惊讶？|ทำไมนายไวต์จึงประหลาดใจ?|Pourquoi M. White est-il surpris ?|Mengapa Tuan White terkejut?|ທ່ານໄວແປກໃຈຍ້ອນຫຍັງ?|مسٹر وائٹ کیوں حیران ہیں؟",
    "whiteView|Mr. White expects one task to be finished before the next. He sees the queue as a fair order and expects Xiao Huang to finish his check-in first.|怀特先生认为应办完一件事再办下一件。他把排队视为公平的顺序，希望小黄先办完他的入住。|นายไวต์คาดว่าจะทำเรื่องหนึ่งให้เสร็จก่อนเริ่มเรื่องต่อไป เขาเห็นว่าคิวเป็นลำดับที่เป็นธรรมและคาดว่าเสี่ยวหวงจะเช็กอินให้เขาเสร็จก่อน|M. White s’attend à ce qu’une tâche soit terminée avant d’en commencer une autre. Il voit la file comme un ordre équitable et s’attend à ce que Xiao Huang termine d’abord son enregistrement.|Tuan White mengharapkan satu tugas diselesaikan sebelum tugas berikutnya. Baginya antrean menjamin urutan yang adil, sehingga Xiao Huang seharusnya menyelesaikan check-in-nya dahulu.|ທ່ານໄວຄາດວ່າວຽກໜຶ່ງຄວນສຳເລັດກ່ອນເລີ່ມວຽກຕໍ່ໄປ. ລາວເຫັນວ່າຄິວແມ່ນລຳດັບທີ່ຍຸດຕິທຳ ແລະຄາດວ່າສຽວຫວງຈະເຊັກອິນໃຫ້ລາວກ່ອນ.|مسٹر وائٹ سمجھتے ہیں کہ دوسرا کام شروع کرنے سے پہلے پہلا کام مکمل ہونا چاہیے۔ ان کے نزدیک قطار منصفانہ ترتیب ہے اور وہ اپنا چیک اِن پہلے مکمل ہونے کی توقع رکھتے ہیں۔",
    "whyHuang|Why does Xiao Huang let the other guest go first?|小黄为什么让后面的客人先办？|ทำไมเสี่ยวหวงให้แขกที่อยู่ข้างหลังได้เช็กอินก่อน?|Pourquoi Xiao Huang laisse-t-il l’autre client passer en premier ?|Mengapa Xiao Huang mendahulukan tamu yang lain?|ສຽວຫວງໃຫ້ແຂກຄົນຫຼັງເຊັກອິນກ່ອນຍ້ອນຫຍັງ?|شیاؤ ہوانگ دوسرے مہمان کا کام پہلے کیوں کرتا ہے؟",
    "huangView|Xiao Huang takes a more polychronic approach. He sees the urgent request as a reason to adjust priorities and thinks he is being flexible.|小黄更偏向多向时间观。他认为可以根据事情的紧急程度调整顺序，把这看作灵活处理。|เสี่ยวหวงมีแนวทางแบบหลายงานมากกว่า เขามองว่าความเร่งด่วนเป็นเหตุให้ปรับลำดับได้และคิดว่าเป็นการจัดการอย่างยืดหยุ่น|Xiao Huang adopte une approche plus polychrone. À ses yeux, l’urgence justifie un réajustement des priorités et il pense faire preuve de souplesse.|Xiao Huang memakai pendekatan yang lebih polikronik. Ia menilai permintaan mendesak layak mengubah prioritas dan menganggapnya sebagai sikap fleksibel.|ສຽວຫວງມີແນວຄິດເວລາແບບຫຼາຍທິດທາງຫຼາຍກວ່າ. ລາວເຫັນວ່າຄວາມຮີບດ່ວນເປັນເຫດຜົນໃຫ້ປັບລຳດັບ ແລະຖືວ່າເປັນຄວາມຍືດຫຍຸ່ນ.|شیاؤ ہوانگ کثیر کاری انداز اپناتا ہے۔ اس کے نزدیک فوری ضرورت ترتیب بدلنے کی وجہ ہے اور وہ اسے لچک سمجھتا ہے۔",
    "same|One situation, two views of time. The guests and staff can clarify expectations before changing the order of service.|同一情境，两种时间观。改变服务顺序前，可以先和当事人说清彼此的预期。|สถานการณ์เดียวกันแต่มองเวลาต่างกัน ก่อนเปลี่ยนลำดับบริการ ควรสื่อสารความคาดหวังให้ชัดเจน|Même situation, deux visions du temps. Avant de changer l’ordre de service, chacun peut préciser ses attentes.|Satu situasi, dua pandangan waktu. Sebelum mengubah urutan pelayanan, masing-masing dapat memperjelas harapannya.|ເຫດການດຽວກັນ ແຕ່ມີສອງມຸມມອງເລື່ອງເວລາ. ກ່ອນປ່ຽນລຳດັບການບໍລິການ ຄວນເວົ້າໃຫ້ແຈ້ງວ່າແຕ່ລະຝ່າຍຄາດຫວັງຫຍັງ.|ایک صورت حال، وقت کے دو تصور۔ خدمت کی ترتیب بدلنے سے پہلے فریقین اپنی توقعات واضح کر سکتے ہیں۔",
    "mono|Monochronic time|单线时间|เวลาแบบทีละงาน|Temps monochrone|Waktu monokronik|ເວລາແບບເສັ້ນດຽວ|وقت کا یک کاری تصور",
    "poly|Polychronic time|多向时间|เวลาแบบหลายงาน|Temps polychrone|Waktu polikronik|ເວລາແບບຫຼາຍທິດທາງ|وقت کا کثیر کاری تصور",
    "linear|Time is linear and limited.|时间是线性的、有限的。|เวลามีลำดับเป็นเส้นตรงและมีจำกัด|Le temps est linéaire et limité.|Waktu dipandang linear dan terbatas.|ເວລາເປັນເສັ້ນດຽວແລະມີຈຳກັດ.|وقت خطی اور محدود ہے۔",
    "oneTask|Finish one task before starting the next.|先做完一件事，再做下一件。|ทำงานหนึ่งให้เสร็จก่อนเริ่มงานถัดไป|Terminer une tâche avant de passer à la suivante.|Selesaikan satu tugas sebelum memulai tugas berikutnya.|ເຮັດວຽກໜຶ່ງໃຫ້ສຳເລັດກ່ອນເລີ່ມວຽກຕໍ່ໄປ.|اگلا کام شروع کرنے سے پہلے پہلا کام پورا کریں۔",
    "respect|Being on time shows respect.|守时是基本的尊重。|การตรงต่อเวลาแสดงถึงความเคารพ|La ponctualité est une marque de respect.|Tepat waktu menunjukkan rasa hormat.|ການກົງເວລາສະແດງເຖິງຄວາມເຄົາລົບ.|وقت کی پابندی احترام کی علامت ہے۔",
    "plan|Put plans in the calendar.|把计划写进日程表。|บันทึกแผนลงในปฏิทิน|Inscrire les activités à l’agenda.|Catat rencana dalam jadwal.|ບັນທຶກແຜນລົງໃນຕາຕະລາງເວລາ.|منصوبے اپنے کیلنڈر میں درج کریں۔",
    "multi|Handle several tasks at once.|同时处理多件事。|จัดการหลายงานพร้อมกัน|Mener plusieurs tâches de front.|Tangani beberapa tugas sekaligus.|ຈັດການຫຼາຍວຽກພ້ອມກັນ.|ایک وقت میں کئی کام کریں۔",
    "people|Relationships can take priority over schedules.|人际关系可能比日程安排更重要。|ความสัมพันธ์อาจสำคัญกว่าตารางเวลา|Les relations peuvent primer sur le calendrier.|Hubungan dapat lebih diutamakan daripada jadwal.|ສາຍສຳພັນອາດສຳຄັນກວ່າຕາຕະລາງເວລາ.|تعلقات کو نظام الاوقات پر ترجیح دی جا سکتی ہے۔",
    "adapt|Adjust plans as circumstances change.|根据情况灵活调整计划。|ปรับแผนได้ตามสถานการณ์|Adapter les plans selon les circonstances.|Sesuaikan rencana ketika situasi berubah.|ປັບແຜນຕາມສະຖານະການ.|حالات کے مطابق منصوبے بدلیں۔",
    "urgent|Urgency can change priorities.|事情的紧急程度可以改变优先级。|ความเร่งด่วนอาจเปลี่ยนลำดับความสำคัญ|L’urgence peut modifier les priorités.|Urgensi dapat mengubah prioritas.|ຄວາມຮີບດ່ວນອາດປ່ຽນລຳດັບຄວາມສຳຄັນ.|فوری ضرورت ترجیحات بدل سکتی ہے۔",
    "punctual|Punctuality|守时|การตรงต่อเวลา|Ponctualité|Ketepatan waktu|ການກົງເວລາ|وقت کی پابندی",
    "late10|A ten-minute delay may call for an apology.|迟到十分钟也可能需要道歉。|มาสายสิบนาทีก็อาจต้องขอโทษ|Dix minutes de retard peuvent appeler des excuses.|Terlambat sepuluh menit pun mungkin perlu meminta maaf.|ມາຊ້າສິບນາທີກໍອາດຕ້ອງຂໍໂທດ.|دس منٹ کی تاخیر پر بھی معذرت کی توقع ہو سکتی ہے۔",
    "late30|In some settings, a thirty-minute delay may be tolerated.|在有些场合，迟到三十分钟也可能被接受。|ในบางสถานการณ์ การมาสายสามสิบนาทีอาจเป็นที่ยอมรับ|Dans certains contextes, trente minutes de retard peuvent être tolérées.|Dalam situasi tertentu, keterlambatan tiga puluh menit mungkin masih ditoleransi.|ໃນບາງສະຖານະການ ການມາຊ້າສາມສິບນາທີອາດຮັບໄດ້.|بعض حالات میں تیس منٹ کی تاخیر بھی قابلِ قبول ہو سکتی ہے۔",
    "balance|Work–Life Balance|工作与生活的平衡|สมดุลชีวิตกับงาน|Équilibre entre vie professionnelle et vie privée|Keseimbangan kerja dan kehidupan pribadi|ຄວາມສົມດຸນລະຫວ່າງວຽກກັບຊີວິດ|کام اور ذاتی زندگی میں توازن",
    "weekend|Keep work and personal time separate. For example, leave work calls for weekdays.|下班后把工作和私人时间分开，例如周末不接工作电话。|แยกเวลางานจากเวลาส่วนตัว เช่น รับสายเรื่องงานเฉพาะวันทำงาน|Séparer travail et vie privée, par exemple en réservant les appels professionnels aux jours ouvrés.|Pisahkan waktu kerja dan pribadi, misalnya dengan menanggapi telepon kerja hanya pada hari kerja.|ແຍກເວລາວຽກອອກຈາກເວລາສ່ວນຕົວ ເຊັ່ນ ບໍ່ຮັບສາຍວຽກໃນທ້າຍອາທິດ.|کام اور ذاتی وقت کو الگ رکھیں۔ مثلاً دفتری فون صرف کام کے دنوں میں لیں۔",
    "overlap|Work and personal life can overlap, with people switching between the two as needed.|工作和生活可能交织，人们会根据需要在两者间切换。|งานและชีวิตส่วนตัวอาจซ้อนทับกัน โดยสลับไปมาตามความจำเป็น|Les temps de travail et de vie privée peuvent se chevaucher, avec des passages de l’un à l’autre selon les besoins.|Pekerjaan dan kehidupan pribadi dapat beririsan, dan orang beralih di antara keduanya sesuai kebutuhan.|ເວລາວຽກແລະຊີວິດສ່ວນຕົວອາດຊ້ອນກັນ ແລະປ່ຽນໄປມາຕາມຄວາມຈຳເປັນ.|کام اور ذاتی زندگی کے اوقات ایک دوسرے سے مل سکتے ہیں، اور لوگ ضرورت کے مطابق ان کے درمیان منتقل ہوتے ہیں۔",
    "separate|Separate|分开|แยกกัน|Séparés|Terpisah|ແຍກກັນ|الگ",
    "blend|Overlapping|交织|ซ้อนทับ|Chevauchement|Beririsan|ຊ້ອນກັນ|ملے ہوئے",
    "work|Work|工作|งาน|Travail|Kerja|ວຽກ|کام",
    "life|Personal life|生活|ชีวิตส่วนตัว|Vie privée|Kehidupan pribadi|ຊີວິດສ່ວນຕົວ|ذاتی زندگی",
    "video|Video Examples|视频示例|ตัวอย่างจากวิดีโอ|Exemples en vidéo|Contoh video|ຕົວຢ່າງວິດີໂອ|ویڈیو مثالیں",
    "japanAndGermany|Time Orientation in Japan and Germany|日本与德国的时间观|มุมมองเวลาของญี่ปุ่นและเยอรมนี|Rapport au temps au Japon et en Allemagne|Orientasi waktu di Jepang dan Jerman|ມຸມມອງເລື່ອງເວລາໃນຍີ່ປຸ່ນແລະເຢຍລະມັນ|جاپان اور جرمنی میں وقت کا تصور",
    "thaiAndAfrica|Time Orientation: Examples from Thailand and Africa|时间观对照：泰国与非洲的例子|มุมมองเวลา: ตัวอย่างจากไทยและแอฟริกา|Rapport au temps : exemples de Thaïlande et d’Afrique|Orientasi waktu: contoh dari Thailand dan Afrika|ມຸມມອງເລື່ອງເວລາ: ຕົວຢ່າງຈາກໄທແລະອາຟຣິກາ|وقت کا تصور: تھائی لینڈ اور افریقہ سے مثالیں",
    "japan|Time orientation in Japan|日本的时间观|มุมมองเวลาในญี่ปุ่น|Rapport au temps au Japon|Orientasi waktu di Jepang|ມຸມມອງເວລາໃນຍີ່ປຸ່ນ|جاپان میں وقت کا تصور",
    "germany|Time orientation in Germany|德国的时间观|มุมมองเวลาในเยอรมนี|Rapport au temps en Allemagne|Orientasi waktu di Jerman|ມຸມມອງເວລາໃນເຢຍລະມັນ|جرمنی میں وقت کا تصور",
    "thailand|Time orientation in Thailand|泰国的时间观|มุมมองเวลาในไทย|Rapport au temps en Thaïlande|Orientasi waktu di Thailand|ມຸມມອງເວລາໃນໄທ|تھائی لینڈ میں وقت کا تصور",
    "africa|Time orientation: an example from Africa|时间观：来自非洲的一个例子|มุมมองเวลา: ตัวอย่างหนึ่งจากแอฟริกา|Rapport au temps : un exemple africain|Orientasi waktu: satu contoh dari Afrika|ມຸມມອງເວລາ: ຕົວຢ່າງໜຶ່ງຈາກອາຟຣິກາ|وقت کا تصور: افریقہ سے ایک مثال",
    "timeMatch|Match the Behavior to the Time Orientation|日程行为与时间观配对|จับคู่พฤติกรรมกับมุมมองเวลา|Associer le comportement au rapport au temps|Cocokkan perilaku dengan orientasi waktu|ຈັບຄູ່ພຶດຕິກຳກັບມຸມມອງເວລາ|رویے کو وقت کے تصور سے ملائیں",
    "behavior|Behavior|行为|พฤติกรรม|Comportement|Perilaku|ພຶດຕິກຳ|رویہ",
    "timeType|Time orientation|时间观|มุมมองเวลา|Rapport au temps|Orientasi waktu|ມຸມມອງເວລາ|وقت کا تصور",
    "t1|Schedule eight one-hour meetings in one day.|一天安排八个会，每个一小时。|จัดประชุมแปดครั้งในวันเดียว ครั้งละหนึ่งชั่วโมง|Prévoir huit réunions d’une heure dans la même journée.|Jadwalkan delapan rapat berdurasi satu jam dalam sehari.|ຈັດປະຊຸມແປດຄັ້ງໃນມື້ດຽວ ຄັ້ງລະໜຶ່ງຊົ່ວໂມງ.|ایک دن میں ایک ایک گھنٹے کی آٹھ میٹنگیں طے کریں۔",
    "t2|Handle three phone calls at once while editing a slide deck.|同时处理三个电话，还在修改幻灯片。|จัดการสายโทรศัพท์สามสายพร้อมกับแก้สไลด์|Gérer trois appels à la fois tout en modifiant un diaporama.|Tangani tiga panggilan sekaligus sambil menyunting slide presentasi.|ຈັດການສາມສາຍໂທພ້ອມກັນ ໃນຂະນະທີ່ແກ້ໄຂສະໄລດ໌.|سلائیڈوں میں ترمیم کرتے ہوئے بیک وقت تین فون کالیں سنبھالیں۔",
    "t3|Never take work calls during the lunch break.|午休绝不接工作电话。|ไม่รับสายเรื่องงานระหว่างพักกลางวัน|Ne jamais prendre d’appels professionnels pendant la pause déjeuner.|Tidak pernah menerima telepon kerja saat istirahat siang.|ບໍ່ຮັບສາຍກ່ຽວກັບວຽກໃນເວລາພັກທ່ຽງ.|دوپہر کے وقفے میں کوئی دفتری فون نہ لیں۔",
    "t4|The meeting runs an hour over, and nobody minds.|会议延长了一小时，没人觉得有问题。|การประชุมยืดไปหนึ่งชั่วโมงโดยไม่มีใครติดใจ|La réunion dure une heure de plus sans que personne ne s’en formalise.|Rapat molor satu jam dan tidak ada yang keberatan.|ການປະຊຸມເກີນເວລາໄປໜຶ່ງຊົ່ວໂມງ ໂດຍບໍ່ມີໃຜຕິດໃຈ.|میٹنگ ایک گھنٹہ طویل ہو جاتی ہے اور کسی کو اعتراض نہیں ہوتا۔",
    "rt1|Monochronic: divide the day into fixed time slots.|单线时间：把日程划分成固定时段。|แบบทีละงาน: แบ่งวันเป็นช่วงเวลาตายตัว|Monochrone : découper la journée en créneaux fixes.|Monokronik: bagi jadwal menjadi slot waktu tetap.|ເວລາແບບເສັ້ນດຽວ: ແບ່ງຕາຕະລາງເປັນຊ່ວງເວລາຄົງທີ່.|یک کاری: دن کو مقررہ اوقات میں تقسیم کریں۔",
    "rt2|Polychronic: handle multiple tasks at the same time.|多向时间：同时处理多项任务。|แบบหลายงาน: ทำหลายงานพร้อมกัน|Polychrone : mener plusieurs tâches en parallèle.|Polikronik: tangani beberapa tugas sekaligus.|ເວລາແບບຫຼາຍທິດທາງ: ຈັດການຫຼາຍວຽກພ້ອມກັນ.|کثیر کاری: بیک وقت کئی کام کریں۔",
    "rt3|Monochronic: keep firm boundaries between time slots.|单线时间：严格划分时段边界。|แบบทีละงาน: รักษาขอบเขตของแต่ละช่วงเวลา|Monochrone : respecter des limites strictes entre les créneaux.|Monokronik: pertahankan batas waktu yang tegas.|ເວລາແບບເສັ້ນດຽວ: ແຍກຂອບເຂດແຕ່ລະຊ່ວງເວລາຢ່າງຊັດເຈນ.|یک کاری: اوقات کی حدیں سختی سے قائم رکھیں۔",
    "rt4|Polychronic: extend the time when the situation calls for it.|多向时间：按实际情况灵活延长时间。|แบบหลายงาน: ขยายเวลาได้เมื่อสถานการณ์จำเป็น|Polychrone : prolonger le créneau si la situation le demande.|Polikronik: perpanjang waktu jika situasinya memerlukan.|ເວລາແບບຫຼາຍທິດທາງ: ຂະຫຍາຍເວລາຕາມສະຖານະການ.|کثیر کاری: ضرورت کے مطابق وقت بڑھائیں۔",
    "yourTurn|Your Turn|轮到你了|ถึงตาคุณแล้ว|À vous de jouer|Giliran Anda|ຮອດຜຽນເຈົ້າແລ້ວ|اب آپ کی باری ہے",
    "reaction|You arranged to meet at 3 p.m. The other person arrives at 4 p.m. What is your first reaction?|约好下午三点见面，对方四点才到。你的第一反应是什么？|คุณนัดพบตอนบ่ายสาม อีกฝ่ายมาตอนสี่โมงเย็น ปฏิกิริยาแรกของคุณคืออะไร?|Vous aviez rendez-vous à 15 h. L’autre personne arrive à 16 h. Quelle est votre première réaction ?|Anda janjian bertemu pukul 15.00. Orang itu datang pukul 16.00. Apa reaksi pertama Anda?|ເຈົ້ານັດພົບກັນເວລາບ່າຍສາມໂມງ. ອີກຝ່າຍມາຮອດສີ່ໂມງແລງ. ເຈົ້າຮູ້ສຶກແນວໃດໃນທັນທີ?|ملاقات سہ پہر تین بجے طے تھی۔ دوسرا شخص چار بجے پہنچتا ہے۔ آپ کا پہلا ردعمل کیا ہوگا؟",
    "writeReaction|Write your first reaction.|写下你的第一反应。|เขียนปฏิกิริยาแรกของคุณ|Notez votre première réaction.|Tuliskan reaksi pertama Anda.|ຂຽນປະຕິກິລິຍາທຳອິດຂອງເຈົ້າ.|اپنا پہلا ردعمل لکھیں۔",
    "reactionNote|What does your first reaction tell you about how you value schedules and flexibility in this situation?|你的第一反应反映了你在这个情境中怎样看待日程和灵活性？|ปฏิกิริยาแรกบอกอะไรเกี่ยวกับความสำคัญที่คุณให้กับตารางเวลาและความยืดหยุ่นในกรณีนี้?|Que dit votre première réaction de l’importance que vous accordez ici aux horaires et à la souplesse ?|Apa yang ditunjukkan reaksi pertama Anda tentang cara Anda menilai jadwal dan fleksibilitas dalam situasi ini?|ປະຕິກິລິຍາທຳອິດບອກຫຍັງວ່າເຈົ້າໃຫ້ຄວາມສຳຄັນກັບຕາຕະລາງແລະຄວາມຍືດຫຍຸ່ນແນວໃດໃນສະຖານະການນີ້?|آپ کا پہلا ردعمل اس صورت حال میں وقت کی پابندی اور لچک کی اہمیت کے بارے میں کیا بتاتا ہے؟",
    "clientWhy|This client prefers to get to business early. A brief greeting can still help open the meeting.|这位客户更希望尽快进入正题，简短的问候仍然有助于开场。|ลูกค้ารายนี้อยากเข้าเรื่องธุรกิจเร็ว แต่การทักทายสั้น ๆ ก็ยังช่วยเปิดการประชุมได้|Ce client préfère aborder rapidement les affaires. Une brève salutation peut néanmoins faciliter l’ouverture.|Klien ini lebih suka segera masuk ke urusan bisnis. Sapaan singkat tetap dapat membantu membuka pertemuan.|ລູກຄ້າຄົນນີ້ຢາກເຂົ້າເລື່ອງທຸລະກິດໄວ. ການທັກທາຍສັ້ນໆຍັງຊ່ວຍເປີດການປະຊຸມໄດ້.|یہ گاہک جلد کاروبار کی بات کرنا پسند کرتا ہے۔ مختصر سلام پھر بھی گفتگو شروع کرنے میں مدد دے سکتا ہے۔",
    "serveWhy|Serving the hurried guest first may feel flexible to Xiao Huang. Mr. White may see it as queue-jumping.|小黄可能把优先服务赶时间的客人看作灵活处理，怀特先生却可能认为这是插队。|เสี่ยวหวงอาจมองว่าการให้แขกที่รีบได้คิวก่อนเป็นความยืดหยุ่น แต่นายไวต์อาจมองว่าเป็นการแซงคิว|Pour Xiao Huang, servir d’abord le client pressé peut relever de la souplesse. M. White peut y voir un passage devant son tour.|Bagi Xiao Huang, mendahulukan tamu yang terburu-buru mungkin fleksibel. Tuan White mungkin menganggapnya menyerobot antrean.|ສຽວຫວງອາດເຫັນວ່າການບໍລິການແຂກທີ່ຟ້າວກ່ອນເປັນຄວາມຍືດຫຍຸ່ນ. ທ່ານໄວອາດເຫັນວ່າເປັນການແຊງແຖວ.|شیاؤ ہوانگ کو جلدی والے مہمان کو پہلے لینا لچک لگ سکتا ہے۔ مسٹر وائٹ اسے قطار توڑنا سمجھ سکتے ہیں۔",
    "waitWhy|Respect the queue and acknowledge the guest’s urgency. Explain that Mr. White’s check-in is almost done.|可以遵守排队顺序，也回应客人的急迫需求。告诉他怀特先生的入住快办完了。|รักษาลำดับคิวและแสดงว่าเข้าใจความเร่งด่วน อธิบายว่าการเช็กอินของนายไวต์ใกล้เสร็จแล้ว|Respectez la file tout en reconnaissant l’urgence. Expliquez que l’enregistrement de M. White est presque terminé.|Hormati antrean dan akui bahwa tamu sedang terburu-buru. Jelaskan bahwa check-in Tuan White hampir selesai.|ເຄົາລົບລຳດັບຄິວ ແລະຮັບຮູ້ວ່າແຂກຟ້າວ. ອະທິບາຍວ່າການເຊັກອິນຂອງທ່ານໄວໃກ້ສຳເລັດແລ້ວ.|قطار کی ترتیب کا احترام کریں اور مہمان کی جلدی کو بھی تسلیم کریں۔ بتائیں کہ مسٹر وائٹ کا چیک اِن تقریباً مکمل ہے۔",
    "timeFirst|Tap a behavior first, then select its time orientation.|先选行为，再选对应的时间观。|เลือกพฤติกรรมก่อน แล้วเลือกมุมมองเวลาที่สอดคล้องกัน|Sélectionnez d’abord un comportement, puis le rapport au temps correspondant.|Pilih perilaku terlebih dahulu, lalu orientasi waktu yang sesuai.|ເລືອກພຶດຕິກຳກ່ອນ ແລ້ວເລືອກມຸມມອງເວລາທີ່ກົງກັນ.|پہلے رویہ منتخب کریں، پھر وقت کا متعلقہ تصور منتخب کریں۔",
    "timeDone|All four matched. Compare what stays fixed and what can be adjusted in each example.|四组已配对。比较每个例子中哪些安排固定、哪些可以调整。|จับคู่ครบสี่ข้อแล้ว เปรียบเทียบว่าอะไรคงที่และอะไรปรับได้ในแต่ละตัวอย่าง|Les quatre associations sont trouvées. Comparez ce qui est fixe et ce qui peut être ajusté dans chaque exemple.|Keempat pasangan sudah cocok. Bandingkan mana yang tetap dan mana yang bisa disesuaikan pada tiap contoh.|ຈັບຄູ່ຄົບສີ່ຄູ່ແລ້ວ. ປຽບທຽບວ່າຫຍັງຄົງທີ່ ແລະຫຍັງປັບໄດ້ໃນແຕ່ລະຕົວຢ່າງ.|چاروں جوڑ مکمل ہوئے۔ ہر مثال میں موازنہ کریں کہ کیا مقرر ہے اور کیا بدلا جا سکتا ہے۔",
    "try|Try again|再想想|ลองคิดอีกครั้ง|Réessayez|Coba lagi|ລອງຄິດອີກເທື່ອ|دوبارہ سوچیں",
    "correct|Correct|选对了|ถูกต้อง|Bonne réponse|Benar|ຖືກຕ້ອງ|درست",
    "practice|Practice|巩固练习|แบบฝึกหัด|Exercice|Latihan|ແບບຝຶກຫັດ|مشق",
    "matched|Matched|已配对|จับคู่แล้ว|Associations|Cocok|ຈັບຄູ່ແລ້ວ|ملائے گئے",
    "attempts|Attempts|尝试次数|จำนวนครั้งที่ลอง|Tentatives|Percobaan|ຈຳນວນຄັ້ງທີ່ລອງ|کوششیں",
    "meaning|Possible implied meaning|可能的言外之意|ความหมายโดยนัยที่เป็นไปได้|Sens implicite possible|Kemungkinan makna tersirat|ຄວາມໝາຍແຝງທີ່ເປັນໄປໄດ້|ممکنہ پوشیدہ مطلب",
    "l2|“I agree in principle.”|“原则上同意。”|“เห็นด้วยในหลักการ”|« Je suis d’accord sur le principe. »|“Pada prinsipnya saya setuju.”|“ໂດຍຫຼັກການແລ້ວຂ້ອຍເຫັນດີ.”|”اصولی طور پر میں متفق ہوں۔“",
    "l3|“I’ll do my best.”|“我尽量。”|“จะพยายามให้เต็มที่”|« Je ferai de mon mieux. »|“Saya akan berusaha semampu saya.”|“ຂ້ອຍຈະພະຍາຍາມໃຫ້ເຕັມທີ່.”|”میں پوری کوشش کروں گا۔“",
    "done|All four matched. Check the context before inferring an implied meaning.|四组已配对。判断言外之意时还要结合上下文。|จับคู่ครบทั้งสี่ข้อ ก่อนตีความโดยนัยควรดูบริบท|Les quatre associations sont trouvées. Vérifiez le contexte avant de déduire un sous-entendu.|Keempat pasangan sudah cocok. Periksa konteks sebelum menyimpulkan makna tersirat.|ຈັບຄູ່ຄົບສີ່ຄູ່ແລ້ວ. ກວດເບິ່ງບໍລິບົດກ່ອນສະຫຼຸບຄວາມໝາຍແຝງ.|چاروں جوڑ مکمل ہیں۔ پوشیدہ مطلب اخذ کرنے سے پہلے سیاق دیکھیں۔",
    "first|Select a phrase on the left, then its implied meaning on the right.|先选左边的职场话，再选右边的言外之意。|เลือกคำพูดด้านซ้ายก่อน แล้วเลือกความหมายโดยนัยด้านขวา|Sélectionnez d’abord une expression à gauche, puis son sens implicite à droite.|Pilih ungkapan di sebelah kiri, lalu makna tersiratnya di sebelah kanan.|ເລືອກຄຳເວົ້າຢູ່ເບື້ອງຊ້າຍກ່ອນ ແລ້ວເລືອກຄວາມໝາຍແຝງຢູ່ເບື້ອງຂວາ.|پہلے بائیں طرف جملہ منتخب کریں، پھر دائیں طرف اس کا پوشیدہ مطلب۔",
  ].map(row => {
    const [key, ...labels] = row.split('|');
    return [key, labels];
  }));
  const index = () => Math.max(1, languages.indexOf(picker.value));
  function pair(key, inline = false) {
    const host = document.createElement('span');
    host.className = 'c3-review-pair' + (inline ? ' c3-review-inline' : '');
    for (const column of [0, index()]) {
      const line = document.createElement('span');
      line.lang = languages[column];
      line.dir = column === 6 ? 'rtl' : 'ltr';
      line.textContent = column === 6
        ? rows[key][column].replace(/[A-Za-z0-9]+(?:[ .:–/-][A-Za-z0-9]+)*/g, part => '\u2066' + part + '\u2069')
        : rows[key][column];
      host.append(line);
    }
    return host;
  }
  const bindings = [];
  function bind(element, key, inline = false) {
    element.classList.remove('en', 'zh');
    bindings.push(() => element.replaceChildren(pair(key, inline)));
  }
  function list(element, keys) {
    bindings.push(() => element.replaceChildren(...keys.map(key => pair(key))));
  }
  const slide = id => document.querySelector(`.slide[data-slide="${id}"]`);
  const get = (id, selector) => slide(id).querySelector(selector);
  const all = (id, selector) => [...slide(id).querySelectorAll(selector)];
  const title = (id, kind, heading) => {
    bind(get(id, '.section-label'), kind, true);
    bind(get(id, '.slide-title'), heading);
  };

  function match(id, heading, counter, columns, phrases) {
    title(id, 'practice', heading);
    all(id, '.col-title').forEach((element, i) => bind(element, columns[i], true));
    all(id, '.match-item').forEach((element, i) => bind(element, phrases[i]));
    for (const [suffix, key] of [['Done','matched'], ['Attempts','attempts']]) {
      const count = document.getElementById(counter + suffix);
      const slot = document.createElement('span');
      count.before(slot, ' ');
      count.parentElement.firstChild.remove();
      bind(slot, key, true);
    }
  }
  match('21', 'ctxTitle', 'context', ['ctxColumn','meaning'],
    ['l2','c2','l3','c4','ctx1','ctx2','ctx3','ctx4']);
  match('31', 'timeMatch', 'time', ['behavior','timeType'],
    ['t1','t2','t3','t4','rt1','rt2','rt3','rt4']);

  function challenges(id, labels, questions, options) {
    const grid = get(id, '[data-order="3"]');
    grid.classList.add('c3-reviewed-challenges');
    [...grid.children].forEach((column, i) => {
      bind(column.firstElementChild, labels[i], true);
      bind(column.querySelector('.q'), questions[i]);
      [...column.querySelectorAll('.choice-opt')].forEach((el, j) => bind(el, options[i][j]));
    });
    bind(get(id, '[id^="unlock"]'), 'see', true);
  }
  title('24','trial','firstTen');
  bind(get('24','.scenario-box'),'stuttgart');
  challenges('24',['manager','client'],['open','expect'],[['deal','chat','profile'],['business','rapport','depends']]);

  function analysisCards(id, headings, details, summary) {
    all(id, '.card').forEach((card, i) => {
      bind(card.firstElementChild, headings[i], true);
      bind(card.lastElementChild, details[i]);
    });
    bind(get(id,'.concept'), summary);
  }
  title('25','analysis','relTask');
  analysisCards('25',['deal','chat','profile'],['dealWhy','chatWhy','profileWhy'],'trust');

  title('26','theory','orientation');
  get('26','[data-order="2"]').classList.add('c3-reviewed-challenges');
  all('26','.card').forEach((card,i) => {
    bind(card.firstElementChild, i ? 'task' : 'rel', true);
    bind(card.lastElementChild, i ? 'taskDesc' : 'relDesc');
  });
  const lpcInstruction = get('26','[data-order="3"]').firstElementChild;
  list(lpcInstruction,['lpcTitle','lpcIntro']);
  bind(get('26','#lpcSubmit'),'submit',true);
  const scoreSlot = document.createElement('span');
  get('26','#lpcScoreBox').firstChild.replaceWith(scoreSlot);
  bind(scoreSlot,'score',true);
  bind(get('26','#lpcResultBox').firstElementChild,'bands',true);
  get('26','#lpcSubmit').addEventListener('click', event => {
    const pending = all('26','.lpc-row').length - all('26','.lpc-btn.selected').length;
    if (pending <= 0) return;
    event.stopImmediatePropagation();
    alert([0,index()].map(column => rows.missing[column].replace('{n}',pending)).join('\n'));
  }, {capture:true});

  title('27','reflect','trip');
  const trip = get('27','.scenario-box > div');
  trip.classList.add('c3-reviewed-trip');
  list(trip,['john1','john2','john3']);
  bind(get('27','[data-order="3"] > div:first-child'),'johnQ');
  all('27','.choice-opt').forEach((el,i) => {
    const marker = el.firstElementChild;
    const text = document.createElement('span');
    el.replaceChildren(marker,text);
    bind(text,'john' + 'ABC'[i]);
  });

  title('28','trial','hotel');
  const hotel = get('28','.scenario-box');
  hotel.classList.add('c3-reviewed-trip');
  list(hotel,['desk','queue','surprised']);
  challenges('28',['huang','white'],['do','think'],[['serve','finish','wait'],['unfair','hurry','fine']]);

  title('29','analysis','monoPoly');
  analysisCards('29',['whyWhite','whyHuang'],['whiteView','huangView'],'same');

  title('30','theory','monoPoly');
  const timeCards = all('30','.card');
  for (const [i, heading, items] of [
    [0,'mono',['linear','oneTask','respect','plan']],
    [1,'poly',['multi','people','adapt','urgent']],
    [2,'punctual',['late10','late30']],
    [3,'balance',['weekend','overlap']]
  ]) {
    bind(timeCards[i].firstElementChild,heading,true);
    list(timeCards[i].lastElementChild,items);
    if (i >= 2) bindings.push(() => {
      const lines = [...timeCards[i].lastElementChild.children];
      lines.forEach((line,j) => {
        const group = document.createElement('div');
        group.className = 'c3-time-example';
        line.before(group);
        group.append(pair(j ? 'poly' : 'mono',true),line);
      });
    });
  }
  all('30','img').forEach((img,i) => {
    bindings.push(() => { img.alt = [0,index()].map(column => rows[i ? 'punctual' : 'monoPoly'][column]).join(' / '); });
  });
  const balanceChart = get('30','[data-order="4"] > div:last-child');
  balanceChart.classList.add('c3-reviewed-balance');
  [...balanceChart.children].forEach((column,i) => {
    bind(column.firstElementChild,i ? 'blend':'separate',true);
    [...column.lastElementChild.children].forEach((tile,j) => bind(tile,j ? 'life':'work'));
  });

  for (const [id,heading,labels] of [
    ['30b','japanAndGermany',['japan','germany']],
    ['30c','thaiAndAfrica',['thailand','africa']]
  ]) {
    title(id,'video',heading);
    all(id,'.c3-context-media-title').forEach((el,i) => bind(el,labels[i],true));
  }

  title('32','reflect','yourTurn');
  bind(get('32','.reflect-box q'),'reaction');
  bind(get('32','.card'),'reactionNote');
  const reflection = get('32','textarea');
  bindings.push(() => {
    const text = [0,index()].map(column => rows.writeReaction[column]).join(' / ');
    reflection.placeholder = text;
    reflection.setAttribute('aria-label',text);
  });

  const feedback = [...document.querySelectorAll('[data-c3-second-review] :is(.choice-fb,.match-feedback)')];
  function updateFeedback(element) {
    element.replaceChildren();
    const key = element.dataset.secondFeedback;
    if (!key) return;
    const status = element.dataset.secondStatus;
    if (status) element.append(pair(status,true));
    element.append(pair(key));
  }
  const observer = new MutationObserver(changes => {
    new Set(changes.map(change => change.target)).forEach(updateFeedback);
  });
  feedback.forEach(element => {
    element.setAttribute('aria-live','polite');
    observer.observe(element,{attributes:true,attributeFilter:['data-second-feedback','data-second-status']});
  });
  function refresh() {
    bindings.forEach(draw => draw());
    feedback.forEach(updateFeedback);
  }
  picker.addEventListener('change',refresh);
  refresh();
})();
