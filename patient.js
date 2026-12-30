const groups=['All','Injuries','Scans & tests','Bones & joints','Appointments']
const answers=[
[1,'I just fell. Should I see a doctor immediately?','Get urgent assessment if you have worsening pain, significant swelling or trouble using the injured limb. If you suspect a fracture, seek care now.'],
[1,'I had a bike accident. Can I come directly to the clinic?','After a serious crash or suspected head, neck or back injury, call 108. For a minor injury, call the clinic first to check whether a clinician can see you.'],
[1,'I can’t walk after a fall. What should I do?','Keep weight off the injured leg and get emergency assessment now. Call 108 if you cannot move safely. Avoid trying to walk to test the injury.'],
[1,'How can I tell a fracture from a sprain?','Both can cause pain, bruising and swelling. Being able to move the joint does not rule out a fracture. An examination and sometimes an X-ray are needed.'],
[1,'My ankle is swollen. Do I need an X-ray?','A clinician checks where it hurts and whether you can bear weight. Seek urgent assessment for severe pain, increasing swelling or difficulty walking.'],
[1,'Can I wait until tomorrow if I suspect a fracture?','Seek assessment as soon as possible today. Keep the area supported and still. Do not try to straighten it or wait for an online reply.'],
[1,'My elderly parent slipped in the bathroom. Where should I take them?','Severe hip pain or inability to stand after a fall may indicate a broken hip. Call 108 and keep them comfortable without trying to lift them. A suspected hip fracture needs hospital care.'],
[1,'Should I use ice or heat after an injury?','For a minor sprain, use a cold pack wrapped in cloth for up to 20 minutes every 2–3 hours for the first two days. Avoid heat during this time and never apply ice directly to skin.'],
[2,'Can I have an X-ray and consultation on the same day?','Call ahead to check both the doctor’s schedule and X-ray availability. Ask when the report will be ready and whether the doctor can review it that day.'],
[2,'Do I need a doctor’s prescription for an X-ray?','Bring any existing referral. If you don’t have one, contact the clinic about its requirements. A clinician can assess whether imaging is needed and which views to request.'],
[2,'Do I need to fast before diagnostic tests?','Preparation depends on the test. Fast only if your care team instructs you to. Ask how long to fast, what you may drink and how to handle your medicines.'],
[3,'Does every fracture require surgery?','No. Some fractures heal with a cast or splint. The location, alignment and stability of the break help determine whether surgery is needed.'],
[3,'Is a clicking sound in my knee normal?','Painless clicking is common. Seek urgent assessment if the knee locks, gives way, clicks painfully or becomes very swollen.'],
[3,'Why does my neck hurt after using my laptop?','Looking down at a low screen for long periods can strain your neck. Try raising the screen, using a separate keyboard and changing position regularly. Seek advice if pain persists.'],
[3,'Why does my back hurt after sitting for a long time?','Staying in one position can contribute to stiffness. Try a supportive chair, keep your feet supported and take regular movement breaks. Get persistent or worsening pain assessed.'],
[4,'Is health insurance accepted?','Check with the clinic and your insurer before visiting. Ask about outpatient consultations, scans, cashless eligibility and documents for reimbursement.'],
[4,'How early should I arrive?','For a first visit, allow extra time for registration and bring previous reports and prescriptions. Ask the clinic for a check-in time when confirming your visit.'],
[4,'Can I visit without an appointment?','Call before travelling to check walk-in availability. If you need urgent help, seek immediate care instead of waiting for an appointment.']]
const el=id=>document.getElementById(id)
let category=0
groups.forEach((g,i)=>{let b=document.createElement('button');b.className='chip';b.textContent=g;b.onclick=()=>{category=i;filterFAQ()};el('filters').append(b)})
answers.forEach(([i,q,a])=>{let item=document.createElement('details');item.className='faq';item.innerHTML='<summary>'+q+'</summary><p>'+a+'</p>';el('questions').append(item)})
function filterFAQ(){
let norm=t=>t.toLowerCase().replace(/[^a-z0-9]/g,'')
let count=0
Array.from(el('filters').children).forEach((b,i)=>{b.classList.toggle('active',i===category);b.setAttribute('aria-pressed',i===category)})
Array.from(el('questions').children).forEach((d,i)=>{d.hidden=!!(category&&category!==answers[i][0])||!norm(d.textContent).includes(norm(el('search').value));if(!d.hidden)count++})
el('empty').hidden=!!count}
el('search').oninput=filterFAQ;filterFAQ()
const clock=()=>new Date(Date.now()+19800000)
const iso=d=>d.toISOString().slice(0,10)
function limits(){let now=clock();date.min=iso(now);date.max=iso(new Date(+now+13*86400000))}
function slots(){
limits();let now=clock(),list=el('time'),previous=list.value
list.replaceChildren(new Option('Choose a time',''))
if(!date.value||!date.validity.valid)return
const fmt=m=>((Math.floor(m/60)%12)||12)+':'+(m%60?'30':'00')+(m>=720?' pm':' am')
for(let start of (new Date(date.value).getUTCDay()?[480,1080]:[1080])){
for(let m=start;m<start+240;m+=30){
let label=fmt(m)+' – '+fmt(m+30),o=new Option(label,label)
o.disabled=date.value===iso(now)&&m<=now.getUTCHours()*60+now.getUTCMinutes()
list.add(o);if(previous===label&&!o.disabled)list.value=previous}}
if(!Array.from(list.options).some(o=>o.value&&!o.disabled))list.options[0].text='Choose a later date'}
date.onchange=()=>{el('time').value='';slots()}
form.onsubmit=e=>{e.preventDefault();slots();if(!form.reportValidity())return
let day=new Date(date.value).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium'})
let when=day+' · '+el('time').value+' IST'
review.value=compose(when)
form.style.display='none';confirmation.hidden=false;clearConsent();dlg.scrollTop=0;review.focus()}
function compose(when){
const val=id=>el(id).value.trim()
return ['Hello Orthofix Speciality Clinic, I would like to request an appointment.',
'Patient: '+val('patient'),'Mobile: '+val('mobile'),val('age')&&'Age: '+val('age'),
service.value&&'Speciality or area: '+service.value,val('problem')&&'Problem: '+val('problem'),
'Preferred visit: '+when,'Please confirm availability. Thank you.'].filter(Boolean).join('\n')}
const review=el('summary'),agree=el('agree'),draft=el('draft')
function clearConsent(){agree.checked=false;draft.disabled=true}
review.oninput=clearConsent
agree.onchange=()=>draft.disabled=!agree.checked||!review.value.trim()
function editDetails(){confirmation.hidden=true;form.style.display='grid';clearConsent();slots();dlg.scrollTop=0}
el('reset').onclick=editDetails
draft.onclick=()=>{
if(!agree.checked||!review.value.trim())return
slots()
if(!el('time').value||!date.validity.valid){editDetails();form.reportValidity();return}
window.open('https://wa.me/917010764592?text='+encodeURIComponent(review.value.trim()),'_blank','noopener,noreferrer')}
dlg.addEventListener('close',()=>{form.reset();review.value='';clearConsent()})
