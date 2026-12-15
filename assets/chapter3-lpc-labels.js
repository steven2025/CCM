/* LPC 16-item order and polarity: https://files.eric.ed.gov/fulltext/ED123453.pdf (Appendix I).
   Labels only: no changes to item IDs, selected ratings, score values or interpretation thresholds. */
(() => {
  const rows=[...document.querySelectorAll('#lpcQuestions .lpc-row')];if(!rows.length)return;
  const picker=document.getElementById('chapter3Language');
  // English, Chinese, Thai, French, Indonesian, Lao, Urdu; left/right descriptors alternate.
  const terms=[
    ['Pleasant','令人愉快','น่าคบหา','Agréable','Menyenangkan','ໜ້າຄົບຫາ','خوشگوار'],
    ['Unpleasant','令人不快','ไม่น่าคบหา','Désagréable','Tidak menyenangkan','ບໍ່ໜ້າຄົບຫາ','ناخوشگوار'],
    ['Friendly','友善','เป็นมิตร','Amical','Ramah','ເປັນມິດ','دوستانہ'],
    ['Unfriendly','不友善','ไม่เป็นมิตร','Inamical','Tidak ramah','ບໍ່ເປັນມິດ','غیر دوستانہ'],
    ['Rejecting','排斥','ไม่ยอมรับผู้อื่น','Rejetant autrui','Menolak orang lain','ບໍ່ຍອມຮັບຜູ້ອື່ນ','دوسروں کو رد کرنے والا'],
    ['Accepting','接纳','ยอมรับผู้อื่น','Acceptant autrui','Menerima orang lain','ຍອມຮັບຜູ້ອື່ນ','دوسروں کو قبول کرنے والا'],
    ['Helpful','有帮助','ให้ความช่วยเหลือ','Serviable','Suka membantu','ຊ່ວຍເຫຼືອ','مددگار'],
    ['Frustrating','令人受挫','ทำให้รู้สึกคับข้องใจ','Frustrant','Membuat frustrasi','ເຮັດໃຫ້ຮູ້ສຶກທໍ້ແທ້','مایوسی پیدا کرنے والا'],
    ['Unenthusiastic','缺乏热情','ขาดความกระตือรือร้น','Peu enthousiaste','Tidak antusias','ຂາດຄວາມກະຕືລືລົ້ນ','جوش و خروش سے عاری'],
    ['Enthusiastic','热情积极','กระตือรือร้น','Enthousiaste','Antusias','ກະຕືລືລົ້ນ','پُرجوش'],
    ['Tense','紧张','ตึงเครียด','Tendu','Tegang','ຕຶງຄຽດ','تناؤ کا شکار'],
    ['Relaxed','放松','ผ่อนคลาย','Détendu','Rileks','ຜ່ອນຄາຍ','پُرسکون'],
    ['Distant','疏远','ห่างเหิน','Distant','Berjarak','ຫ່າງເຫີນ','دوری رکھنے والا'],
    ['Close','亲近','ใกล้ชิด','Proche','Dekat','ໃກ້ຊິດ','قربت رکھنے والا'],
    ['Cold','冷漠','เย็นชา','Froid','Dingin','ເຢັນຊາ','سردمہر'],
    ['Warm','热情亲切','อบอุ่น','Chaleureux','Hangat','ອົບອຸ່ນ','گرمجوش'],
    ['Cooperative','合作','ให้ความร่วมมือ','Coopératif','Kooperatif','ໃຫ້ຄວາມຮ່ວມມື','تعاون کرنے والا'],
    ['Uncooperative','不合作','ไม่ให้ความร่วมมือ','Peu coopératif','Tidak kooperatif','ບໍ່ໃຫ້ຄວາມຮ່ວມມື','تعاون نہ کرنے والا'],
    ['Supportive','支持','ให้การสนับสนุน','Soutenant','Mendukung','ສະໜັບສະໜູນ','حمایت کرنے والا'],
    ['Hostile','敌对','เป็นปฏิปักษ์','Hostile','Bermusuhan','ເປັນປໍລະປັກ','مخاصمانہ'],
    ['Boring','乏味','น่าเบื่อ','Ennuyeux','Membosankan','ໜ້າເບື່ອ','اُکتا دینے والا'],
    ['Interesting','有趣','น่าสนใจ','Intéressant','Menarik','ໜ້າສົນໃຈ','دلچسپ'],
    ['Quarrelsome','爱争吵','ชอบทะเลาะ','Querelleur','Suka bertengkar','ມັກຜິດຖຽງ','جھگڑالو'],
    ['Harmonious','和睦','เข้ากับผู้อื่นได้อย่างกลมเกลียว','Harmonieux','Rukun','ເຂົ້າກັບຜູ້ອື່ນໄດ້ດີ','میل جول سے رہنے والا'],
    ['Self-assured','自信','มั่นใจในตนเอง','Sûr de soi','Percaya diri','ໝັ້ນໃຈໃນຕົນເອງ','پُراعتماد'],
    ['Hesitant','犹豫','ลังเล','Hésitant','Ragu-ragu','ລັງເລ','ہچکچانے والا'],
    ['Efficient','高效','มีประสิทธิภาพ','Efficace','Efisien','ມີປະສິດທິພາບ','مؤثر طریقے سے کام کرنے والا'],
    ['Inefficient','低效','ไม่มีประสิทธิภาพ','Inefficace','Tidak efisien','ຂາດປະສິດທິພາບ','غیر مؤثر طریقے سے کام کرنے والا'],
    ['Gloomy','郁郁寡欢','หม่นหมอง','Morose','Murung','ໝົ່ນໝອງ','افسردہ'],
    ['Cheerful','开朗','ร่าเริง','Jovial','Ceria','ຮ່າເລີງ','خوش مزاج'],
    ['Open','坦诚','เปิดเผย','Ouvert','Terbuka','ເປີດເຜີຍ','کھلے دل سے بات کرنے والا'],
    ['Guarded','戒备','ระมัดระวังไม่เปิดเผยตน','Sur la réserve','Menjaga diri','ລະມັດລະວັງ ບໍ່ເປີດເຜີຍຕົນ','محتاط اور کم گو']
  ];
  const columns={'zh-CN':1,th:2,fr:3,id:4,lo:5,ur:6};
  const bands=[
    ['≥64','Relationship-oriented','人际关系型（关系导向）','มุ่งความสัมพันธ์','Orientation relationnelle','Berorientasi hubungan','ເນັ້ນຄວາມສຳພັນ','تعلقات پر مبنی رجحان'],
    ['≤58','Task-oriented','任务导向型','มุ่งงาน','Orientation vers la tâche','Berorientasi tugas','ເນັ້ນໜ້າວຽກ','کام پر مبنی رجحان'],
    ['59–63','Intermediate','中间型','แบบกึ่งกลาง','Intermédiaire','Menengah','ແບບກາງ','درمیانی رجحان']
  ];
  function renderResult(){
    const result=document.getElementById('lpcResult');if(!result)return;
    result.setAttribute('data-bilingual-skip','');result.replaceChildren();
    const scoreText=document.getElementById('lpcScore')?.textContent.trim(),score=Number(scoreText);
    const selected=scoreText&&scoreText!=='--'&&Number.isFinite(score)?[score>=64?0:score<=58?1:2]:[0,1,2];
    const lang=picker?.value||'zh-CN',column=columns[lang]||1;
    for(const index of selected){const band=bands[index],box=document.createElement('div');box.className='lpc-result-band';
      const en=document.createElement('span');en.lang='en';en.dir='ltr';en.textContent=band[0]+': '+band[1];
      const local=document.createElement('span');local.lang=lang;local.dir=lang==='ur'?'rtl':'ltr';local.textContent=band[0]+': '+band[column+1];
      box.append(en,local);result.append(box);
    }
  }
  function update(){
    const lang=picker?.value||'zh-CN',column=columns[lang]||1;
    for(const row of rows){const index=(Number(row.dataset.num)-1)*2;
      for(const [offset,side] of [[0,'left'],[1,'right']]){
        const host=row.querySelector(`[data-lpc-side="${side}"]`),term=terms[index+offset];host.replaceChildren();
        const en=document.createElement('span');en.className='lpc-term-en';en.lang='en';en.dir='ltr';en.textContent=term[0];
        const slash=document.createElement('span');slash.className='lpc-term-divider';slash.setAttribute('aria-hidden','true');slash.textContent='/';
        const local=document.createElement('span');local.className='lpc-term-local';local.lang=lang;local.dir=lang==='ur'?'rtl':'ltr';local.textContent=term[column];
        host.append(en,slash,local);
      }
    }
    renderResult();
  }
  document.getElementById('lpcSubmit')?.addEventListener('click',renderResult);
  picker?.addEventListener('change',update);update();
})();
