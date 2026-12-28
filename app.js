const $ = (id) => document.getElementById(id);
let bookingType = "single";
let demoOtp = "";
let verified = false;
let photoData = "";

function show(section) {
  ["welcome","booking","ticket"].forEach(id => $(id).classList.toggle("hidden", id !== section));
  window.scrollTo({top:0,behavior:"smooth"});
}
$("startBooking").onclick = () => show("booking");
$("skipIntro").onclick = () => show("booking");
document.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => {
  bookingType = btn.dataset.type;
  $("formArea").classList.remove("hidden");
  $("membersArea").classList.toggle("hidden", bookingType !== "group");
  $("formTitle").textContent = bookingType === "group" ? "ग्रुप के मुख्य यात्री की जानकारी" : "यात्री की जानकारी";
  $("bookingTag").textContent = bookingType === "group" ? "Group Booking" : "Single Booking";
  renderMembers();
  $("formArea").scrollIntoView({behavior:"smooth",block:"start"});
}));

$("memberCount").addEventListener("input", renderMembers);
function renderMembers(){
  if(bookingType !== "group") return;
  let count = Math.max(1, Math.min(19, Number($("memberCount").value)||1));
  $("memberCount").value = count;
  $("memberFields").innerHTML = "";
  for(let i=0;i<count;i++){
    const div=document.createElement("div");
    div.className="member-card";
    div.innerHTML=`<h3>सदस्य ${i+1}</h3>
      <div class="field"><label>सदस्य का नाम *</label><input class="member-name" required maxlength="70" placeholder="पूरा नाम"></div>
      <div class="field"><label>उम्र (वैकल्पिक)</label><input class="member-age" type="number" min="1" max="110" placeholder="उम्र"></div>
      <div class="field"><label>फोटो (वैकल्पिक)</label><input class="member-photo" type="file" accept="image/*"></div>`;
    $("memberFields").appendChild(div);
  }
}
$("sendOtp").onclick = () => {
  const mobile=$("mobile").value.trim();
  if(!/^[6-9]\d{9}$/.test(mobile)){alert("कृपया सही 10 अंकों का भारतीय मोबाइल नंबर डालें।");return;}
  demoOtp=String(Math.floor(100000+Math.random()*900000));
  verified=false;
  $("otpField").classList.remove("hidden");
  $("otpStatus").textContent="टेस्ट OTP: "+demoOtp+" (केवल डेमो के लिए)";
};
$("verifyOtp").onclick = () => {
  if($("otp").value.trim()===demoOtp && demoOtp){verified=true;$("otpStatus").textContent="मोबाइल नंबर डेमो में verify हो गया ✓";$("otpStatus").style.color="green";}
  else {verified=false;$("otpStatus").textContent="OTP गलत है। दोबारा जाँचें।";$("otpStatus").style.color="crimson";}
};
function readFile(file){
  return new Promise((resolve,reject)=>{
    if(!file){resolve("");return;}
    const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);
  });
}
function makeId(){return "SHYAM27-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();}
function addQr(container, value){
  new QRCode(container,{text:value,width:128,height:128,colorDark:"#24150f",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
}
$("registrationForm").addEventListener("submit", async (e)=>{
  e.preventDefault();
  if(!verified){alert("पहले मोबाइल OTP verify करें। डेमो OTP स्क्रीन पर दिखेगा।");return;}
  const leaderPhotoFile=$("leaderPhoto").files[0];
  if(!leaderPhotoFile){alert("मुख्य यात्री की फोटो चुनें।");return;}
  const members=[];
  if(bookingType==="group"){
    const cards=[...document.querySelectorAll(".member-card")];
    for(let i=0;i<cards.length;i++){
      const name=cards[i].querySelector(".member-name").value.trim();
      if(!name){alert(`सदस्य ${i+1} का नाम भरें।`);return;}
      members.push({name,age:cards[i].querySelector(".member-age").value,photo:await readFile(cards[i].querySelector(".member-photo").files[0])});
    }
  }
  const people=[{name:$("leaderName").value.trim(),photo:await readFile(leaderPhotoFile),isLeader:true},...members];
  const groupId=makeId();
  const booking={id:groupId,type:bookingType,mobile:$("mobile").value.trim(),address:$("address").value.trim(),people,createdAt:new Date().toISOString()};
  try{
    const old=JSON.parse(localStorage.getItem("shyamYatraBookings")||"[]");
    old.push(booking);localStorage.setItem("shyamYatraBookings",JSON.stringify(old));
  }catch(err){alert("फोटो/डेटा बहुत बड़ा है। छोटी फोटो चुनकर दोबारा कोशिश करें।");return;}
  renderTickets(booking);
  show("ticket");
});
function renderTickets(booking){
  const list=$("ticketList");list.innerHTML="";
  booking.people.forEach((person,index)=>{
    const personId=booking.id+"-P"+(index+1);
    const card=document.createElement("article");card.className="ticket-person";
    const photo=person.photo?`<img class="ticket-photo" src="${person.photo}" alt="यात्री फोटो">`:"";
    card.innerHTML=`${photo}<h3>${escapeHtml(person.name)}</h3><div class="ticket-meta">यात्री ID: ${personId} • ${index===0?"मुख्य यात्री":"ग्रुप सदस्य"} • ग्रुप ID: ${booking.id}</div>
      <div class="qr-pair"><div class="qr-card"><b>QR 1 — जाते समय</b><small>बस में पहली बार बैठते समय स्कैन</small><div class="qr" id="qr-out-${index}"></div></div>
      <div class="qr-card"><b>QR 2 — दर्शन के बाद</b><small>वापसी में बस में बैठते समय स्कैन</small><div class="qr" id="qr-back-${index}"></div></div></div>`;
    list.appendChild(card);
    addQr(card.querySelector(`#qr-out-${index}`),JSON.stringify({trip:"SHYAM-2027",groupId:booking.id,personId,stage:"OUTBOUND_BOARDING"}));
    addQr(card.querySelector(`#qr-back-${index}`),JSON.stringify({trip:"SHYAM-2027",groupId:booking.id,personId,stage:"RETURN_BOARDING"}));
  });
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("printTicket").onclick=()=>window.print();
$("newBooking").onclick=()=>{
  $("registrationForm").reset();$("otpField").classList.add("hidden");$("formArea").classList.add("hidden");$("ticketList").innerHTML="";verified=false;demoOtp="";photoData="";show("booking");
};
