/* Chapter 1, page 4. Local, ungraded exploration; no student-note storage changes. */
(() => {
  'use strict';
  const root = document.getElementById('workplaceInquiry');
  if (!root) return;
  // Each language uses the same stable option IDs. Display order is shuffled only once.
  const en = {
    title:'Workplace differences', video:'Watch the comparison video',
    scenes:['1 · Asking for help','2 · After-work messages'], steps:['① Identify differences','② Explore possible reasons'],
    questions:['Which statements match the situations described in the video? Select all that apply.','Which factors might help explain this difference? Select all that apply.'],
    options:[
      ['In the video, Chinese employees prefer to ask their boss to demonstrate every task.','In the European workplaces described, employees who are unsure how to do a task can ask their boss to demonstrate or explain it.','By comparison, the video says Chinese employees tend not to ask their boss directly how to do a task.','In the European workplaces described, bosses usually refuse requests for help with a task.'],
      ['Some teams see asking promptly to avoid mistakes as responsible, so employees feel more comfortable asking their boss for help.','Some employees may worry that saying “I do not know how” will affect their boss’s view of their competence, so they first research or ask colleagues.','Expectations of a boss may differ: some teams emphasise guidance and support; others expect employees to bring an initial proposal.','Differences in how often people ask questions are enough to establish which employees are more competent.'],
      ['In the European workplaces described, emails generally do not require an immediate reply.','The video says work-related WeChat messages in China arrive only during working hours.','The video says European bosses generally require immediate replies to all messages after work.','In the Chinese situations described, WeChat notifications may keep arriving and are often about work.'],
      ['Teams may have different agreements about when to stay in touch for work; some draw clearer boundaries between work and private time.','WeChat makes contact quicker and easier, which can also extend work communication beyond working hours.','Some teams associate quick replies with cooperation and commitment; others organise cooperation through agreed working hours and emergency contact arrangements.','Receiving a work-related WeChat message after work proves that every such message requires an immediate reply.']
    ],
    confirm:'Confirm choices', retry:'Try again', next:'Next question', required:'Select at least one option before confirming.',
    correct:'Your choices match the video.', review:'Review the video evidence and compare your choices.', reference:'Video-supported options', plausible:'Possible explanations', unsupported:'Not supported by the available evidence',
    feedback:[
      'The video contrasts ways of asking for help. It does not say bosses in Europe refuse help, or that Chinese employees ask for every task to be demonstrated. It does not establish differences in competence.',
      'The first three explanations are worth discussing, but the video does not verify the causes. Other explanations are possible. Asking fewer questions does not prove greater competence.',
      'The speaker describes no expectation of an immediate email reply in Europe, except for urgency, and frequent work-related WeChat notifications in China. She does not say every message must be answered immediately.',
      'The first three explanations are worth discussing, but the video does not verify the causes. Receiving a message after work does not by itself establish a duty to reply immediately.'
    ]
  };
  const packs = {
    enZh:{lang:'zh-CN',title:'职场中的差异',video:'观看中欧职场对比视频',scenes:['1 · 向上司求助','2 · 下班后的工作消息'],steps:['① 辨认差异','② 猜测可能的原因'],questions:['哪些陈述符合视频介绍的情境？（多选）','哪些因素可能帮助我们理解这种差异？（多选）'],options:[
      ['视频介绍，中国员工更倾向于让上司示范每一项任务。','在视频描述的欧洲职场中，员工不清楚任务怎么做时，可以请上司示范或解释。','相比之下，视频介绍中国员工较少直接询问上司某件事应该怎样做。','在视频描述的欧洲职场中，上司通常拒绝员工关于任务做法的求助。'],
      ['有些团队把及时提问、避免做错视为负责任，因此员工向上司求助时较少顾虑。','有些员工可能担心说“我不会”会影响上司对自己能力的评价，因此先自行查找或询问同事。','团队对上司职责的理解可能不同：有些更强调指导和支持，有些期待员工带着初步方案来讨论。','仅凭提问次数的差异，就足以判断哪一方员工的工作能力更强。'],
      ['在视频描述的欧洲职场中，邮件通常不要求立即回复。','视频介绍，中国的工作微信消息只在工作时间出现。','视频介绍，欧洲的上司一般要求员工下班后立即回复所有消息。','在视频描述的中国情境中，微信通知可能持续出现，而且常与工作有关。'],
      ['团队对何时保持工作联系的约定可能不同，有些更明确地区分工作时间和私人时间。','微信让联系更即时、更方便，也可能让工作沟通延伸到下班以后。','有些团队把及时回应理解为配合与投入；另一些通过约定的工作时间和紧急联络方式安排合作。','下班后收到工作微信，就能确定每条此类消息都要求立即回复。']
    ],confirm:'确认提交',retry:'重新作答',next:'下一题',required:'请至少勾选一项，再确认提交。',correct:'你的选择与视频内容相符。',review:'请对照视频证据，检查你的选择。',reference:'视频支持的选项',plausible:'值得讨论的可能解释',unsupported:'现有信息不足以支持',feedback:[
      '视频呈现的是求助方式的差异，没有说欧洲上司拒绝提供帮助，也没有说中国员工每项任务都请上司示范，更不能据此判断工作能力。',
      '前三种解释值得讨论，但视频没有验证这些原因，也可能存在其他解释。提问较少不能证明能力更强。',
      '视频介绍欧洲职场通常不期待立即回复邮件，紧急情况除外；中国情境中的工作微信通知较频繁。视频没有说每条消息都必须立即回复。',
      '前三种解释值得讨论，但视频没有验证这些原因。仅凭下班后收到消息，不能认定必须立即回复。'
    ]},
    enTh:{lang:'th',title:'ความแตกต่างในที่ทำงาน',video:'ชมวิดีโอเปรียบเทียบ',scenes:['1 · การขอความช่วยเหลือจากหัวหน้า','2 · ข้อความงานหลังเลิกงาน'],steps:['① ระบุความแตกต่าง','② สำรวจสาเหตุที่เป็นไปได้'],questions:['ข้อความใดตรงกับสถานการณ์ที่วิดีโอกล่าวถึง? เลือกได้หลายข้อ','ปัจจัยใดอาจช่วยอธิบายความแตกต่างนี้? เลือกได้หลายข้อ'],options:[
      ['วิดีโอระบุว่าพนักงานจีนชอบให้หัวหน้าสาธิตงานทุกอย่าง','ในที่ทำงานในยุโรปที่วิดีโอกล่าวถึง หากพนักงานไม่แน่ใจว่าจะทำงานอย่างไร ก็สามารถขอให้หัวหน้าสาธิตหรืออธิบายได้','เมื่อเปรียบเทียบกัน วิดีโอระบุว่าพนักงานจีนมักไม่ถามหัวหน้าโดยตรงว่าควรทำงานอย่างไร','ในที่ทำงานในยุโรปที่วิดีโอกล่าวถึง หัวหน้ามักปฏิเสธคำขอความช่วยเหลือเรื่องวิธีทำงาน'],
      ['บางทีมมองว่าการถามทันทีเพื่อหลีกเลี่ยงข้อผิดพลาดเป็นความรับผิดชอบ พนักงานจึงรู้สึกสบายใจที่จะขอความช่วยเหลือจากหัวหน้า','พนักงานบางคนอาจกังวลว่าการพูดว่า “ทำไม่เป็น” จะทำให้หัวหน้าประเมินความสามารถของตนต่ำลง จึงค้นคว้าเองหรือถามเพื่อนร่วมงานก่อน','ความคาดหวังต่อหัวหน้าอาจต่างกัน บางทีมเน้นการแนะนำและสนับสนุน ส่วนบางทีมคาดหวังให้พนักงานนำข้อเสนอเบื้องต้นมาหารือ','ความแตกต่างของความถี่ในการถามเพียงอย่างเดียวก็เพียงพอที่จะตัดสินว่าพนักงานฝ่ายใดมีความสามารถมากกว่า'],
      ['ในที่ทำงานในยุโรปที่วิดีโอกล่าวถึง โดยทั่วไปไม่จำเป็นต้องตอบอีเมลทันที','วิดีโอระบุว่าข้อความงานผ่าน WeChat ในจีนมาถึงเฉพาะในเวลางานเท่านั้น','วิดีโอระบุว่าโดยทั่วไปหัวหน้าในยุโรปกำหนดให้ตอบทุกข้อความทันทีหลังเลิกงาน','ในสถานการณ์ในจีนที่วิดีโอกล่าวถึง การแจ้งเตือน WeChat อาจเข้ามาเรื่อย ๆ และมักเกี่ยวกับงาน'],
      ['แต่ละทีมอาจมีข้อตกลงเรื่องเวลาติดต่อเรื่องงานต่างกัน บางทีมแยกเวลางานกับเวลาส่วนตัวชัดเจนกว่า','WeChat ทำให้ติดต่อได้รวดเร็วและสะดวกขึ้น แต่ก็อาจทำให้การสื่อสารเรื่องงานขยายไปนอกเวลางาน','บางทีมมองว่าการตอบเร็วแสดงถึงความร่วมมือและความทุ่มเท ขณะที่บางทีมจัดความร่วมมือผ่านเวลางานและช่องทางติดต่อฉุกเฉินที่ตกลงกันไว้','การได้รับข้อความงานผ่าน WeChat หลังเลิกงานพิสูจน์ได้ว่าทุกข้อความเช่นนั้นต้องตอบทันที']
    ],confirm:'ยืนยันคำตอบ',retry:'ลองอีกครั้ง',next:'ข้อถัดไป',required:'โปรดเลือกอย่างน้อยหนึ่งข้อก่อนยืนยัน',correct:'คำตอบของคุณตรงกับเนื้อหาในวิดีโอ',review:'ตรวจสอบหลักฐานในวิดีโอและเปรียบเทียบคำตอบของคุณ',reference:'ตัวเลือกที่วิดีโอสนับสนุน',plausible:'คำอธิบายที่เป็นไปได้',unsupported:'ข้อมูลที่มีอยู่ยังไม่สนับสนุน',feedback:[
      'วิดีโอเปรียบเทียบวิธีขอความช่วยเหลือ ไม่ได้กล่าวว่าหัวหน้าในยุโรปปฏิเสธความช่วยเหลือ หรือพนักงานจีนขอให้สาธิตทุกงาน และไม่อาจใช้ตัดสินความสามารถในการทำงานได้',
      'คำอธิบายสามข้อแรกควรนำมาพิจารณา แต่วิดีโอไม่ได้ยืนยันสาเหตุเหล่านี้ และอาจมีคำอธิบายอื่น การถามน้อยกว่าไม่ได้พิสูจน์ว่ามีความสามารถมากกว่า',
      'ผู้พูดระบุว่าในยุโรปโดยทั่วไปไม่คาดหวังให้ตอบอีเมลทันที ยกเว้นเรื่องเร่งด่วน และในจีนมีการแจ้งเตือน WeChat เรื่องงานบ่อย ไม่ได้กล่าวว่าทุกข้อความต้องตอบทันที',
      'คำอธิบายสามข้อแรกควรนำมาพิจารณา แต่วิดีโอไม่ได้ยืนยันสาเหตุ การได้รับข้อความหลังเลิกงานเพียงอย่างเดียวไม่ได้หมายความว่าต้องตอบทันที'
    ]},
    enFr:{lang:'fr',title:'Différences au travail',video:'Voir la vidéo comparative',scenes:['1 · Demander de l’aide','2 · Messages après le travail'],steps:['① Repérer les différences','② Explorer les raisons possibles'],questions:['Quelles affirmations correspondent aux situations décrites dans la vidéo ? Plusieurs réponses possibles.','Quels facteurs pourraient expliquer cette différence ? Plusieurs réponses possibles.'],options:[
      ['Selon la vidéo, les salariés chinois préfèrent demander à leur supérieur de leur montrer comment réaliser chaque tâche.','Dans les milieux professionnels européens décrits, les salariés qui ne savent pas comment réaliser une tâche peuvent demander une démonstration ou une explication à leur supérieur.','Par comparaison, la vidéo indique que les salariés chinois ont tendance à ne pas demander directement à leur supérieur comment réaliser une tâche.','Dans les milieux professionnels européens décrits, les supérieurs refusent généralement les demandes d’aide pour réaliser une tâche.'],
      ['Certaines équipes considèrent que poser rapidement une question pour éviter une erreur est responsable ; les salariés y demandent donc plus facilement de l’aide à leur supérieur.','Certains salariés peuvent craindre que dire « je ne sais pas faire » nuise à l’image que leur supérieur a de leurs compétences ; ils cherchent alors eux-mêmes ou interrogent des collègues.','Les attentes envers le supérieur peuvent varier : certaines équipes privilégient l’accompagnement et le soutien ; d’autres attendent une première proposition du salarié.','La fréquence des questions suffit à déterminer quels salariés sont les plus compétents.'],
      ['Dans les milieux professionnels européens décrits, les courriels n’appellent généralement pas de réponse immédiate.','La vidéo indique qu’en Chine, les messages professionnels sur WeChat arrivent uniquement pendant les heures de travail.','La vidéo indique que les supérieurs européens exigent généralement une réponse immédiate à tous les messages après le travail.','Dans les situations chinoises décrites, les notifications WeChat peuvent continuer à arriver et concernent souvent le travail.'],
      ['Les équipes peuvent avoir des accords différents sur les moments où rester joignable pour le travail ; certaines séparent plus clairement vie professionnelle et vie privée.','WeChat facilite et accélère les échanges, mais peut aussi prolonger la communication professionnelle après les heures de travail.','Certaines équipes associent une réponse rapide à la coopération et à l’implication ; d’autres organisent la coopération selon des horaires convenus et des modalités de contact en cas d’urgence.','Recevoir un message professionnel sur WeChat après le travail prouve que chacun de ces messages exige une réponse immédiate.']
    ],confirm:'Confirmer les choix',retry:'Réessayer',next:'Question suivante',required:'Sélectionnez au moins une réponse avant de confirmer.',correct:'Vos choix correspondent à la vidéo.',review:'Comparez vos choix aux éléments de la vidéo.',reference:'Réponses étayées par la vidéo',plausible:'Explications possibles',unsupported:'Non étayé par les informations disponibles',feedback:[
      'La vidéo compare des façons de demander de l’aide. Elle n’affirme ni que les supérieurs européens refusent d’aider, ni que les salariés chinois demandent une démonstration pour chaque tâche. Elle ne permet pas de comparer les compétences.',
      'Les trois premières explications méritent discussion, mais la vidéo ne vérifie pas les causes. D’autres explications sont possibles. Poser moins de questions ne prouve pas une compétence supérieure.',
      'La vidéo décrit l’absence d’attente de réponse immédiate aux courriels en Europe, sauf urgence, et des notifications professionnelles fréquentes sur WeChat en Chine. Elle ne dit pas que chaque message exige une réponse immédiate.',
      'Les trois premières explications méritent discussion, mais la vidéo ne vérifie pas les causes. Recevoir un message après le travail ne suffit pas à établir une obligation de réponse immédiate.'
    ]},
    enId:{lang:'id',title:'Perbedaan di tempat kerja',video:'Tonton video perbandingan',scenes:['1 · Meminta bantuan atasan','2 · Pesan setelah jam kerja'],steps:['① Kenali perbedaannya','② Telusuri kemungkinan penyebab'],questions:['Pernyataan mana yang sesuai dengan situasi yang dijelaskan dalam video? Pilih semua yang sesuai.','Faktor apa yang mungkin membantu menjelaskan perbedaan ini? Pilih semua yang sesuai.'],options:[
      ['Menurut video, karyawan Tiongkok lebih suka meminta atasan memperagakan setiap tugas.','Di tempat kerja Eropa yang dijelaskan, karyawan yang belum memahami cara mengerjakan tugas dapat meminta atasan memperagakan atau menjelaskannya.','Sebagai perbandingan, video menyebutkan bahwa karyawan Tiongkok cenderung tidak langsung bertanya kepada atasan tentang cara mengerjakan tugas.','Di tempat kerja Eropa yang dijelaskan, atasan biasanya menolak permintaan bantuan tentang cara mengerjakan tugas.'],
      ['Sebagian tim menganggap segera bertanya untuk menghindari kesalahan sebagai sikap bertanggung jawab, sehingga karyawan lebih nyaman meminta bantuan atasan.','Sebagian karyawan mungkin khawatir bahwa mengatakan “saya belum tahu caranya” akan memengaruhi penilaian atasan atas kemampuan mereka, sehingga mereka mencari sendiri atau bertanya kepada rekan terlebih dahulu.','Harapan terhadap atasan dapat berbeda: sebagian tim menekankan bimbingan dan dukungan, sedangkan tim lain mengharapkan karyawan membawa usulan awal.','Perbedaan frekuensi bertanya saja cukup untuk menentukan karyawan mana yang lebih kompeten.'],
      ['Di tempat kerja Eropa yang dijelaskan, surel umumnya tidak menuntut balasan segera.','Video menyebutkan bahwa pesan kerja melalui WeChat di Tiongkok hanya datang selama jam kerja.','Video menyebutkan bahwa atasan di Eropa umumnya menuntut balasan segera untuk semua pesan setelah jam kerja.','Dalam situasi di Tiongkok yang dijelaskan, notifikasi WeChat dapat terus masuk dan sering berkaitan dengan pekerjaan.'],
      ['Tim dapat memiliki kesepakatan berbeda tentang kapan harus dapat dihubungi untuk urusan kerja; sebagian memisahkan waktu kerja dan waktu pribadi dengan lebih jelas.','WeChat membuat komunikasi lebih cepat dan mudah, tetapi juga dapat memperluas komunikasi kerja hingga di luar jam kerja.','Sebagian tim mengaitkan balasan cepat dengan kerja sama dan komitmen; tim lain mengatur kerja sama melalui jam kerja yang disepakati dan cara menghubungi saat darurat.','Menerima pesan kerja melalui WeChat setelah jam kerja membuktikan bahwa setiap pesan semacam itu harus segera dibalas.']
    ],confirm:'Konfirmasi pilihan',retry:'Coba lagi',next:'Pertanyaan berikutnya',required:'Pilih setidaknya satu opsi sebelum mengonfirmasi.',correct:'Pilihan Anda sesuai dengan video.',review:'Tinjau bukti dalam video dan bandingkan pilihan Anda.',reference:'Opsi yang didukung video',plausible:'Penjelasan yang mungkin',unsupported:'Tidak didukung oleh informasi yang tersedia',feedback:[
      'Video membandingkan cara meminta bantuan. Video tidak menyatakan bahwa atasan di Eropa menolak membantu atau bahwa karyawan Tiongkok meminta peragaan untuk setiap tugas. Video juga tidak membuktikan perbedaan kompetensi.',
      'Tiga penjelasan pertama layak dibahas, tetapi video tidak memverifikasi penyebabnya. Penjelasan lain mungkin ada. Lebih jarang bertanya tidak membuktikan kompetensi yang lebih tinggi.',
      'Pembicara menjelaskan bahwa di Eropa balasan surel segera umumnya tidak diharapkan kecuali mendesak, sementara di Tiongkok notifikasi kerja melalui WeChat sering datang. Ia tidak mengatakan bahwa semua pesan harus segera dibalas.',
      'Tiga penjelasan pertama layak dibahas, tetapi video tidak memverifikasi penyebabnya. Menerima pesan setelah jam kerja saja tidak membuktikan adanya kewajiban membalas segera.'
    ]},
    enLo:{lang:'lo',title:'ຄວາມແຕກຕ່າງໃນບ່ອນເຮັດວຽກ',video:'ເບິ່ງວິດີໂອປຽບທຽບ',scenes:['1 · ການຂໍຄວາມຊ່ວຍເຫຼືອຈາກຫົວໜ້າ','2 · ຂໍ້ຄວາມວຽກຫຼັງເລີກວຽກ'],steps:['① ລະບຸຄວາມແຕກຕ່າງ','② ສຳຫຼວດສາເຫດທີ່ເປັນໄປໄດ້'],questions:['ຂໍ້ຄວາມໃດກົງກັບສະຖານະການທີ່ວິດີໂອອະທິບາຍ? ເລືອກໄດ້ຫຼາຍຂໍ້','ປັດໄຈໃດອາດຊ່ວຍອະທິບາຍຄວາມແຕກຕ່າງນີ້? ເລືອກໄດ້ຫຼາຍຂໍ້'],options:[
      ['ວິດີໂອລະບຸວ່າພະນັກງານຈີນມັກຂໍໃຫ້ຫົວໜ້າສາທິດວຽກທຸກຢ່າງ','ໃນບ່ອນເຮັດວຽກໃນເອີຣົບທີ່ວິດີໂອກ່າວເຖິງ ພະນັກງານທີ່ບໍ່ແນ່ໃຈວ່າຈະເຮັດວຽກແນວໃດ ສາມາດຂໍໃຫ້ຫົວໜ້າສາທິດ ຫຼື ອະທິບາຍໄດ້','ເມື່ອປຽບທຽບກັນ ວິດີໂອລະບຸວ່າພະນັກງານຈີນມັກບໍ່ຖາມຫົວໜ້າໂດຍກົງວ່າຈະເຮັດວຽກແນວໃດ','ໃນບ່ອນເຮັດວຽກໃນເອີຣົບທີ່ກ່າວເຖິງ ຫົວໜ້າມັກປະຕິເສດຄຳຂໍຊ່ວຍເຫຼືອເລື່ອງວິທີເຮັດວຽກ'],
      ['ບາງທີມຖືວ່າການຖາມທັນທີເພື່ອຫຼີກລ່ຽງຄວາມຜິດພາດແມ່ນຄວາມຮັບຜິດຊອບ ພະນັກງານຈຶ່ງສະບາຍໃຈທີ່ຈະຂໍຄວາມຊ່ວຍເຫຼືອຈາກຫົວໜ້າ','ພະນັກງານບາງຄົນອາດຢ້ານວ່າການເວົ້າວ່າ “ຂ້ອຍເຮັດບໍ່ເປັນ” ຈະກະທົບການປະເມີນຄວາມສາມາດຂອງຕົນ ຈຶ່ງຄົ້ນຄວ້າເອງ ຫຼື ຖາມເພື່ອນຮ່ວມງານກ່ອນ','ຄວາມຄາດຫວັງຕໍ່ຫົວໜ້າອາດຕ່າງກັນ: ບາງທີມເນັ້ນການແນະນຳແລະສະໜັບສະໜູນ ບາງທີມຄາດຫວັງໃຫ້ພະນັກງານນຳຂໍ້ສະເໜີເບື້ອງຕົ້ນມາປຶກສາ','ພຽງແຕ່ຄວາມຖີ່ໃນການຖາມຕ່າງກັນ ກໍພຽງພໍທີ່ຈະຕັດສິນວ່າພະນັກງານຝ່າຍໃດມີຄວາມສາມາດຫຼາຍກວ່າ'],
      ['ໃນບ່ອນເຮັດວຽກໃນເອີຣົບທີ່ກ່າວເຖິງ ໂດຍທົ່ວໄປອີເມວບໍ່ຕ້ອງຕອບທັນທີ','ວິດີໂອລະບຸວ່າຂໍ້ຄວາມວຽກຜ່ານ WeChat ໃນຈີນເຂົ້າມາສະເພາະໃນເວລາເຮັດວຽກ','ວິດີໂອລະບຸວ່າໂດຍທົ່ວໄປຫົວໜ້າໃນເອີຣົບຮຽກຮ້ອງໃຫ້ຕອບທຸກຂໍ້ຄວາມທັນທີຫຼັງເລີກວຽກ','ໃນສະຖານະການໃນຈີນທີ່ກ່າວເຖິງ ການແຈ້ງເຕືອນ WeChat ອາດເຂົ້າມາຕໍ່ເນື່ອງ ແລະ ມັກກ່ຽວກັບວຽກ'],
      ['ແຕ່ລະທີມອາດມີຂໍ້ຕົກລົງຕ່າງກັນວ່າຄວນຕິດຕໍ່ເລື່ອງວຽກເມື່ອໃດ; ບາງທີມແຍກເວລາວຽກກັບເວລາສ່ວນຕົວຊັດເຈນກວ່າ','WeChat ເຮັດໃຫ້ຕິດຕໍ່ໄດ້ໄວແລະສະດວກຂຶ້ນ ແຕ່ກໍອາດເຮັດໃຫ້ການສື່ສານເລື່ອງວຽກຍາວໄປຫາຫຼັງເລີກວຽກ','ບາງທີມມອງວ່າການຕອບໄວສະແດງເຖິງການຮ່ວມມືແລະຄວາມທຸ່ມເທ; ບາງທີມຈັດການຮ່ວມມືຕາມເວລາວຽກ ແລະ ວິທີຕິດຕໍ່ສຸກເສີນທີ່ຕົກລົງກັນ','ການໄດ້ຮັບຂໍ້ຄວາມວຽກຜ່ານ WeChat ຫຼັງເລີກວຽກພິສູດວ່າທຸກຂໍ້ຄວາມແບບນີ້ຕ້ອງຕອບທັນທີ']
    ],confirm:'ຢືນຢັນຄຳຕອບ',retry:'ລອງອີກຄັ້ງ',next:'ຄຳຖາມຕໍ່ໄປ',required:'ກະລຸນາເລືອກຢ່າງໜ້ອຍໜຶ່ງຂໍ້ກ່ອນຢືນຢັນ',correct:'ຄຳຕອບຂອງທ່ານກົງກັບວິດີໂອ',review:'ທົບທວນຫຼັກຖານໃນວິດີໂອ ແລະ ປຽບທຽບຄຳຕອບຂອງທ່ານ',reference:'ຕົວເລືອກທີ່ວິດີໂອສະໜັບສະໜູນ',plausible:'ຄຳອະທິບາຍທີ່ເປັນໄປໄດ້',unsupported:'ຂໍ້ມູນທີ່ມີຍັງບໍ່ສະໜັບສະໜູນ',feedback:[
      'ວິດີໂອປຽບທຽບວິທີຂໍຄວາມຊ່ວຍເຫຼືອ ບໍ່ໄດ້ບອກວ່າຫົວໜ້າໃນເອີຣົບປະຕິເສດການຊ່ວຍ ຫຼື ພະນັກງານຈີນຂໍໃຫ້ສາທິດທຸກວຽກ ແລະ ບໍ່ສາມາດໃຊ້ຕັດສິນຄວາມສາມາດໄດ້',
      'ສາມຄຳອະທິບາຍທຳອິດຄວນນຳມາປຶກສາ ແຕ່ວິດີໂອບໍ່ໄດ້ຢືນຢັນສາເຫດ ແລະ ອາດມີຄຳອະທິບາຍອື່ນ ການຖາມໜ້ອຍກວ່າບໍ່ໄດ້ພິສູດວ່າເກັ່ງກວ່າ',
      'ຜູ້ເວົ້າອະທິບາຍວ່າໃນເອີຣົບໂດຍທົ່ວໄປບໍ່ຄາດຫວັງໃຫ້ຕອບອີເມວທັນທີ ຍົກເວັ້ນເລື່ອງດ່ວນ ແລະ ໃນຈີນມີການແຈ້ງເຕືອນວຽກຜ່ານ WeChat ເລື້ອຍໆ ບໍ່ໄດ້ບອກວ່າທຸກຂໍ້ຄວາມຕ້ອງຕອບທັນທີ',
      'ສາມຄຳອະທິບາຍທຳອິດຄວນນຳມາປຶກສາ ແຕ່ວິດີໂອບໍ່ໄດ້ຢືນຢັນສາເຫດ ພຽງແຕ່ໄດ້ຮັບຂໍ້ຄວາມຫຼັງເລີກວຽກບໍ່ໄດ້ໝາຍຄວາມວ່າຕ້ອງຕອບທັນທີ'
    ]},
    enUr:{lang:'ur',title:'کام کی جگہ پر فرق',video:'تقابلی ویڈیو دیکھیں',scenes:['1 · افسر سے مدد مانگنا','2 · کام کے اوقات کے بعد پیغامات'],steps:['① فرق پہچانیں','② ممکنہ وجوہ پر غور کریں'],questions:['کون سے بیانات ویڈیو میں بیان کردہ حالات سے مطابقت رکھتے ہیں؟ تمام موزوں اختیارات منتخب کریں۔','کون سے عوامل اس فرق کو سمجھنے میں مدد دے سکتے ہیں؟ تمام موزوں اختیارات منتخب کریں۔'],options:[
      ['ویڈیو کے مطابق چینی ملازمین ہر کام کا طریقہ اپنے افسر سے عملی طور پر دکھوانا پسند کرتے ہیں۔','ویڈیو میں بیان کردہ یورپی دفاتر میں، اگر ملازم کو کام کرنے کا طریقہ معلوم نہ ہو تو وہ افسر سے عملی مظاہرہ یا وضاحت مانگ سکتا ہے۔','اس کے مقابلے میں، ویڈیو کے مطابق چینی ملازمین عموماً اپنے افسر سے براہِ راست یہ نہیں پوچھتے کہ کوئی کام کیسے کیا جائے۔','ویڈیو میں بیان کردہ یورپی دفاتر میں افسر عموماً کام کے طریقے سے متعلق مدد کی درخواست مسترد کر دیتے ہیں۔'],
      ['بعض ٹیمیں غلطی سے بچنے کے لیے بروقت سوال کرنے کو ذمہ داری سمجھتی ہیں، اس لیے ملازمین افسر سے مدد مانگنے میں کم جھجکتے ہیں۔','بعض ملازمین کو خدشہ ہو سکتا ہے کہ “مجھے طریقہ معلوم نہیں” کہنے سے افسر ان کی قابلیت کو کم سمجھے گا، اس لیے وہ پہلے خود تلاش کرتے یا ساتھیوں سے پوچھتے ہیں۔','افسر سے توقعات مختلف ہو سکتی ہیں: بعض ٹیمیں رہنمائی اور تعاون پر زور دیتی ہیں، جبکہ دوسری ٹیمیں ملازم سے ابتدائی تجویز لانے کی توقع رکھتی ہیں۔','صرف سوال پوچھنے کی تعداد میں فرق سے طے کیا جا سکتا ہے کہ کون سے ملازمین زیادہ قابل ہیں۔'],
      ['ویڈیو میں بیان کردہ یورپی دفاتر میں عموماً ای میل کا فوری جواب درکار نہیں ہوتا۔','ویڈیو کے مطابق چین میں کام سے متعلق WeChat پیغامات صرف کام کے اوقات میں آتے ہیں۔','ویڈیو کے مطابق یورپی افسر عموماً کام کے بعد تمام پیغامات کا فوری جواب مانگتے ہیں۔','ویڈیو میں بیان کردہ چینی حالات میں WeChat اطلاعات مسلسل آ سکتی ہیں اور اکثر کام سے متعلق ہوتی ہیں۔'],
      ['ٹیموں میں کام کے لیے رابطے میں رہنے کے اوقات پر مختلف اتفاق ہو سکتا ہے؛ بعض ٹیمیں کام اور ذاتی وقت کی حد زیادہ واضح رکھتی ہیں۔','WeChat رابطے کو تیز اور آسان بناتا ہے، لیکن اس سے کام کی گفتگو دفتری اوقات کے بعد بھی جاری رہ سکتی ہے۔','بعض ٹیمیں فوری جواب کو تعاون اور وابستگی سمجھتی ہیں؛ دوسری ٹیمیں طے شدہ اوقات اور ہنگامی رابطے کے طریقوں کے ذریعے تعاون منظم کرتی ہیں۔','کام کے بعد WeChat پر کام سے متعلق پیغام ملنا ثابت کرتا ہے کہ ایسے ہر پیغام کا فوری جواب دینا ضروری ہے۔']
    ],confirm:'انتخاب کی تصدیق کریں',retry:'دوبارہ کوشش کریں',next:'اگلا سوال',required:'تصدیق کرنے سے پہلے کم از کم ایک اختیار منتخب کریں۔',correct:'آپ کا انتخاب ویڈیو سے مطابقت رکھتا ہے۔',review:'ویڈیو کے شواہد دیکھیں اور اپنے انتخاب کا موازنہ کریں۔',reference:'ویڈیو سے تائید شدہ اختیارات',plausible:'ممکنہ وضاحتیں',unsupported:'دستیاب معلومات سے تائید نہیں ہوتی',feedback:[
      'ویڈیو مدد مانگنے کے طریقوں کا فرق دکھاتی ہے۔ یہ نہیں کہتی کہ یورپی افسر مدد سے انکار کرتے ہیں یا چینی ملازمین ہر کام کا عملی مظاہرہ مانگتے ہیں۔ اس سے قابلیت کا فرق ثابت نہیں ہوتا۔',
      'پہلی تین وضاحتیں قابلِ غور ہیں، لیکن ویڈیو ان وجوہ کی تصدیق نہیں کرتی۔ دیگر وضاحتیں بھی ممکن ہیں۔ کم سوال پوچھنا زیادہ قابلیت کا ثبوت نہیں ہے۔',
      'ویڈیو کے مطابق یورپ میں ہنگامی صورت کے سوا عموماً ای میل کا فوری جواب متوقع نہیں، جبکہ چین میں WeChat پر کام سے متعلق اطلاعات اکثر آتی ہیں۔ یہ نہیں کہا گیا کہ ہر پیغام کا فوری جواب ضروری ہے۔',
      'پہلی تین وضاحتیں قابلِ غور ہیں، لیکن ویڈیو وجوہ کی تصدیق نہیں کرتی۔ صرف کام کے بعد پیغام ملنے سے فوری جواب دینے کی ذمہ داری ثابت نہیں ہوتی۔'
    ]}
  };
  const keys=['enZh','enTh','enFr','enId','enLo','enUr'];
  let language=keys.includes(document.documentElement.dataset.courseLanguage)?document.documentElement.dataset.courseLanguage:'enZh';
  let question=0;
  const answers=[[1,2],[0,1,2],[0,3],[0,1,2]];
  const state=en.options.map(()=>({selected:new Set(),submitted:false,warning:false,order:[0,1,2,3]}));
  for(const s of state)for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s.order[i],s.order[j]]=[s.order[j],s.order[i]];}
  const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function pair(english,local){const p=packs[language];const box=node('span','wp-pair');const a=node('span','wp-en',english),b=node('span','wp-local',local);a.lang='en';a.dir='ltr';b.lang=p.lang;b.dir=language==='enUr'?'rtl':'ltr';box.append(a,b);return box;}
  function button(english,local,action,cls=''){const b=node('button','wp-button '+cls);b.type='button';b.append(pair(english,local));b.addEventListener('click',action);return b;}
  function go(q){question=q;render();}
  function render(){
    const p=packs[language],s=state[question],step=question%2,scene=Math.floor(question/2);if(video&&root.contains(video))root.before(video);root.replaceChildren();root.dataset.language=language;root.dataset.question=String(question);
    const head=node('header','wp-header');const title=node('h2','wp-title');title.append(pair(en.title,p.title));
    // Reuse the original button, whose existing listener opens the original video modal.
    head.append(title);if(video){video.replaceChildren(pair(en.video,p.video));head.append(video);}root.append(head);
    const nav=node('nav','wp-scenes');nav.setAttribute('aria-label','Scenario');
    en.scenes.forEach((t,i)=>{const b=button(t,p.scenes[i],()=>go(i*2),'wp-scenario');b.dataset.scene=i;b.setAttribute('aria-pressed',String(scene===i));nav.append(b);});root.append(nav);
    const steps=node('nav','wp-steps');steps.setAttribute('aria-label','Question step');en.steps.forEach((t,i)=>{const b=button(t,p.steps[i],()=>go(scene*2+i));b.dataset.step=i;b.setAttribute('aria-pressed',String(step===i));steps.append(b);});root.append(steps);
    const card=node('section','wp-card');card.setAttribute('aria-labelledby','wp-question');
    const prompt=node('h3','wp-question');prompt.id='wp-question';prompt.append(pair(en.questions[step],p.questions[step]));card.append(prompt);
    const options=node('div','wp-options');
    s.order.forEach((id,position)=>{const label=node('label','wp-option');const input=node('input');input.type='checkbox';input.value=String(id);input.checked=s.selected.has(id);input.disabled=s.submitted;input.id=`wp-${question}-${id}`;
      input.addEventListener('change',()=>{input.checked?s.selected.add(id):s.selected.delete(id);s.warning=false;const w=card.querySelector('.wp-warning');if(w)w.remove();});
      const letter=node('b','wp-letter',String.fromCharCode(65+position));letter.dir='ltr';label.append(input,letter,pair(en.options[question][id],p.options[question][id]));
      if(s.submitted){const supported=answers[question].includes(id);label.classList.add(supported?'wp-supported':'wp-unsupported');const badge=node('span','wp-badge');badge.append(pair(supported?(step?en.plausible:en.reference):en.unsupported,supported?(step?p.plausible:p.reference):p.unsupported));label.append(badge);}
      options.append(label);
    });card.append(options);
    const actions=node('div','wp-actions');
    if(!s.submitted)actions.append(button(en.confirm,p.confirm,()=>{if(!s.selected.size){s.warning=true;render();return;}s.submitted=true;s.warning=false;render();},'wp-primary'));
    else {actions.append(button(en.retry,p.retry,()=>{s.submitted=false;s.selected.clear();render();}));if(question<3)actions.append(button(en.next,p.next,()=>go(question+1),'wp-primary'));}
    card.append(actions);
    if(s.warning){const w=node('div','wp-warning');w.setAttribute('role','alert');w.append(pair(en.required,p.required));card.append(w);}
    if(s.submitted){const feedback=node('div','wp-feedback');feedback.setAttribute('role','status');if(!step){const ok=s.selected.size===answers[question].length&&answers[question].every(id=>s.selected.has(id));feedback.append(pair(ok?en.correct:en.review,ok?p.correct:p.review));}feedback.append(pair(en.feedback[question],p.feedback[question]));card.append(feedback);}
    root.append(card);
  }
  // Keep the original button outside the replaced subtree while rendering.
  const video=document.getElementById('openWorkVideo');
  if(video)root.before(video);
  window.addEventListener('ccm-language-change',e=>{if(keys.includes(e.detail?.language)){language=e.detail.language;render();}});
  render();
})();
