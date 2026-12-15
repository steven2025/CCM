(() => {
  const languages = ['en', 'zh-CN', 'th', 'fr', 'id', 'lo', 'ur'];
  const dictionary = Object.fromEntries(`r1|Round 1 · Language noise|第1轮 · 语言噪音|รอบ 1 · อุปสรรคด้านภาษา|Tour 1 · Bruit linguistique|Babak 1 · Gangguan bahasa|ຮອບ 1 · ສິ່ງລົບກວນດ້ານພາສາ|دور 1 · لسانی رکاوٹ
r2|Round 2 · Communication style|第2轮 · 沟通风格噪音|รอบ 2 · อุปสรรคจากรูปแบบการสื่อสาร|Tour 2 · Style de communication|Babak 2 · Gaya komunikasi|ຮອບ 2 · ຮູບແບບການສື່ສານ|دور 2 · اندازِ گفتگو
r3|Round 3 · Stereotypes|第3轮 · 刻板印象噪音|รอบ 3 · อุปสรรคจากภาพเหมารวม|Tour 3 · Stéréotypes|Babak 3 · Stereotip|ຮອບ 3 · ພາບເໝົາລວມ|دور 3 · دقیانوسی تصورات
r4|Round 4 · Workplace relationships|第4轮 · 关系噪音|รอบ 4 · อุปสรรคจากความสัมพันธ์ในที่ทำงาน|Tour 4 · Relations au travail|Babak 4 · Relasi di tempat kerja|ຮອບ 4 · ຄວາມສຳພັນໃນບ່ອນເຮັດວຽກ|دور 4 · کام کی جگہ کے تعلقات
david|David says|David 说|เดวิดพูดว่า|David dit|David berkata|ເດວິດເວົ້າວ່າ|ڈیوڈ کہتا ہے
zhang|Xiao Zhang says|小张说|เสี่ยวจางพูดว่า|Xiao Zhang dit|Xiao Zhang berkata|ສຽວຈາງເວົ້າວ່າ|شیاؤ ژانگ کہتا ہے
hearZ|How Xiao Zhang takes it|小张的理解|เสี่ยวจางเข้าใจว่า|Ce que comprend Xiao Zhang|Pemahaman Xiao Zhang|ສິ່ງທີ່ສຽວຈາງເຂົ້າໃຈ|شیاؤ ژانگ کی سمجھ
hearD|How David takes it|David 的理解|เดวิดเข้าใจว่า|Ce que comprend David|Pemahaman David|ສິ່ງທີ່ເດວິດເຂົ້າໃຈ|ڈیوڈ کی سمجھ
say1|“Can you give me a hand with the report?”|“你能帮我改一下这份报告吗？”|“ช่วยฉันแก้รายงานนี้หน่อยได้ไหม?”|« Tu peux me donner un coup de main pour revoir ce rapport ? »|“Bisakah kamu membantuku memperbaiki laporan ini?”|“ເຈົ້າຊ່ວຍຂ້ອຍແກ້ບົດລາຍງານນີ້ໄດ້ບໍ?”|”کیا تم اس رپورٹ کو بہتر بنانے میں میری مدد کر سکتے ہو؟“
say2|“This report needs to be better.”|“这份报告还需要改进。”|“รายงานนี้ยังต้องปรับปรุง”|« Ce rapport doit être amélioré. »|“Laporan ini masih perlu diperbaiki.”|“ບົດລາຍງານນີ້ຍັງຕ້ອງປັບປຸງ.”|”اس رپورٹ میں ابھی بہتری کی ضرورت ہے۔“
say3|“There’s an issue with the data in section three. It needs revising.”|“第三部分数据有问题，需要改一下。”|“ข้อมูลในส่วนที่สามมีปัญหา ต้องแก้ไขหน่อย”|« Il y a un problème avec les données de la troisième partie. Il faut les corriger. »|“Ada masalah dengan data di bagian ketiga. Datanya perlu diperbaiki.”|“ຂໍ້ມູນໃນພາກທີສາມມີບັນຫາ ຕ້ອງແກ້ໄຂ.”|”تیسرے حصے کے اعداد و شمار میں مسئلہ ہے۔ انہیں درست کرنا ہوگا۔“
say4|“Just take your time. No rush.”|“慢慢来，不着急。”|“ค่อย ๆ ทำไป ไม่ต้องรีบ”|« Prends ton temps, rien ne presse. »|“Kerjakan pelan-pelan. Tidak perlu terburu-buru.”|“ຄ່ອຍໆເຮັດ ບໍ່ຕ້ອງຟ້າວ.”|”آرام سے کرو، کوئی جلدی نہیں۔“
noise1|↓ The message passes through language noise ↓|↓ 消息受到语言噪音的干扰 ↓|↓ ข้อความผ่านอุปสรรคด้านภาษา ↓|↓ Le message traverse un bruit linguistique ↓|↓ Pesan melewati gangguan bahasa ↓|↓ ຂໍ້ຄວາມຜ່ານສິ່ງລົບກວນດ້ານພາສາ ↓|↓ پیغام کو لسانی رکاوٹ کا سامنا ہے ↓
noise2|↓ Communication style affects how the message is heard ↓|↓ 沟通风格影响消息的理解 ↓|↓ รูปแบบการสื่อสารมีผลต่อการตีความข้อความ ↓|↓ Le style de communication influe sur l’interprétation du message ↓|↓ Gaya komunikasi memengaruhi penafsiran pesan ↓|↓ ຮູບແບບການສື່ສານສົ່ງຜົນຕໍ່ການຕີຄວາມ ↓|↓ اندازِ گفتگو پیغام کی سمجھ پر اثر ڈالتا ہے ↓
noise3|↓ Stereotypes filter the message ↓|↓ 刻板印象影响消息的理解 ↓|↓ ภาพเหมารวมมีผลต่อการตีความข้อความ ↓|↓ Les stéréotypes filtrent le message ↓|↓ Stereotip memengaruhi penafsiran pesan ↓|↓ ພາບເໝົາລວມສົ່ງຜົນຕໍ່ການຕີຄວາມ ↓|↓ دقیانوسی تصورات پیغام کی سمجھ پر اثر ڈالتے ہیں ↓
noise4|↓ Workplace relationships affect how the message is heard ↓|↓ 职场关系影响消息的理解 ↓|↓ ความสัมพันธ์ในที่ทำงานมีผลต่อการตีความข้อความ ↓|↓ Les relations au travail influent sur l’interprétation du message ↓|↓ Relasi di tempat kerja memengaruhi penafsiran pesan ↓|↓ ຄວາມສຳພັນໃນບ່ອນເຮັດວຽກສົ່ງຜົນຕໍ່ການຕີຄວາມ ↓|↓ کام کی جگہ کے تعلقات پیغام کی سمجھ پر اثر ڈالتے ہیں ↓
q1|How might Xiao Zhang, a Chinese colleague with intermediate English, misinterpret this idiom if he takes it literally?|小张是英语水平一般的中国同事。如果他按字面理解这个习语，可能会怎么误解？|เสี่ยวจางเป็นเพื่อนร่วมงานชาวจีนที่ใช้ภาษาอังกฤษได้ระดับปานกลาง หากเขาแปลสำนวนนี้ตรงตัว เขาอาจเข้าใจผิดอย่างไร?|Xiao Zhang est un collègue chinois dont l’anglais est de niveau intermédiaire. Quel contresens pourrait-il faire en prenant l’expression au pied de la lettre ?|Xiao Zhang adalah rekan kerja asal Tiongkok dengan kemampuan bahasa Inggris tingkat menengah. Jika ia memahami idiom itu secara harfiah, apa yang mungkin ia salah pahami?|ສຽວຈາງເປັນເພື່ອນຮ່ວມງານຊາວຈີນທີ່ຮູ້ພາສາອັງກິດລະດັບປານກາງ. ຖ້າແປສຳນວນຕາມຕົວອັກສອນ ລາວອາດເຂົ້າໃຈຜິດແນວໃດ?|شیاؤ ژانگ ایک چینی ساتھی ہے جس کی انگریزی درمیانی درجے کی ہے۔ اگر وہ محاورے کو لفظی معنی میں لے تو کیا غلط فہمی ہو سکتی ہے؟
q2|David wants the report improved. What might Xiao Zhang hear as personal criticism?|David 想让小张改进报告。小张可能怎样把这句话听成对自己的批评？|เดวิดต้องการให้ปรับปรุงรายงาน เสี่ยวจางอาจตีความคำพูดนี้ว่าเป็นการตำหนิตัวเองอย่างไร?|David veut que le rapport soit amélioré. Comment Xiao Zhang pourrait-il y voir une critique personnelle ?|David ingin laporannya diperbaiki. Bagaimana Xiao Zhang mungkin menangkapnya sebagai kritik pribadi?|ເດວິດຢາກໃຫ້ປັບປຸງບົດລາຍງານ. ສຽວຈາງອາດຟັງແລ້ວຄິດວ່າຖືກຕຳໜິແນວໃດ?|ڈیوڈ رپورٹ بہتر کروانا چاہتا ہے۔ شیاؤ ژانگ اسے اپنے اوپر تنقید کیسے سمجھ سکتا ہے؟
q3|David assumes Chinese colleagues always soften criticism. What might he read into Xiao Zhang’s comment?|David 认为中国同事总会委婉地提意见。在这个刻板印象影响下，他可能怎样解读小张的话？|เดวิดเหมารวมว่าเพื่อนร่วมงานชาวจีนมักวิจารณ์อย่างอ้อม ๆ ภายใต้อคตินี้ เขาอาจตีความคำพูดของเสี่ยวจางอย่างไร?|David suppose que ses collègues chinois atténuent toujours leurs critiques. Quelle interprétation ce stéréotype peut-il lui inspirer ?|David beranggapan rekan kerja asal Tiongkok selalu memperhalus kritik. Bagaimana stereotip itu dapat memengaruhi tafsirnya atas ucapan Xiao Zhang?|ເດວິດເໝົາວ່າເພື່ອນຮ່ວມງານຊາວຈີນມັກວິຈານແບບອ້ອມໆ. ພາບເໝົາລວມນີ້ອາດເຮັດໃຫ້ລາວຕີຄວາມຄຳເວົ້າຂອງສຽວຈາງແນວໃດ?|ڈیوڈ سمجھتا ہے کہ چینی ساتھی ہمیشہ تنقید نرم انداز میں کرتے ہیں۔ اس مفروضے کے تحت وہ شیاؤ ژانگ کی بات کو کیسے سمجھ سکتا ہے؟
q4|David is trying to put Xiao Zhang at ease. How might Xiao Zhang misread the report’s priority?|David 是想让小张别紧张。小张可能怎么误判这份报告的优先级？|เดวิดอยากให้เสี่ยวจางสบายใจ เสี่ยวจางอาจเข้าใจความสำคัญเร่งด่วนของรายงานผิดอย่างไร?|David cherche à rassurer Xiao Zhang. Comment celui-ci pourrait-il se tromper sur la priorité du rapport ?|David ingin menenangkan Xiao Zhang. Bagaimana Xiao Zhang mungkin keliru menilai prioritas laporan ini?|ເດວິດຢາກໃຫ້ສຽວຈາງສະບາຍໃຈ. ສຽວຈາງອາດເຂົ້າໃຈລຳດັບຄວາມສຳຄັນຂອງບົດລາຍງານຜິດແນວໃດ?|ڈیوڈ شیاؤ ژانگ کو مطمئن کرنا چاہتا ہے۔ شیاؤ ژانگ رپورٹ کی ترجیح کے بارے میں کیا غلط اندازہ لگا سکتا ہے؟
1A|He wants me to help revise the report.|他想让我帮他改报告。|เขาอยากให้ฉันช่วยแก้รายงาน|Il veut que je l’aide à revoir le rapport.|Dia ingin saya membantu memperbaiki laporan.|ລາວຢາກໃຫ້ຂ້ອຍຊ່ວຍແກ້ບົດລາຍງານ.|وہ رپورٹ میں میری مدد چاہتا ہے۔
1B|Does he want me to show him my hand?|他想让我把手给他看看？|เขาอยากให้ฉันยื่นมือให้ดูหรือ?|Il veut que je lui montre ma main ?|Apa dia ingin saya menunjukkan tangan saya?|ລາວຢາກໃຫ້ຂ້ອຍຍື່ນມືໃຫ້ເບິ່ງບໍ?|کیا وہ میرا ہاتھ دیکھنا چاہتا ہے؟
1C|Does he want to shake my hand?|他想和我握手？|เขาอยากจับมือกับฉันหรือ?|Il veut me serrer la main ?|Apa dia ingin berjabat tangan dengan saya?|ລາວຢາກຈັບມືຂ້ອຍບໍ?|کیا وہ مجھ سے ہاتھ ملانا چاہتا ہے؟
2A|David thinks the report needs work. That’s reasonable feedback.|David 觉得报告需要改进。这是合理的反馈。|เดวิดคิดว่ารายงานต้องปรับปรุง เป็นข้อคิดเห็นที่สมเหตุผล|David juge que le rapport doit être amélioré. C’est une remarque raisonnable.|David menilai laporan ini perlu diperbaiki. Masukannya wajar.|ເດວິດຄິດວ່າບົດລາຍງານຕ້ອງປັບປຸງ. ເປັນຄຳເຫັນທີ່ມີເຫດຜົນ.|ڈیوڈ سمجھتا ہے رپورٹ بہتر ہونی چاہیے۔ یہ معقول رائے ہے۔
2B|David is criticizing me. I must have done a poor job.|David 在批评我。我肯定做得很差。|เดวิดกำลังตำหนิฉัน ฉันคงทำได้แย่มาก|David me critique. J’ai dû mal travailler.|David mengkritik saya. Pekerjaan saya pasti buruk.|ເດວິດກຳລັງຕຳໜິຂ້ອຍ. ຂ້ອຍຄົງເຮັດໄດ້ບໍ່ດີ.|ڈیوڈ مجھ پر تنقید کر رہا ہے۔ میرا کام ضرور خراب تھا۔
2C|David is saying the report is good.|David 在夸报告不错。|เดวิดชมว่ารายงานดี|David dit que le rapport est bon.|David memuji laporan ini.|ເດວິດຊົມວ່າບົດລາຍງານດີ.|ڈیوڈ کہہ رہا ہے کہ رپورٹ اچھی ہے۔
3A|Xiao Zhang pointed to a specific problem. Only section three needs revising.|小张直接指出了问题，只需要改第三部分。|เสี่ยวจางชี้ปัญหาโดยตรง แก้เฉพาะส่วนที่สามก็พอ|Xiao Zhang a signalé un problème précis. Seule la troisième partie doit être corrigée.|Xiao Zhang menyebut masalahnya secara langsung. Cukup perbaiki bagian ketiga.|ສຽວຈາງຊີ້ບັນຫາໂດຍກົງ. ແກ້ສະເພາະພາກທີສາມກໍພໍ.|شیاؤ ژانگ نے مسئلہ صاف بتایا ہے۔ صرف تیسرا حصہ درست کرنا ہے۔
3B|If he’s putting it that mildly, the problem must be serious. The whole report may be flawed.|他说得这么委婉，问题一定很严重，可能整个报告都不行。|เขาพูดอ้อมขนาดนี้ ปัญหาคงร้ายแรง อาจต้องแก้ทั้งรายงาน|S’il le dit avec autant de ménagement, le problème doit être grave. Tout le rapport est peut-être à revoir.|Kalau ia mengatakannya sehalus itu, masalahnya pasti serius. Mungkin seluruh laporan bermasalah.|ຖ້າລາວເວົ້າອ້ອມແບບນີ້ ບັນຫາຄົງຮ້າຍແຮງ. ອາດມີບັນຫາທັງບົດລາຍງານ.|اگر وہ اتنے نرم انداز میں کہہ رہا ہے تو مسئلہ ضرور سنگین ہے۔ شاید پوری رپورٹ میں خرابی ہے۔
3C|Xiao Zhang is brushing me off. He doesn’t want to help.|小张在敷衍我，他不想帮我。|เสี่ยวจางพูดให้พ้นตัว เขาไม่อยากช่วยฉัน|Xiao Zhang cherche à se débarrasser de moi. Il ne veut pas m’aider.|Xiao Zhang hanya menanggapi sekadarnya. Ia tidak mau membantu saya.|ສຽວຈາງຕອບຂໍໄປທີ. ລາວບໍ່ຢາກຊ່ວຍຂ້ອຍ.|شیاؤ ژانگ ٹال مٹول کر رہا ہے۔ وہ میری مدد نہیں کرنا چاہتا۔
4A|David is being considerate and wants me to work at my own pace.|David 很体谅我，让我按自己的节奏做。|เดวิดเข้าใจฉันและให้ฉันทำตามจังหวะของตัวเอง|David est prévenant. Il me laisse travailler à mon rythme.|David pengertian dan membiarkan saya bekerja sesuai ritme saya.|ເດວິດເຂົ້າໃຈຂ້ອຍ ແລະໃຫ້ຂ້ອຍເຮັດຕາມຈັງຫວະຂອງຕົນເອງ.|ڈیوڈ میرا خیال کر رہا ہے اور چاہتا ہے کہ میں اپنی رفتار سے کام کروں۔
4B|The report isn’t important. David doesn’t need it soon.|这份报告不重要，David 不急着要。|รายงานนี้ไม่สำคัญ เดวิดยังไม่ต้องการเร็ว ๆ นี้|Le rapport n’est pas important. David n’en a pas besoin rapidement.|Laporan ini tidak penting. David belum membutuhkannya dalam waktu dekat.|ບົດລາຍງານນີ້ບໍ່ສຳຄັນ. ເດວິດຍັງບໍ່ຟ້າວໃຊ້.|یہ رپورٹ اہم نہیں۔ ڈیوڈ کو یہ جلد نہیں چاہیے۔
4C|David is being sarcastic about how slowly I work.|David 在讽刺我做得太慢。|เดวิดประชดว่าฉันทำงานช้าเกินไป|David se moque de ma lenteur.|David menyindir saya karena bekerja terlalu lambat.|ເດວິດເວົ້າປະຊົດວ່າຂ້ອຍເຮັດວຽກຊ້າເກີນໄປ.|ڈیوڈ طنز کر رہا ہے کہ میں بہت آہستہ کام کرتا ہوں۔
why1|“Give me a hand” means “help me.” Xiao Zhang takes “hand” literally in this example.|“Give me a hand”是“帮我一下”。在这个情境中，小张按字面理解了“手”。|“Give me a hand” แปลว่า “ช่วยหน่อย” ในตัวอย่างนี้เสี่ยวจางเข้าใจคำว่า “มือ” ตามตัวอักษร|« Give me a hand » veut dire « aide-moi ». Ici, Xiao Zhang comprend le mot « main » au sens littéral.|“Give me a hand” berarti “bantu saya”. Dalam contoh ini Xiao Zhang memahami kata “tangan” secara harfiah.|“Give me a hand” ໝາຍເຖິງ “ຊ່ວຍຂ້ອຍແດ່”. ໃນຕົວຢ່າງນີ້ ສຽວຈາງເຂົ້າໃຈຄຳວ່າ “ມື” ຕາມຕົວອັກສອນ.|”Give me a hand“ کا مطلب ”میری مدد کرو“ ہے۔ اس مثال میں شیاؤ ژانگ ”ہاتھ“ کو لفظی معنی میں لیتا ہے۔
why2|David is commenting on the report. Xiao Zhang hears the direct feedback as a judgment of his own performance.|David 针对的是报告。小张却把直接的反馈听成了对自己工作表现的批评。|เดวิดพูดถึงรายงาน แต่เสี่ยวจางได้ยินคำวิจารณ์ตรง ๆ นั้นเป็นการตำหนิผลงานของตน|David parle du rapport. Xiao Zhang comprend ce retour direct comme un jugement sur son travail.|David mengomentari laporannya. Xiao Zhang menangkap masukan langsung itu sebagai penilaian atas kinerjanya.|ເດວິດອອກຄຳເຫັນຕໍ່ບົດລາຍງານ. ແຕ່ສຽວຈາງຟັງຄຳເຫັນກົງໆນັ້ນວ່າເປັນການຕຳໜິຜົນງານຂອງຕົນ.|ڈیوڈ رپورٹ پر رائے دے رہا ہے۔ شیاؤ ژانگ اس براہِ راست رائے کو اپنی کارکردگی پر تنقید سمجھتا ہے۔
why3|Xiao Zhang means exactly what he says: revise the data in section three. David’s stereotype leads him to read a much stronger criticism into it.|小张的意思就是改第三部分数据。David 受刻板印象影响，把这句话听成了更严厉的批评。|เสี่ยวจางหมายถึงให้แก้ข้อมูลส่วนที่สามเท่านั้น แต่ภาพเหมารวมทำให้เดวิดตีความว่าเป็นคำตำหนิที่รุนแรงกว่า|Xiao Zhang demande simplement de corriger les données de la troisième partie. Le stéréotype amène David à y voir une critique bien plus sévère.|Xiao Zhang hanya meminta data bagian ketiga diperbaiki. Stereotip membuat David menganggapnya sebagai kritik yang jauh lebih keras.|ສຽວຈາງໝາຍເຖິງໃຫ້ແກ້ຂໍ້ມູນພາກທີສາມເທົ່ານັ້ນ. ພາບເໝົາລວມເຮັດໃຫ້ເດວິດຕີຄວາມວ່າເປັນການວິຈານທີ່ແຮງກວ່າ.|شیاؤ ژانگ صرف تیسرے حصے کے اعداد و شمار درست کرنا چاہتا ہے۔ دقیانوسی تصور کے باعث ڈیوڈ اسے کہیں زیادہ سخت تنقید سمجھ لیتا ہے۔
why4|Xiao Zhang takes “no rush” to mean the report is a low priority. He tackles his boss’s tasks first. David expected it that week, but it was delayed by two weeks.|小张把“不急”听成了“不重要”，先做上司交代的事。David 原以为当周能收到，结果拖了两周。|เสี่ยวจางเข้าใจว่า “ไม่ต้องรีบ” หมายถึงรายงานมีความสำคัญต่ำ จึงทำงานที่หัวหน้ามอบหมายก่อน เดวิดคาดว่าจะได้ในสัปดาห์นั้น แต่รายงานล่าช้าไปสองสัปดาห์|Xiao Zhang comprend que le rapport passe après les autres tâches et s’occupe d’abord du travail donné par son supérieur. David attendait le rapport cette semaine-là, mais il a pris deux semaines de retard.|Xiao Zhang mengira laporan itu berprioritas rendah dan mengerjakan tugas atasannya lebih dulu. David mengharapkan laporan itu pada minggu tersebut, tetapi laporan terlambat dua minggu.|ສຽວຈາງເຂົ້າໃຈວ່າ “ບໍ່ຟ້າວ” ໝາຍເຖິງບໍ່ສຳຄັນ ຈຶ່ງເຮັດວຽກທີ່ຫົວໜ້າມອບໝາຍກ່ອນ. ເດວິດຄາດວ່າຈະໄດ້ບົດລາຍງານໃນອາທິດນັ້ນ ແຕ່ຊ້າໄປສອງອາທິດ.|شیاؤ ژانگ ”کوئی جلدی نہیں“ کا مطلب کم ترجیح سمجھتا ہے اور افسر کا کام پہلے کرتا ہے۔ ڈیوڈ کو اسی ہفتے رپورٹ کی توقع تھی، مگر وہ دو ہفتے تاخیر سے ملی۔
try|Try again|再想想|ลองคิดอีกครั้ง|Réessayez|Coba lagi|ລອງຄິດອີກເທື່ອ|دوبارہ سوچیں
correct|Correct|选对了|ถูกต้อง|Bonne réponse|Benar|ຖືກຕ້ອງ|درست
f1A|That is what David means. What happens if Xiao Zhang takes the idiom literally?|这是 David 的本意。如果小张按字面理解这个习语呢？|นั่นคือสิ่งที่เดวิดหมายถึง แต่ถ้าเสี่ยวจางแปลสำนวนตรงตัวล่ะ?|C’est bien ce que David veut dire. Et si Xiao Zhang prenait l’expression au pied de la lettre ?|Itulah maksud David. Bagaimana jika Xiao Zhang memahami idiomnya secara harfiah?|ນັ້ນແມ່ນເຈດຕະນາຂອງເດວິດ. ຖ້າສຽວຈາງແປຕາມຕົວອັກສອນເດ?|یہ ڈیوڈ کا اصل مطلب ہے۔ اگر شیاؤ ژانگ محاورے کو لفظی معنی میں لے تو؟
f1C|The phrase mentions a hand, but David is not offering a handshake.|这句话提到了“手”，但 David 不是要握手。|ประโยคนี้มีคำว่า “มือ” แต่เดวิดไม่ได้ขอจับมือ|L’expression parle d’une main, mais David ne propose pas de serrer la main.|Ungkapan itu menyebut tangan, tetapi David tidak mengajak berjabat tangan.|ປະໂຫຍກນີ້ມີຄຳວ່າ “ມື” ແຕ່ເດວິດບໍ່ໄດ້ຂໍຈັບມື.|جملے میں ہاتھ کا ذکر ہے، مگر ڈیوڈ ہاتھ ملانے کو نہیں کہہ رہا۔
f2A|That fits David’s intent. How might the same words sound like personal criticism to Xiao Zhang?|这符合 David 的本意。同一句话怎样会被小张听成对自己的批评？|ตรงกับเจตนาของเดวิด แต่เสี่ยวจางอาจได้ยินเป็นการตำหนิตัวเองอย่างไร?|C’est bien l’intention de David. Comment Xiao Zhang pourrait-il y entendre une critique personnelle ?|Itu sesuai dengan maksud David. Bagaimana ucapan yang sama bisa terdengar seperti kritik pribadi bagi Xiao Zhang?|ນັ້ນກົງກັບເຈດຕະນາຂອງເດວິດ. ສຽວຈາງອາດຟັງແລ້ວຄິດວ່າຖືກຕຳໜິແນວໃດ?|یہ ڈیوڈ کے مقصد سے میل کھاتا ہے۔ یہی بات شیاؤ ژانگ کو ذاتی تنقید کیسے لگ سکتی ہے؟
f2C|“Needs to be better” signals a need for improvement.|“还需要改进”是在指出报告有待改进。|“ยังต้องปรับปรุง” แสดงว่ารายงานยังต้องแก้ไข|« Doit être amélioré » indique qu’un progrès est attendu.|“Masih perlu diperbaiki” menunjukkan perlunya perbaikan.|“ຍັງຕ້ອງປັບປຸງ” ຊີ້ວ່າບົດລາຍງານຍັງຕ້ອງແກ້ໄຂ.|”مزید بہتر ہونا چاہیے“ رپورٹ میں بہتری کی ضرورت بتاتا ہے۔
f3A|That is Xiao Zhang’s literal meaning. Consider what David’s assumption might lead him to infer.|这是小张的字面意思。想想 David 的预设会让他推断出什么。|นั่นคือความหมายตรง ๆ ของเสี่ยวจาง ลองคิดว่าสมมติฐานของเดวิดจะทำให้เขาอนุมานอะไร|C’est le sens littéral. Que pourrait en déduire David à partir de son idée préconçue ?|Itulah makna harfiahnya. Pertimbangkan apa yang mungkin disimpulkan David berdasarkan asumsinya.|ນັ້ນແມ່ນຄວາມໝາຍຕາມຕົວອັກສອນ. ລອງຄິດວ່າສິ່ງທີ່ເດວິດຄິດໄວ້ກ່ອນຈະພາໃຫ້ລາວສະຫຼຸບຫຍັງ.|یہ شیاؤ ژانگ کی بات کا لفظی مطلب ہے۔ سوچیے کہ ڈیوڈ اپنے مفروضے کی بنا پر کیا نتیجہ نکال سکتا ہے۔
f3C|Xiao Zhang identifies a specific data problem. The stereotype makes David exaggerate the severity of the criticism.|小张指出了具体的数据问题。刻板印象让 David 高估了批评的严重程度。|เสี่ยวจางชี้ปัญหาข้อมูลอย่างเจาะจง ภาพเหมารวมทำให้เดวิดคิดว่าคำตำหนิรุนแรงกว่าที่เป็นจริง|Xiao Zhang signale un problème précis. Le stéréotype pousse David à surestimer la gravité de la critique.|Xiao Zhang menunjukkan masalah data yang spesifik. Stereotip membuat David melebih-lebihkan kerasnya kritik itu.|ສຽວຈາງຊີ້ບັນຫາຂໍ້ມູນສະເພາະ. ພາບເໝົາລວມເຮັດໃຫ້ເດວິດຄິດວ່າການວິຈານຮຸນແຮງເກີນຈິງ.|شیاؤ ژانگ نے اعداد و شمار کا ایک خاص مسئلہ بتایا ہے۔ دقیانوسی تصور ڈیوڈ کو تنقید زیادہ سخت سمجھنے پر مائل کرتا ہے۔
f4A|That is David’s intention. What if Xiao Zhang treats reassurance as a clue about priority?|这是 David 的本意。如果小张把安慰的话当成了优先级提示呢？|นั่นคือเจตนาของเดวิด แต่ถ้าเสี่ยวจางใช้คำปลอบใจเป็นสัญญาณบอกลำดับความสำคัญล่ะ?|C’est l’intention de David. Et si Xiao Zhang y voyait un indice sur la priorité du rapport ?|Itulah maksud David. Bagaimana jika Xiao Zhang menganggap penenang itu sebagai petunjuk prioritas?|ນັ້ນແມ່ນເຈດຕະນາຂອງເດວິດ. ຖ້າສຽວຈາງເອົາຄຳປອບໃຈມາຕີຄວາມວ່າວຽກນີ້ສຳຄັນປານໃດເດ?|یہ ڈیوڈ کا اصل مقصد ہے۔ اگر شیاؤ ژانگ تسلی کو کام کی ترجیح کا اشارہ سمجھ لے تو؟
f4C|David is reassuring him. The misunderstanding concerns priority and timing.|David 是在安慰他。误会出在优先级和交付时间上。|เดวิดกำลังปลอบใจเขา ความเข้าใจผิดอยู่ที่ลำดับความสำคัญและกำหนดส่ง|David cherche à le rassurer. Le malentendu porte sur la priorité et le délai.|David sedang menenangkannya. Kesalahpahaman menyangkut prioritas dan tenggat.|ເດວິດກຳລັງປອບໃຈລາວ. ການເຂົ້າໃຈຜິດແມ່ນເລື່ອງລຳດັບຄວາມສຳຄັນແລະກຳນົດສົ່ງ.|ڈیوڈ اسے تسلی دے رہا ہے۔ غلط فہمی کام کی ترجیح اور وقت سے متعلق ہے۔
summary|The Noise in the Middle|中间那道噪音墙|สิ่งรบกวนระหว่างผู้ส่งกับผู้รับ|Le bruit entre émetteur et destinataire|Gangguan antara pengirim dan penerima|ສິ່ງລົບກວນລະຫວ່າງຜູ້ສົ່ງແລະຜູ້ຮັບ|پیغام کی راہ میں رکاوٹیں
sumTag|Simulation debrief|互动回顾|ทบทวนสถานการณ์จำลอง|Bilan de la simulation|Ulasan simulasi|ທົບທວນການຈຳລອງ|مشق کا جائزہ
sumIntro|Four kinds of noise can affect a message across cultures.|跨文化沟通中，四类噪音可能影响消息的理解。|การสื่อสารข้ามวัฒนธรรมอาจได้รับผลจากอุปสรรคสี่ประเภท|Quatre types de bruit peuvent influencer la compréhension d’un message entre cultures.|Empat jenis gangguan dapat memengaruhi pemahaman pesan lintas budaya.|ສິ່ງລົບກວນສີ່ປະເພດອາດສົ່ງຜົນຕໍ່ການເຂົ້າໃຈຂໍ້ຄວາມຂ້າມວັດທະນະທຳ.|مختلف ثقافتوں کے درمیان پیغام کی سمجھ پر چار طرح کی رکاوٹیں اثر ڈال سکتی ہیں۔
sum1|Language · Idioms, vocabulary and translation|语言 · 习语、词汇和翻译|ภาษา · สำนวน คำศัพท์ และการแปล|Langue · Expressions, vocabulaire et traduction|Bahasa · Idiom, kosakata, dan terjemahan|ພາສາ · ສຳນວນ, ຄຳສັບ ແລະ ການແປ|زبان · محاورے، الفاظ اور ترجمہ
sum2|Style · Direct vs. tactful phrasing|风格 · 直接或委婉的说法|รูปแบบ · การพูดตรงหรือพูดอย่างนุ่มนวล|Style · Formulation directe ou nuancée|Gaya · Ungkapan langsung atau halus|ຮູບແບບ · ການເວົ້າກົງໆ ຫຼື ເວົ້າອ້ອມໆ|انداز · دوٹوک یا نرم اندازِ بیان
sum3|Stereotypes · Assumptions shape interpretation|刻板印象 · 先入为主的假设影响理解|ภาพเหมารวม · ข้อสันนิษฐานมีผลต่อการตีความ|Stéréotypes · Les idées préconçues orientent l’interprétation|Stereotip · Prasangka membentuk penafsiran|ພາບເໝົາລວມ · ການຄິດໄວ້ກ່ອນສົ່ງຜົນຕໍ່ການຕີຄວາມ|دقیانوسی تصورات · پیشگی مفروضے سمجھ پر اثر ڈالتے ہیں
sum4|Relationships · Power distance and relative roles|关系 · 权力距离和双方的角色定位|ความสัมพันธ์ · ระยะห่างเชิงอำนาจและบทบาทของทั้งสองฝ่าย|Relations · Distance hiérarchique et rôles respectifs|Relasi · Jarak kekuasaan dan peran masing-masing|ຄວາມສຳພັນ · ໄລຍະຫ່າງດ້ານອຳນາດ ແລະ ບົດບາດຂອງສອງຝ່າຍ|تعلقات · اختیارات کا فاصلہ اور دونوں فریقوں کے کردار
sumPoint|What you mean may differ from what the other person hears. Bridging that gap is a goal of cross-cultural communication.|你想表达的意思未必是对方听到的意思。缩小这个差距是跨文化沟通的目标之一。|สิ่งที่เราตั้งใจสื่ออาจต่างจากสิ่งที่อีกฝ่ายเข้าใจ การลดช่องว่างนี้เป็นเป้าหมายหนึ่งของการสื่อสารข้ามวัฒนธรรม|Ce que vous voulez dire peut différer de ce que l’autre comprend. Réduire cet écart est un objectif de la communication interculturelle.|Maksud Anda bisa berbeda dari yang dipahami lawan bicara. Menjembatani kesenjangan itu adalah salah satu tujuan komunikasi lintas budaya.|ສິ່ງທີ່ເຮົາຕັ້ງໃຈສື່ອາດຕ່າງຈາກສິ່ງທີ່ອີກຝ່າຍເຂົ້າໃຈ. ການຫຼຸດຊ່ອງຫວ່າງນີ້ແມ່ນໜຶ່ງໃນເປົ້າໝາຍຂອງການສື່ສານຂ້າມວັດທະນະທຳ.|آپ کا مقصد اور دوسرے کی سمجھ مختلف ہو سکتے ہیں۔ یہ فرق کم کرنا بین الثقافتی گفتگو کا ایک مقصد ہے۔
sumNext|Next, use the communication model to examine each kind of noise.|接下来用沟通模型逐一分析这些噪音。|ต่อไปใช้แบบจำลองการสื่อสารวิเคราะห์อุปสรรคทีละประเภท|Ensuite, utilisez le modèle de communication pour examiner chaque type de bruit.|Selanjutnya, gunakan model komunikasi untuk menelaah tiap jenis gangguan.|ຕໍ່ໄປ ໃຊ້ແບບຈຳລອງການສື່ສານເພື່ອວິເຄາະສິ່ງລົບກວນແຕ່ລະປະເພດ.|اگلے مرحلے میں ابلاغی ماڈل سے ہر رکاوٹ کا جائزہ لیں۔
practice|Practice|巩固练习|แบบฝึกหัด|Exercice|Latihan|ແບບຝຶກຫັດ|مشق
decode|Decode these workplace phrases|解码职场话|ถอดความคำพูดในที่ทำงาน|Décoder les expressions au travail|Menafsirkan ungkapan di tempat kerja|ຖອດຄວາມຄຳເວົ້າໃນບ່ອນເຮັດວຽກ|دفتری جملوں کا مفہوم سمجھیں
matched|Matched|已配对|จับคู่แล้ว|Associations|Cocok|ຈັບຄູ່ແລ້ວ|ملائے گئے
attempts|Attempts|尝试次数|จำนวนครั้งที่ลอง|Tentatives|Percobaan|ຈຳນວນຄັ້ງທີ່ລອງ|کوششیں
ungraded|Ungraded practice|练习不计分|แบบฝึกหัดไม่คิดคะแนน|Exercice non noté|Latihan tanpa nilai|ແບບຝຶກຫັດບໍ່ຄິດຄະແນນ|بغیر نمبر کی مشق
saying|Workplace phrase|中文职场话|คำพูดในที่ทำงาน|Expression au travail|Ungkapan di tempat kerja|ຄຳເວົ້າໃນບ່ອນເຮັດວຽກ|دفتری جملہ
meaning|Possible implied meaning|可能的言外之意|ความหมายโดยนัยที่เป็นไปได้|Sens implicite possible|Kemungkinan makna tersirat|ຄວາມໝາຍແຝງທີ່ເປັນໄປໄດ້|ممکنہ پوشیدہ مطلب
l1|“Let’s look into it further.”|“我们再研究研究。”|“ขอพิจารณาเพิ่มเติมอีกหน่อย”|« Examinons encore la question. »|“Mari kita kaji lebih lanjut.”|“ພວກເຮົາລອງພິຈາລະນາຕື່ມອີກ.”|”آئیے اس پر کچھ اور غور کریں۔“
l2|“I agree in principle.”|“原则上同意。”|“เห็นด้วยในหลักการ”|« Je suis d’accord sur le principe. »|“Pada prinsipnya saya setuju.”|“ໂດຍຫຼັກການແລ້ວຂ້ອຍເຫັນດີ.”|”اصولی طور پر میں متفق ہوں۔“
l3|“I’ll do my best.”|“我尽量。”|“จะพยายามให้เต็มที่”|« Je ferai de mon mieux. »|“Saya akan berusaha semampu saya.”|“ຂ້ອຍຈະພະຍາຍາມໃຫ້ເຕັມທີ່.”|”میں پوری کوشش کروں گا۔“
l4|“You have great potential.”|“你很有潜力。”|“คุณมีศักยภาพมาก”|« Vous avez beaucoup de potentiel. »|“Anda punya potensi besar.”|“ເຈົ້າມີສັກກະຍະພາບຫຼາຍ.”|”آپ میں بہت صلاحیت ہے۔“
rB|Your performance does not yet meet expectations.|你目前的表现还达不到要求。|ผลงานของคุณยังไม่ถึงเกณฑ์ที่คาดหวัง|Vos résultats ne répondent pas encore aux attentes.|Kinerja Anda belum memenuhi harapan.|ຜົນງານຂອງເຈົ້າຍັງບໍ່ເຖິງທີ່ຄາດຫວັງ.|آپ کی کارکردگی ابھی توقعات پر پوری نہیں اترتی۔
rD|It’s a refusal, phrased so you can save face.|我是在拒绝，但给你留了面子。|เป็นการปฏิเสธแบบรักษาหน้าอีกฝ่าย|C’est un refus formulé de façon à vous laisser sauver la face.|Ini penolakan yang disampaikan dengan cara yang menjaga harga diri Anda.|ນີ້ແມ່ນການປະຕິເສດໂດຍຍັງຮັກສາໜ້າໃຫ້ເຈົ້າ.|یہ انکار ہے، مگر بات اس انداز میں کہی گئی ہے کہ آپ کی عزتِ نفس برقرار رہے۔
rC|I’m not making a promise. Please don’t count on it.|我没有作承诺，你先别指望这件事一定能成。|ฉันยังไม่รับปาก อย่าเพิ่งคาดหวังว่าจะสำเร็จแน่นอน|Je ne prends aucun engagement. Ne comptez pas là-dessus.|Saya tidak menjanjikan hasilnya. Jangan mengandalkannya dulu.|ຂ້ອຍຍັງບໍ່ຮັບປາກ. ຢ່າຟ້າວຄາດຫວັງວ່າຈະສຳເລັດແນ່ນອນ.|میں وعدہ نہیں کر رہا۔ ابھی اس پر بھروسا نہ کریں۔
rA|I actually disagree, but I’m reluctant to say so outright.|其实我不同意，但不好意思直说。|จริง ๆ แล้วฉันไม่เห็นด้วย แต่ไม่อยากพูดตรง ๆ|En réalité, je ne suis pas d’accord, mais j’hésite à le dire franchement.|Sebenarnya saya tidak setuju, tetapi enggan mengatakannya terus terang.|ແທ້ຈິງແລ້ວຂ້ອຍບໍ່ເຫັນດີ ແຕ່ບໍ່ຢາກເວົ້າກົງໆ.|درحقیقت میں متفق نہیں، مگر صاف لفظوں میں کہنے سے جھجک رہا ہوں۔
reset|Reset|重置|เริ่มใหม่|Réinitialiser|Atur ulang|ເລີ່ມໃໝ່|ازسرنو شروع کریں
answers|Show answers|查看解析|ดูเฉลย|Voir les réponses|Lihat jawaban|ເບິ່ງຄຳຕອບ|جواب دیکھیں
done|All four matched. Check the context before inferring an implied meaning.|四组已配对。判断言外之意时还要结合上下文。|จับคู่ครบทั้งสี่ข้อ ก่อนตีความโดยนัยควรดูบริบท|Les quatre associations sont trouvées. Vérifiez le contexte avant de déduire un sous-entendu.|Keempat pasangan sudah cocok. Periksa konteks sebelum menyimpulkan makna tersirat.|ຈັບຄູ່ຄົບສີ່ຄູ່ແລ້ວ. ກວດເບິ່ງບໍລິບົດກ່ອນສະຫຼຸບຄວາມໝາຍແຝງ.|چاروں جوڑ مکمل ہیں۔ پوشیدہ مطلب اخذ کرنے سے پہلے سیاق دیکھیں۔
first|Select a phrase on the left, then its implied meaning on the right.|先选左边的职场话，再选右边的言外之意。|เลือกคำพูดด้านซ้ายก่อน แล้วเลือกความหมายโดยนัยด้านขวา|Sélectionnez d’abord une expression à gauche, puis son sens implicite à droite.|Pilih ungkapan di sebelah kiri, lalu makna tersiratnya di sebelah kanan.|ເລືອກຄຳເວົ້າຢູ່ເບື້ອງຊ້າຍກ່ອນ ແລ້ວເລືອກຄວາມໝາຍແຝງຢູ່ເບື້ອງຂວາ.|پہلے بائیں طرف جملہ منتخب کریں، پھر دائیں طرف اس کا پوشیدہ مطلب۔
write|Exercise 2 · Write a suggestion|练习二 · 写建议|แบบฝึกหัด 2 · เขียนข้อเสนอ|Exercice 2 · Rédiger une suggestion|Latihan 2 · Tulis saran|ແບບຝຶກຫັດ 2 · ຂຽນຂໍ້ສະເໜີ|مشق 2 · ایک تجویز لکھیں
library|Early visitors take the library’s window seats, leaving none for students who come in the afternoon to sit in the sun. Suggest a two-hour limit per person to the library staff.|图书馆靠窗座位常被早到的同学占满，下午来晒太阳的同学找不到位置。请向图书馆工作人员建议靠窗座位每人限用两小时。|นักศึกษาที่มาก่อนมักจับจองที่นั่งริมหน้าต่างในห้องสมุดจนเต็ม นักศึกษาที่มาช่วงบ่ายเพื่อรับแดดจึงไม่มีที่นั่ง ลองเสนอให้เจ้าหน้าที่จำกัดการนั่งคนละสองชั่วโมง|Les premiers arrivés occupent les places près des fenêtres de la bibliothèque. Ceux qui viennent l’après-midi pour profiter du soleil n’en trouvent plus. Proposez au personnel de limiter leur usage à deux heures par personne.|Pengunjung yang datang lebih awal memenuhi kursi dekat jendela perpustakaan. Mahasiswa yang datang sore untuk menikmati sinar matahari tidak kebagian tempat. Usulkan batas dua jam per orang kepada petugas perpustakaan.|ນັກສຶກສາທີ່ມາກ່ອນນັ່ງເຕັມບ່ອນໃກ້ປ່ອງຢ້ຽມໃນຫ້ອງສະໝຸດ. ຜູ້ທີ່ມາຮັບແດດຕອນບ່າຍຈຶ່ງບໍ່ມີບ່ອນນັ່ງ. ສະເໜີໃຫ້ພະນັກງານຈຳກັດການນັ່ງຄົນລະສອງຊົ່ວໂມງ.|جلد آنے والے طلبہ کتب خانے میں کھڑکی کے پاس کی نشستیں لے لیتے ہیں۔ دوپہر میں دھوپ کے لیے آنے والے طلبہ کو جگہ نہیں ملتی۔ عملے کو فی فرد دو گھنٹے کی حد تجویز کریں۔
chinese|Chinese response|中文表达|คำตอบภาษาจีน|Réponse en chinois|Jawaban dalam bahasa Mandarin|ຄຳຕອບພາສາຈີນ|چینی میں جواب
english|English response|英文表达|คำตอบภาษาอังกฤษ|Réponse en anglais|Jawaban dalam bahasa Inggris|ຄຳຕອບພາສາອັງກິດ|انگریزی میں جواب
compare|Compare communication styles|查看沟通风格对照|ดูการเปรียบเทียบรูปแบบการสื่อสาร|Comparer les styles de communication|Bandingkan gaya komunikasi|ປຽບທຽບຮູບແບບການສື່ສານ|اندازِ گفتگو کا موازنہ کریں
trait|Trait|特征|ลักษณะ|Caractéristique|Ciri|ລັກສະນະ|خصوصیت
order|Order of ideas|语序逻辑|ลำดับความคิด|Ordre des idées|Urutan gagasan|ລຳດັບແນວຄິດ|خیالات کی ترتیب
resultFirst|Conclusion first, reasons second|先结论，后原因|กล่าวข้อสรุปก่อน แล้วให้เหตุผล|Conclusion d’abord, raisons ensuite|Kesimpulan dahulu, alasan kemudian|ສະຫຼຸບກ່ອນ ແລ້ວບອກເຫດຜົນ|پہلے نتیجہ، پھر وجوہ
reasonFirst|Reasons first, conclusion second|先原因，后结论|ให้เหตุผลก่อน แล้วกล่าวข้อสรุป|Raisons d’abord, conclusion ensuite|Alasan dahulu, kesimpulan kemudian|ບອກເຫດຜົນກ່ອນ ແລ້ວສະຫຼຸບ|پہلے وجوہ، پھر نتیجہ
principle|Main principle|核心原则|หลักสำคัญ|Principe central|Prinsip utama|ຫຼັກສຳຄັນ|بنیادی اصول
subject|Lead with the subject and state your position clearly.|主语先行，个人立场鲜明。|เริ่มจากประธานและแสดงจุดยืนของตนให้ชัดเจน|Commencer par le sujet et exprimer clairement son point de vue.|Awali dengan subjek dan nyatakan pendirian dengan jelas.|ເລີ່ມດ້ວຍປະທານ ແລະບອກຈຸດຢືນຂອງຕົນໃຫ້ຊັດ.|فاعل سے آغاز کریں اور اپنا موقف واضح کریں۔
context|Set the context and provide enough background.|语境先行，充分交代背景。|วางบริบทก่อนและให้ข้อมูลพื้นหลังอย่างเพียงพอ|Poser le contexte et donner suffisamment d’éléments de fond.|Mulai dari konteks dan berikan latar belakang yang cukup.|ວາງບໍລິບົດກ່ອນ ແລະໃຫ້ຂໍ້ມູນພື້ນຫຼັງຢ່າງພຽງພໍ.|پہلے سیاق واضح کریں اور مناسب پس منظر دیں۔
roots|Cultural influences|文化根源|อิทธิพลทางวัฒนธรรม|Influences culturelles|Pengaruh budaya|ອິດທິພົນທາງວັດທະນະທຳ|ثقافتی اثرات
low|Low-context communication and individualism can encourage clear, efficient expression of personal views and needs.|低语境沟通和个人主义强调清楚、高效地表达个人观点和需求。|การสื่อสารแบบบริบทต่ำและปัจเจกนิยมเน้นการแสดงความเห็นและความต้องการส่วนบุคคลอย่างชัดเจนและมีประสิทธิภาพ|La communication à contexte faible et l’individualisme privilégient l’expression claire et efficace des opinions et besoins personnels.|Komunikasi berkonteks rendah dan individualisme menekankan penyampaian pandangan dan kebutuhan pribadi secara jelas dan efisien.|ການສື່ສານແບບບໍລິບົດຕ່ຳ ແລະປັດເຈກນິຍົມເນັ້ນການສະແດງຄວາມເຫັນແລະຄວາມຕ້ອງການສ່ວນຕົວໃຫ້ຊັດເຈນແລະມີປະສິດທິຜົນ.|کم سیاقی گفتگو اور انفرادیت ذاتی آرا اور ضروریات کے واضح اور مؤثر اظہار کو اہمیت دیتی ہیں۔
high|High-context communication and collectivism can emphasize harmony and relationships and discourage direct conflict.|高语境沟通和集体主义强调和谐与关系，避免直接冲突。|การสื่อสารแบบบริบทสูงและคตินิยมรวมหมู่เน้นความกลมเกลียวและความสัมพันธ์ และหลีกเลี่ยงความขัดแย้งโดยตรง|La communication à contexte fort et le collectivisme privilégient l’harmonie et les relations, et évitent le conflit direct.|Komunikasi berkonteks tinggi dan kolektivisme menekankan keharmonisan dan relasi serta menghindari konflik langsung.|ການສື່ສານແບບບໍລິບົດສູງ ແລະຄະຕິລວມໝູ່ເນັ້ນຄວາມກົມກຽວແລະສາຍສຳພັນ ພ້ອມຫຼີກລ່ຽງການຂັດແຍ້ງໂດຍກົງ.|زیادہ سیاقی گفتگو اور اجتماعیت ہم آہنگی اور تعلقات کو اہمیت دیتی ہیں اور براہِ راست تصادم سے گریز کرتی ہیں۔
effect|Likely effect|沟通效果|ผลที่อาจเกิดขึ้น|Effet possible|Dampak yang mungkin|ຜົນທີ່ອາດເກີດຂຶ້ນ|ممکنہ اثر
direct|Clear and efficient, though it may sound abrupt.|高效、透明，但有时显得突兀或生硬。|ชัดเจนและมีประสิทธิภาพ แต่อาจฟังดูห้วน|Clair et efficace, mais parfois abrupt.|Jelas dan efisien, tetapi terkadang terdengar kaku.|ຊັດເຈນແລະມີປະສິດທິຜົນ ແຕ່ບາງເທື່ອອາດຟັງຫ້ວນ.|واضح اور مؤثر، مگر کبھی قدرے دوٹوک یا سخت محسوس ہو سکتا ہے۔
indirect|Polite and considerate, though it may feel indirect or roundabout.|礼貌、周到，但可能让人觉得不够直接或绕圈子。|สุภาพและคำนึงถึงอีกฝ่าย แต่อาจฟังดูอ้อมค้อม|Poli et attentionné, mais parfois perçu comme indirect ou détourné.|Sopan dan penuh pertimbangan, tetapi bisa terasa tidak langsung atau berputar-putar.|ສຸພາບແລະໃສ່ໃຈອີກຝ່າຍ ແຕ່ອາດຟັງຄືເວົ້າອ້ອມໆ.|مہذب اور خیال رکھنے والا، مگر بالواسطہ یا گھما پھرا محسوس ہو سکتا ہے۔
comparePrompt|Compare your two suggestions. Did the English version lead with the proposal and the Chinese version lead with the reason? Treat these as tendencies you can test against your own writing.|对比你写的两份建议。英文是否先提建议，中文是否先讲原因？可以用自己的写作检验这两种倾向。|เปรียบเทียบข้อเสนอทั้งสองฉบับ ภาษาอังกฤษเริ่มด้วยข้อเสนอ ส่วนภาษาจีนเริ่มด้วยเหตุผลหรือไม่ ลองตรวจสอบแนวโน้มนี้จากสิ่งที่คุณเขียน|Comparez vos deux suggestions. La version anglaise commence-t-elle par la proposition et la version chinoise par la raison ? Vérifiez ces tendances dans vos propres textes.|Bandingkan kedua saran Anda. Apakah versi bahasa Inggris dimulai dengan usulan dan versi bahasa Mandarin dengan alasan? Uji kecenderungan ini pada tulisan Anda sendiri.|ປຽບທຽບຂໍ້ສະເໜີທັງສອງຂອງເຈົ້າ. ສະບັບອັງກິດເລີ່ມຈາກຂໍ້ສະເໜີ ແລະສະບັບຈີນເລີ່ມຈາກເຫດຜົນບໍ? ລອງກວດເບິ່ງຈາກສິ່ງທີ່ເຈົ້າຂຽນເອງ.|اپنی دونوں تجاویز کا موازنہ کریں۔ کیا انگریزی میں تجویز پہلے اور چینی میں وجہ پہلے آئی؟ اپنی تحریر سے ان رجحانات کو پرکھیں۔
close|Close|关闭|ปิด|Fermer|Tutup|ປິດ|بند کریں`.trim().split('\n').map(row => {
    const [key, ...labels] = row.split('|');
    return [key, labels];
  }));
  const picker = document.getElementById('chapter3Language');
  const label = (key, index) => dictionary[key][index];
  function pair(key, inline = false) {
    const span = document.createElement('span');
    span.className = inline ? 'c3-review-pair c3-review-inline' : 'c3-review-pair';
    for (const index of [0, Math.max(1, languages.indexOf(picker.value))]) {
      const line = document.createElement('span');
      line.lang = languages[index];
      line.dir = line.lang === 'ur' ? 'rtl' : 'ltr';
      line.textContent = label(key, index);
      span.append(line);
    }
    return span;
  }
  const bindings = [];
  function bind(element, key, inline = false) {
    if (element) bindings.push(() => element.replaceChildren(pair(key, inline)));
  }
  const rounds = [1, 2, 3, 4];
  for (const round of rounds) {
    const root = document.querySelector(`[data-slide="3b${round}"]`);
    bind(root.querySelector('.section-label .round-tag'), 'r' + round, true);
    const bubble = root.querySelector('.bubble');
    const speaker = bubble.querySelector('.who');
    const quote = document.createElement('span');
    bubble.replaceChildren(speaker, quote);
    bind(speaker, round === 3 ? 'zhang' : 'david', true);
    bind(quote, 'say' + round);
    bind(root.querySelector('.noise-strip'), 'noise' + round, true);
    bind(root.querySelector('.choice-q .q'), 'q' + round);
    for (const option of root.querySelectorAll('.choice-opt')) bind(option, round + option.dataset.pick);
    bind(root.querySelector('#noise' + round + 'Reveal'), 'why' + round);
  }
  const summary = document.querySelector('[data-slide="3b5"]');
  bind(summary.querySelector('.section-label'), 'sumTag', true);
  bind(summary.querySelector('.slide-title'), 'summary');
  bind(summary.querySelector('.primary > div'), 'sumIntro');
  summary.querySelectorAll('.primary > div:nth-child(2) > div').forEach((el, i) => bind(el, 'sum' + (i + 1)));
  bind(summary.querySelector('.concept'), 'sumPoint');
  bind(summary.querySelector('.accent'), 'sumNext');

  const practice = document.getElementById('matchFb').closest('.slide');
  bind(practice.querySelector('.section-label'), 'practice', true);
  bind(practice.querySelector('.slide-title'), 'decode');
  for (const [id, key] of [['matchDone', 'matched'], ['matchAttempts', 'attempts']]) {
    const counter = document.getElementById(id);
    const slot = document.createElement('span');
    counter.parentElement.firstChild.replaceWith(slot);
    bind(slot, key, true);
  }
  bind(practice.querySelector('.match-stats > span:last-child'), 'ungraded', true);
  practice.querySelectorAll('.col-title').forEach((element, index) => bind(element, index ? 'meaning' : 'saying', true));
  practice.querySelectorAll('.match-item').forEach(element => bind(element, element.dataset.id));
  bind(document.getElementById('btnReset'), 'reset', true);
  bind(document.getElementById('btnShowAnswers'), 'answers', true);
  const writing = practice.querySelector('[data-order="4"]');
  bind(writing.firstElementChild, 'write', true);
  bind(writing.querySelector('.scenario-box > div'), 'library');
  const fields = [['cnSuggest', 'chinese'], ['enSuggest', 'english']];
  for (const [id, key] of fields) {
    const field = document.getElementById(id);
    const caption = field.previousElementSibling;
    caption.htmlFor = id;
    bind(caption, key, true);
    // The label already identifies the required language and stays visible while typing.
    field.removeAttribute('placeholder');
  }
  bind(document.getElementById('openTableBtn'), 'compare', true);

  const modal = document.getElementById('tableModal');
  bind(modal.querySelector('h3'), 'compare');
  modal.querySelectorAll('th,td').forEach((element, index) => bind(element, [
    'trait', 'english', 'chinese', 'order', 'resultFirst', 'reasonFirst', 'principle', 'subject', 'context',
    'roots', 'low', 'high', 'effect', 'direct', 'indirect'
  ][index]));
  bind(modal.firstElementChild.lastElementChild, 'comparePrompt');
  const matchFb = document.getElementById('matchFb');
  const matches = {l1:'rD', l2:'rA', l3:'rC', l4:'rB'};
  function updateFeedback(element) {
    const key = element.dataset.reviewFeedback;
    element.replaceChildren();
    if (!key) return;
    if (key === 'answers') {
      const list = document.createElement('ol');
      for (const [phrase, meaning] of Object.entries(matches)) {
        const item = document.createElement('li');
        item.append(pair(phrase, true), pair(meaning));
        list.append(item);
      }
      element.append(list);
    } else {
      if (element.dataset.reviewStatus) element.append(pair(element.dataset.reviewStatus, true));
      element.append(pair(matches[key] || key));
    }
  }

  const feedback = [...rounds.map(round => document.getElementById('noise' + round + 'Fb')), matchFb];
  for (const element of feedback) {
    element.setAttribute('aria-live', 'polite');
    new MutationObserver(() => updateFeedback(element)).observe(element, {
      attributes: true, attributeFilter: ['data-review-feedback', 'data-review-status']
    });
  }
  function refresh() {
    bindings.forEach(draw => draw());
    feedback.forEach(updateFeedback);
    document.getElementById('tableClose').ariaLabel = label('close', 0) + ' / ' + label('close', Math.max(1, languages.indexOf(picker.value)));
  }
  picker.addEventListener('change', refresh);
  refresh();
})();
