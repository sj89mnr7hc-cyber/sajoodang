/* 사주당 연인·부부 전용 심층 리포트 모듈 */
var SX_EL_STYLE={
  0:"새로움을 원하는 타입입니다. 같은 방식이 반복되면 흥이 식고, 자리를 바꾸거나 새로운 걸 시도할 때 확 살아납니다.",
  1:"불이 붙으면 멈추지 못하는 타입입니다. 표현이 크고 즉흥적이며, 상대가 따라오지 못하면 서운함이 얼굴에 그대로 나옵니다.",
  2:"몸으로 편안함을 확인하는 타입입니다. 화려한 무드보다 익숙한 손길과 반복되는 루틴에서 안정을 느낍니다. 대신 변화를 시도하는 데 느립니다.",
  3:"깔끔하게 정돈된 것을 먼저 봅니다. 씻고, 정리되고, 냄새·조명·온도가 맞아야 마음이 열립니다. 손길은 정교한데 그 기준을 말하지 않아 상대가 헤맵니다.",
  4:"마음이 먼저 젖어야 몸이 따라오는 타입입니다. 말 한마디, 눈빛, 그날의 공기에 민감하고, 서운하면 소리 없이 닫힙니다."
};
var SX_LEAD={
  비겁:"말보다 몸이 먼저 움직입니다. 스킨십으로 시작해서 상대가 따라오면 속도가 붙고, 따라오지 않으면 삐칩니다.",
  관성:"순서와 조건을 챙깁니다. 씻고, 불 끄고, 문 잠그는 것까지 확인해야 마음이 놓입니다. 무드는 만들지만 즉흥적인 쪽은 약합니다.",
  식상:"말과 장난으로 판을 깝니다. 분위기를 띄우는 데는 최고인데, 정작 자기 감정을 말하는 건 어색해합니다.",
  재성:"오늘 가능한지, 시간이 되는지를 먼저 계산합니다. 서운함 없이 안내하는 대신 낭만은 적습니다.",
  인성:"상대가 먼저 오길 기다립니다. 마음속으로는 준비가 끝나 있는데 말을 못 해서 ‘관심 없는 사람’처럼 보입니다."
};
var SX_DAILY_EL={
  0:{on:"말과 새로움에 녹습니다. ‘오늘 뭐 했어’보다 ‘이거 같이 해보자’가 훨씬 세게 들어옵니다. 사소한 것도 계획으로 꺼내 주면 애정이 올라갑니다.",
     how:"한 주에 한 번은 상대가 고르지 않은 데이트를 준비하세요. 귀에 ‘너랑 해보고 싶은 게 있어’ 한마디면 충분합니다."},
  1:{on:"반응과 인정에 녹습니다. 예쁘다는 말을 아끼면 애정이 식고, 대놓고 표현하면 그날 하루가 다릅니다. 연락은 길게보다 짧게 자주가 좋습니다.",
     how:"하루 한 번 구체적으로 칭찬하세요. ‘오늘 그 옷 예쁘다’처럼 눈에 보이는 것부터. 답장이 짧아도 무반응보다 백 배 낫습니다."},
  2:{on:"반복과 안정에 녹습니다. 거창한 이벤트보다 같은 시간에 오는 연락, 지키는 약속, 밥 챙기는 일이 애정으로 쌓입니다.",
     how:"매일 같은 시간의 짧은 연락, 말한 약속은 반드시 지키기. 이 두 가지가 애정 계좌에 그대로 쌓입니다."},
  3:{on:"정확함과 깔끔함에 녹습니다. 말한 걸 기억해 똑같이 해 주는 것, 약속 시간과 정돈된 상태가 애정으로 읽힙니다.",
     how:"말한 디테일을 기억해 두고 그대로 해 주세요. ‘저번에 그거 좋아한다고 했지’ 한마디가 결정적입니다."},
  4:{on:"분위기와 말의 결에 녹습니다. 길게 설명하지 않아도 알아봐 주는 것, 조용한 자리에서 나누는 진짜 이야기가 애정을 키웁니다.",
     how:"밤에 10분, 폰 내려놓고 이야기하세요. 질문은 ‘왜’보다 ‘어땠어’로. 이 10분에서 애정이 삽니다."}
};
var SX_ADULT_EL={
  0:{on:"익숙한 패턴이 반복되면 몸이 먼저 지루해합니다. 침대 밖, 다른 방, 낯선 시간대처럼 판이 바뀌면 아드레날린이 확 돌고 숨소리부터 거칠어집니다.",
     how:"이번 주엔 침실 말고 소파·욕실·호텔처럼 장소를 바꾸거나, 예고 없이 키스로 눕히고 자세·속도를 확 바꿔 보세요. 처음 해보는 시도에 바로 녹습니다."},
  1:{on:"시선과 거친 반응이 스위치입니다. 눈을 맞추고, 숨소리와 신음을 참지 않고 내줄 때 이성이 끊길 정도로 달아오릅니다. 조용하고 얌전한 밤은 제일 김빠집니다.",
     how:"불을 다 끄지 말고 은은하게 켜둔 채 서로 몸을 보면서 하세요. ‘지금 미칠 것 같다’ ‘더 세게’처럼 직설적인 말을 귀에 대고 내뱉으면 그날 밤이 길어집니다."},
  2:{on:"묵직하고 집요한 밀착에 무너집니다. 한 번 꽂히면 오래, 깊게 파고드는 스타일이라 중간에 끊기거나 서두르면 흥이 식습니다. 살결이 온전히 닿는 무게감을 원합니다.",
     how:"예열을 넉넉히 깔고 목·쇄골·허벅지 안쪽을 손바닥 전체로 천천히 훑어 내리세요. 한번 시작하면 속도를 급히 올리지 말고, 깊은 호흡으로 오래 끌고 가는 게 치트키입니다."},
  3:{on:"피부 감촉과 정확한 강도에 극도로 예민합니다. 갓 씻고 나온 살냄새, 깔끔한 침구, 그리고 민감한 곳을 정확히 짚어 누르는 손끝에 몸이 먼저 반응합니다.",
     how:"샤워 직후 물기만 닦은 상태에서 오일·로션을 발라 주며 예민한 부위를 콕 집어 자극하세요. 대충 뭉개지 말고 강약을 확실히 줄 때 정신을 못 차립니다."},
  4:{on:"감정이 젖어야 아래까지 젖는 타입입니다. 급하게 옷부터 벗기면 몸이 굳지만, 귓속말과 느린 키스로 숨이 가빠질 때까지 끓여 놓으면 누구보다 깊고 농밀하게 젖어듭니다.",
     how:"본 게임 전에 20분은 오직 키스·목덜미·허리 감싸기로만 채우세요. ‘오늘 너 다 내 거야’ 같은 말과 젖은 숨결이 닿으면 그 뒤엔 오히려 먼저 매달립니다."}
};
var SX_DAILY_GROUP={
  식상:"말과 표현을 주고받을 때 애정이 오릅니다. 리액션을 크게 해 주세요.",
  관성:"약속과 책임을 지키는 모습에 마음이 놓입니다.",
  비겁:"같이 뭔가 해내는 감각에 애정이 붙습니다.",
  인성:"기억해 주고 챙겨 주는 것에 약합니다.",
  재성:"실질적으로 챙겨 주는 것 — 계산·준비·동선이 마음을 엽니다."
};
var SX_ADULT_GROUP={
  식상:"몸이 닿을 때 참지 말고 소리와 숨결을 크게 내어 주세요. 그 반응 하나에 몇 배로 거칠어집니다.",
  관성:"부드러운 배려보다 단호하고 거친 리드에 약합니다. 양손을 잡아 누르며 ‘움직이지 마’ 한마디면 몸이 풀립니다.",
  비겁:"서로 주도권을 뺏고 빼앗기는 팽팽한 긴장감이 최고의 최음제입니다. 가볍게 깨물거나 힘으로 밀어붙이는 장난이 바로 불을 붙입니다.",
  인성:"성급한 손길보다 귀·목·입술을 오래 물고 빨아주는 느린 애무에 무너집니다. 충분히 젖기 전엔 서두르지 마세요.",
  재성:"분명하고 거침없는 신호에 흥분합니다. ‘오늘 밤 너 안 재울 거야’라고 먼저 선포하고 시작하면 전력을 다합니다."
};
var SX_STEM_FLAVOR={
  0:"타고난 결은 밀어붙이는 힘입니다. 먼저 확 들어오는 쪽이라 시작이 빠릅니다.",
  1:"타고난 결은 스며드는 힘입니다. 첫인상보다 두 번째가 강합니다.",
  2:"타고난 결은 열입니다. 반응이 즉각적이고 감정이 얼굴에 그대로 나옵니다.",
  3:"타고난 결은 촛불입니다. 한 사람에게만 오래 타는 대신, 식으면 돌아오기 느립니다.",
  4:"타고난 결은 산입니다. 밀어붙여도 흔들리지 않고, 한번 정하면 잘 안 바뀝니다.",
  5:"타고난 결은 밭입니다. 겉은 부드러운데 속은 단단해, 한번 마음 열면 오래 갑니다.",
  6:"타고난 결은 칼입니다. 애매한 접근을 싫어하고, 명확할 때 움직입니다.",
  7:"타고난 결은 보석입니다. 디테일이 맞아야 움직이고, 한번 맞으면 집요합니다.",
  8:"타고난 결은 바다입니다. 분위기만 맞으면 깊게 들어가고, 아니면 조용히 빠져나갑니다.",
  9:"타고난 결은 시냇물입니다. 말보다 눈치로 먼저 알아야 하고, 서운하면 소리 없이 닫힙니다."
};
var SX_SIN={
  도화살:"누가 나를 원하고 있다는 걸 확인할 때 확 켜지는 사주입니다.",
  홍염:"가까워질수록 뜨거워지는 사주라, 두 번째 만남·두 번째 밤이 더 강합니다.",
  금여:"격이 갖춰진 자리에서 마음이 열립니다. 대충 차린 밤에는 잘 안 켜집니다."
};
var SX_SECRET={
  편관:"평소엔 점잔을 빼지만 거칠게 제압당하는 데 본능적으로 젖는 취향입니다. 양손목이 잡히고 ‘움직이지 말고 가만히 있어’ 하는 낮고 단호한 명령조에 몸이 뜨겁게 굳습니다.",
  겁재:"다정하게 아껴주는 밤보다 거친 호흡으로 부딪히며 뺏고 빼앗기는 짐승 같은 밤에 끌립니다. 세게 쥐는 손, 거친 입맞춤, 땀이 배는 밀착을 속으로 원합니다.",
  상관:"귀에 대고 던지는 노골적인 더티 토크에 이성이 날아갑니다. ‘지금 어디 만지고 있어?’ ‘소리 더 내봐’ 같은 직설적인 말과 애무가 겹칠 때 제일 크게 무너집니다.",
  편인:"남들 눈엔 말 안 할 금기·낯선 자극에 강하게 켜집니다. 눈을 가리거나, 들킬 듯 말 듯 아슬아슬한 장소·각도, 평소와 완전히 다른 역할극에 깊이 빠져듭니다.",
  정관:"평소 반듯하고 절제하던 사람이 이성을 잃고 거칠게 달려드는 순간에 미칩니다. 천천히 풀리던 단추가 한 번에 뜯길 때 가장 세게 달아오릅니다.",
  정인:"처음엔 다정하게 감싸 안아주다가, 절정에 가까워질수록 숨이 막힐 만큼 깊고 집요하게 파고드는 완급 조절에 정신을 못 차립니다.",
  편재:"익숙한 침대를 벗어나 호텔·차 안·새벽의 거실처럼 약간 위험하고 낯선 스릴이 섞일 때 본능이 폭발합니다.",
  정재:"‘너 온전히 내 거지?’를 몸으로 확인하는 독점욕이 강합니다. 키스마크나 꽉 안은 채 안 놔주는 집착 어린 밀착에 오히려 흥분합니다.",
  식신:"서둘러 끝내는 것보다 혀와 입술로 온몸을 오래 핥고 훑으며 체온과 숨결을 섞는 느리고 진득한 애무에 완전히 녹아내립니다.",
  비견:"내가 원하는 리듬과 각도대로 상대를 완전히 쥐고 흔들고 싶어 합니다. 상대가 힘 빼고 내 손길에 전부 맡겨줄 때 제일 뜨거워집니다."
};
var SX_SECRET_SIN={
  양인살:"양인살이 있어 살짝 아플 정도로 세게 잡히거나 거친 호흡이 오갈 때 오히려 쾌감이 배가됩니다.",
  도화살:"도화가 있어 거울 앞이나 불 켠 방처럼 서로의 몸과 표정이 적나라하게 보일 때 흥분이 치솟습니다.",
  홍염:"홍염이 있어 귓바퀴에 닿는 뜨거운 숨결과 낮게 갈라지는 신음·속삭임 한마디에 바로 무너집니다.",
  귀문관살:"귀문이 있어 시각을 가리고 오직 손끝 감촉과 숨소리만 남는 은밀한 플레이에 깊이 잠깁니다."
};
function sxSecretHTML(c){
  var tg=c.tgCount||{};
  var bonus={편관:1.6, 겁재:1.1, 상관:1.1, 편인:1.2, 정관:0.4, 정인:0.4, 편재:0.3, 정재:0.2, 식신:0.2, 비견:0};
  var best="", bs=-1;
  Object.keys(SX_SECRET).forEach(function(k){
    var sc=(tg[k]||0)+(bonus[k]||0);
    if(sc>bs){ bs=sc; best=k; }
  });
  var out=SX_SECRET[best]||SX_SECRET.정인;
  ["양인살","도화살","홍염","귀문관살"].forEach(function(k){ if(hasSin(c,k)&&SX_SECRET_SIN[k]) out+=" "+SX_SECRET_SIN[k]; });
  return out;
}
function sxSwitchHTML(hc,i){
  var c=hc.ctxs[i];
  var nm=esc(hmName(hc,i)), on=esc(hmName(hc,1-i));
  var de=SX_DAILY_EL[c.topEls[0]], ae=SX_ADULT_EL[c.topEls[0]];
  var dg=SX_DAILY_GROUP[c.topGroup]||"", ag=SX_ADULT_GROUP[c.topGroup]||"";
  var sin="";
  ["도화살","홍염","금여"].forEach(function(k){ if(!sin && hasSin(c,k)) sin=SX_SIN[k]; });
  var h='<div class="sx-sw"><h5>'+nm+'의 스위치 <em>사주로 본 자극 포인트</em></h5>';
  var who=esc(josa(hmName(hc,i),"은","는"));
  var flavor=SX_STEM_FLAVOR[c.dayStem]||"";
  h+='<p class="sx-k">💕 애정점수 올리는 일상 자극</p>';
  h+='<p>'+who+' '+de.on+(dg?" "+dg:"")+'</p>';
  h+='<p><strong>'+on+'이 '+josa(nm,"에게","에게")+' 할 일.</strong> '+de.how+'</p>';
  h+='<p class="sx-k">🔥 19금 자극 포인트 &amp; 이벤트</p>';
  h+='<p>'+who+' '+ae.on+(flavor?" "+flavor:"")+(sin?" "+sin:"")+(ag?" "+ag:"")+'</p>';
  h+='<p><strong>'+on+'이 '+josa(nm,"에게","에게")+' 할 일.</strong> '+ae.how+'</p>';
  h+='<p class="sx-k">🤫 겉으로 안 드러나는 은밀한 성적 취향</p>';
  h+='<p>'+sxSecretHTML(c)+'</p>';
  h+='</div>';
  return h;
}
/* ── 연인·부부 현실 & 심리 — 04장 전용 ───────────────────────── */
function hmCoupleLifeHTML(hc){
  var a=hc.ctxs[0], b=hc.ctxs[1];
  var nm=function(i){ return esc(hmName(hc,i)); };
  var jn=function(i,w,n){ return esc(josa(hmName(hc,i),w,n)); };
  var kinds=branchKinds(a.dayBranch, b.dayBranch);

  var h='<div class="sx" style="margin-bottom:12px">';
  h+='<div class="sx-head"><span class="tag">연인·부부 현실 &amp; 심리</span><h3>연애 vs 동거 · 질투 신호 · 화해 치트키</h3></div>';
  h+='<p class="sx-sub">지금의 설렘이 함께 살 때도 유지되는지, 언제 불안해하고 어떻게 풀어야 하는지 사주로 짚었습니다.</p>';

  /* ① 연애 때 vs 같이 살 때 온도차 */
  var moneyHold=((a.groupCount.재성||0)+(a.counts[3]||0)>=((b.groupCount.재성||0)+(b.counts[3]||0)))?0:1;
  var talkMore=((a.groupCount.식상||0)+(a.counts[1]||0)>=((b.groupCount.식상||0)+(b.counts[1]||0)))?0:1;
  var gapTxt=(kinds.indexOf("충")>=0 || kinds.indexOf("원진")>=0)
    ?"연애할 땐 이 다름이 매력으로 붙는데, 한 집에 살기 시작하면 <strong>생활 리듬·정리 습관·말투</strong>에서 바로 부딪힙니다. 각자 혼자 있는 방·시간을 미리 정해 두면 온도차를 확 줄일 수 있습니다."
    :"연애 때의 편안함이 동거·결혼 후에도 크게 깨지지 않는 조합입니다. 다만 편해진 만큼 연락·데이트가 줄어들면 <strong>"+jn(talkMore,"은","는")+" ‘나한테 식었나’</strong> 하고 혼자 서운해하기 쉽습니다.";
  h+='<div class="sx-part"><h4>① 연애 때 vs 같이 살 때 온도차</h4>';
  h+='<p>'+gapTxt+' 집안 살림과 돈 관리(공금·통장)는 꼼꼼한 <strong>'+nm(moneyHold)+'</strong>가 쥐고, 주간 데이트·연락 텐션은 <strong>'+nm(talkMore)+'</strong> 기준에 조금 더 맞추는 편이 오래 갑니다.</p></div>';

  /* ② 흔들리는 포인트 & 질투·집착 신호 */
  var jSigns=[];
  [0,1].forEach(function(idx){
    var c=hc.ctxs[idx], g=c.groupCount||{};
    var hasCharm=(hasSin(c,"도화살")||hasSin(c,"홍염"));
    var msg;
    if(hasCharm && (g.식상||0)>=1)
      msg=jn(idx,"은","는")+" 주변 시선과 인기가 잘 붙는 기운이 있습니다. 바람기라기보다 <strong>‘내가 여전히 매력 있나’</strong>를 확인받고 싶어 하니, 상대가 칭찬을 아끼지 않으면 딴 눈 돌릴 일이 없습니다.";
    else if((g.비겁||0)>=2 || (g.관성||0)>=2)
      msg=jn(idx,"은","는")+" 소유욕과 자존심이 강해 <strong>연락 공백·애매한 이성 문제</strong>가 보이면 바로 예민해집니다. 꼬치꼬치 캐묻기보다 불안한 이유를 솔직히 말할 때 빨리 가라앉습니다.";
    else
      msg=jn(idx,"은","는")+" 겉으론 쿨한 척해도 속으로 비교하고 <strong>혼자 시나리오를 쓰는 타입</strong>입니다. 서운한 걸 말 안 하고 참다가 갑자기 차가워지는 게 이 사람의 질투 신호입니다.";
    jSigns.push(msg);
  });
  h+='<div class="sx-part"><h4>② 흔들리는 포인트 &amp; 질투·집착 신호</h4>';
  h+='<p>'+jSigns[0]+'</p><p>'+jSigns[1]+'</p></div>';

  /* ③ 싸웠을 때 화해 치트키 */
  var p0=sxProfile(a), p1=sxProfile(b);
  var firstApol=((a.groupCount.비겁||0)+(a.counts[1]||0)>=((b.groupCount.비겁||0)+(b.counts[1]||0)))?1:0;
  var otherApol=1-firstApol;
  var touchHeal=(p0.expressLv==="high"||p1.expressLv==="high"||kinds.indexOf("육합")>=0)
    ?"이 커플은 긴 해명보다 <strong>손을 먼저 잡거나 뒤에서 안아주는 스킨십</strong>이 자존심을 훨씬 빨리 녹입니다."
    :"이 커플은 억지로 화해를 밀어붙이기보다 <strong>1~2시간 감정을 식힌 뒤</strong> ‘아까 네 말 무슨 뜻인지 알겠어’ 한마디를 먼저 건네는 쪽이 바로 먹힙니다.";
  h+='<div class="sx-part"><h4>③ 싸웠을 때 화해 치트키</h4>';
  h+='<p>싸움이 길어지면 <strong>'+jn(firstApol,"이","가")+" 먼저 톡이라도 건네</strong> 물꼬를 트고, <strong>"+jn(otherApol,"은","는")+" 그 손을 잡는 순간 자존심을 내려놓는</strong> 순서가 제일 빠릅니다. "+touchHeal+'</p></div>';

  h+='</div>';
  return h;
}

function hmSexHTML(hc){
  var a=hc.ctxs[0], b=hc.ctxs[1];
  var p0=sxProfile(a), p1=sxProfile(b);
  var sc=sxAttract(hc);
  var nm=function(i){ return esc(hmName(hc,i)); };
  var jn=function(i,w,n){ return esc(josa(hmName(hc,i),w,n)); };
  var good=[], bad=[], kinds=branchKinds(a.dayBranch,b.dayBranch);

  if(kinds.indexOf("육합")>=0) good.push("일지가 육합으로 붙어 있습니다. 말 없이도 오늘의 텐션이 통하고, 손이 먼저 자연스럽게 갑니다.");
  SAMHAP.forEach(function(g){
    if([g[0],g[1],g[2]].indexOf(a.dayBranch)>=0 && [g[0],g[1],g[2]].indexOf(b.dayBranch)>=0)
      good.push("일지가 "+g[3]+"국 삼합으로 묶여 있어, 둘이 있으면 공기가 쉽게 데워집니다.");
  });
  if((a.counts[1]>=2&&b.counts[4]>=2)||(a.counts[4]>=2&&b.counts[1]>=2))
    good.push("한쪽은 열로 밀어붙이고 한쪽은 감정으로 깊어지는 배합입니다. 속도는 달라도 서로를 자극합니다.");
  [a,b].forEach(function(x,y){
    var o=(y===0?b:a);
    if(x.topEls.indexOf(o.lackEl)>=0)
      good.push(esc(hmName(hc,1-y))+"에게 부족한 "+ELEM[o.lackEl].k+" 기운을 "+esc(josa(hmName(hc,y),"이","가"))+" 타고났습니다. 같이 있으면 이유 없이 편해지는 자리가 여기서 나옵니다.");
  });
  if((a.strength==="신강"&&b.strength==="신약")||(a.strength==="신약"&&b.strength==="신강"))
    good.push("한쪽이 밀고 한쪽이 받쳐 주는 힘의 배합입니다. 주도권이 한 사람에게만 쏠리지 않아 번갈아 리드하는 데 유리합니다.");
  if((a.groupCount.식상>=2&&b.groupCount.인성>=1)||(b.groupCount.식상>=2&&a.groupCount.인성>=1))
    good.push("한쪽이 표현하고 한쪽이 받아 주는 구조입니다. 말이 오갈 때 분위기가 데워지니, 몸보다 말로 먼저 다가가도 잘 통합니다.");
  if(elKindOf(STEM_EL[a.dayStem],STEM_EL[b.dayStem])==="same")
    bad.push("두 사람이 같은 기운으로 세상을 만납니다. 결이 비슷해 편한데 부족한 것도 같아서, 서로 못 채워 주는 자리가 생깁니다.");

  if(kinds.indexOf("충")>=0) bad.push("일지 충 — 잠자리에서도 정면 충돌입니다. 한쪽이 ‘더’를 원할 때 다른 쪽은 ‘지금은 아닌데’가 얼굴에 써 있고, 그걸 말로 안 하면 다음 날까지 서운합니다.");
  if(kinds.indexOf("원진")>=0) bad.push("원진 — 몸은 가까운데 끝나고 돌아누운 뒤의 말투에서 갈립니다. 그 한마디가 일주일을 좌우합니다.");
  if(kinds.indexOf("형")>=0) bad.push("형 — 주도권 다툼입니다. ‘오늘은 내가’ 싸움이 되니, 번갈아 정하는 규칙을 만들어 두면 오히려 잘 맞습니다.");
  if(kinds.indexOf("파")>=0) bad.push("파 — 마무리에서 끊깁니다. 중간까지 좋다가 등을 돌리고 자는 식이라, 끝을 붙잡는 대화가 필요합니다.");
  if(kinds.indexOf("해")>=0) bad.push("해 — 잔소리로 옵니다. ‘씻었어?’ 한마디가 분위기를 끄고, 그게 쌓이면 거절당한 기분이 남습니다.");
  if(((a.topEls[0]===3&&b.topEls[0]===0)||(a.topEls[0]===0&&b.topEls[0]===3)))
    bad.push("한쪽은 계획과 정돈, 한쪽은 즉흥과 탐색입니다. 방식이 정반대라 ‘왜 저래’가 잠자리 밖에서도 반복됩니다.");
  if(a.counts[1]>=3&&b.counts[1]>=3) bad.push("둘 다 열이 많은 편이라 시작은 뜨겁지만, 같이 타서 금방 재가 됩니다. 중간에 쉬어 가는 시간이 필요합니다.");
  if(p0.paceLv!==p1.paceLv){
    var fp=p0.pace>p1.pace?0:1, sp=1-fp;
    bad.push("속도가 다릅니다. "+esc(josa(hmName(hc,fp),"은","는"))+" 빨리 끝까지 가고 싶어 하고, "+esc(josa(hmName(hc,sp),"은","는"))+" 분위기부터 쌓아야 합니다. 이 온도차가 잠자리 다툼의 가장 흔한 씨앗입니다.");
  } else if(p0.paceLv==="fast"){
    bad.push("둘 다 시작이 빠릅니다. 불붙는 건 쉬운데 끝을 맺는 쪽이 없어 중간에 식습니다.");
  }

  if(!good.length) good.push("눈에 띄는 합은 없지만, 둘 다 상대의 반응을 살피는 편이라 분위기가 크게 깨지지는 않습니다.");
  if(!bad.length) bad.push("부딪히는 관계선이 없습니다. 대신 편하다는 이유로 스킨십을 미루는 것이 이 조합의 유일한 위험입니다.");

  var att;
  if(sc>=8) att="둘 사이엔 설명이 안 되는 끌림이 있습니다. 처음 만난 날부터 거리 조절이 안 됐을 확률이 높고, 싸우고 나서도 몸이 먼저 화해를 시도합니다. 문제는 그 끌림이 갈등을 덮어 버린다는 것 — 화해한 것처럼 보이지만 안 풀린 말이 쌓입니다.";
  else if(sc>=6) att="끌림은 분명한데 타이밍이 자주 어긋납니다. 내가 마음을 먹은 날은 상대가 지쳐 있고, 상대가 다가오는 날은 내가 아닙니다. 대신 한 번 붙으면 오래 가는 끌림이라, 횟수보다 밀도로 승부하는 관계입니다.";
  else att="본능적인 끌림보다 편안함이 먼저 오는 조합입니다. 첫 만남에 불꽃이 튀는 타입은 아니고, 시간을 같이 보낸 뒤에 정이 붙는 쪽입니다. 자극을 기대하면 서운해지고, 신뢰를 쌓으면 깊어집니다. 이 관계에서 잠자리는 이벤트가 아니라 확인입니다.";

  var touch;
  if(p0.expressLv==="high"&&p1.expressLv==="high")
    touch="스킨십을 둘 다 아끼지 않습니다. 하루에도 몇 번씩 만지고 말로도 표현합니다. 다만 강도가 세서, 한쪽이 지친 날의 ‘오늘은 안 돼’가 거절이 아니라 피로라는 걸 서로 알아야 합니다.";
  else if(p0.expressLv==="low"&&p1.expressLv==="low")
    touch="둘 다 먼저 손을 내미는 데 약합니다. 마음은 있는데 손이 늦어서, 밖에서는 다정한데 집에서는 각자 폰을 봅니다. 먼저 하는 사람을 정해 두지 않으면 서로 기다리다 잠드는 밤이 생깁니다.";
  else {
    var hi=p0.express>=p1.express?0:1, lo=1-hi;
    touch=jn(hi,"은","는")+" 하루에도 몇 번씩 손이 가고, "+jn(lo,"은","는")+" 마음이 정리된 때만 손을 뻗습니다. 이 차이를 애정의 크기로 읽으면 크게 다칩니다. 온도의 차이지 마음의 차이가 아닙니다.";
  }

  var leadTxt, leadIdx=-1;
  if(Math.abs(p0.lead-p1.lead)<0.6){
    leadTxt="주도권이 비슷합니다. 누가 먼저 할지 매번 눈치를 보거나, 반대로 둘 다 밀어붙여 피곤해집니다. ‘오늘은 네가 먼저’를 번갈아 정하면 이 조합이 제일 편해집니다.";
  } else {
    leadIdx=p0.lead>p1.lead?0:1;
    leadTxt="먼저 분위기를 여는 쪽은 "+nm(leadIdx)+"입니다. "+SX_LEAD[hc.ctxs[leadIdx].topGroup];
  }

  var weakTxt;
  if(p0.expressLv==="high"&&p1.expressLv==="high"){
    weakTxt="무드와 표현은 둘 다 활발합니다. 약점이 있다면 말이 앞서는 것 — 분위기를 띄우다가 정작 자기 리듬을 말하지 않아, 상대가 계속 눈치를 봅니다.";
  } else {
    var wi=p0.express<=p1.express?0:1, wc=hc.ctxs[wi];
    var why=(wc.topGroup==="인성")?"속으로는 다 느끼는데 말로 못 합니다. 상대는 만족했는지 아닌지 끝까지 모릅니다."
      :(wc.topGroup==="관성")?"표현을 해야 할 일처럼 합니다. 상대는 그게 감정인지 숙제인지 헷갈립니다."
      :(wc.topGroup==="재성")?"가능한지·시간이 되는지를 먼저 따지느라, 정작 하고 싶다는 말을 아낍니다."
      :"끝나고 나서야 ‘좋았어’를 말합니다. 그 한마디가 다음 날 아침에 도착합니다.";
    weakTxt=((wi===leadIdx)?"리드는 하지만 표현이 서툰 쪽도 "+nm(wi)+"입니다. ":"무드와 표현에서 약한 쪽은 "+nm(wi)+"입니다. ")+why;
  }

  var s0=a.topEls[0], s1=b.topEls[0], sameBase=(s0===s1);
  if(sameBase){ for(var k=1;k<b.topEls.length;k++){ if(b.topEls[k]!==s0){ s1=b.topEls[k]; break; } } }
  var styleTxt;
  if(s0===s1){
    styleTxt="스타일도 결이 같습니다. 둘 다 "+ELEM[s0].k+" 기운이 바탕이라 첫날부터 통하는 대신, 같은 방식에 질리는 시점도 같습니다. 한 사람이 먼저 판을 바꾸지 않으면 둘 다 그대로 굳습니다.";
  } else if(sameBase){
    styleTxt="스타일은 이렇게 다릅니다. 둘 다 "+ELEM[s0].k+" 기운이 바탕이지만, "+jn(0,"은","는")+" "+SX_EL_STYLE[s0]+" "+jn(1,"은","는")+" 그 위에 "+ELEM[s1].k+" 결이 더해져 "+SX_EL_STYLE[s1];
  } else {
    styleTxt="스타일은 이렇게 다릅니다. "+jn(0,"은","는")+" "+SX_EL_STYLE[s0]+" "+jn(1,"은","는")+" "+SX_EL_STYLE[s1];
  }

  var tips=[];
  if(p0.paceLv!==p1.paceLv){
    var fi=p0.pace>p1.pace?0:1;
    tips.push("<strong>속도를 말로 정하세요.</strong> ‘오늘은 천천히’ ‘오늘은 빨리’를 시작 전에 합의하면 서운함의 절반이 사라집니다. 특히 "+jn(fi,"은","는")+" 말리지 않으면 끝까지 갑니다.");
  } else if(p0.paceLv==="fast"){
    tips.push("<strong>끝을 맺는 쪽을 정하세요.</strong> 둘 다 시작은 뜨거운데 마무리가 없어 중간에 식습니다. 끝나고 10분, 등을 맞대고 이야기하는 시간을 붙잡으세요.");
  } else {
    tips.push("<strong>시작하는 신호를 만드세요.</strong> 같은 음악, 같은 조명, 같은 한마디. 둘 다 기다리는 타입이라 장치가 없으면 그냥 잠듭니다.");
  }
  if(p0.expressLv==="low"||p1.expressLv==="low"){
    var ti=p0.express<=p1.express?0:1;
    tips.push("<strong>눈치 대신 말로 요청하세요.</strong> "+jn(ti,"은","는")+" 특히 ‘알아서 해주길’ 기다리는 쪽입니다. ‘이렇게 해줘’ 한 문장이 그 기다림보다 훨씬 정확합니다.");
  } else {
    var mi=(a.counts[3]>=b.counts[3])?0:1;
    var envTxt="<strong>씻는 순서·조명·온도·냄새.</strong> 이 네 가지가 맞으면 같은 사람도 다르게 느껴집니다.";
    if(hc.ctxs[mi].counts[3]>=2) envTxt+=" 특히 "+jn(mi,"은","는")+" 이게 안 맞으면 몸이 먼저 굳습니다.";
    tips.push(envTxt);
  }
  tips.push("<strong>싸운 날은 순서를 지키세요.</strong> 몸으로 먼저 풀면 화해가 아니라 회피가 됩니다. 한 문장으로 풀고 나서 만지세요.");

  var h='<div class="sx">';
  h+='<div class="sx-head"><span class="tag">성인 · 연인·부부 전용</span><h3>속궁합 · 스킨십 &amp; 잠자리 텐션</h3></div>';
  h+='<p class="sx-sub">두 사람의 일지·오행·신살로 본 침대 위의 궁합입니다. 예쁘게 돌려 말하지 않습니다.</p>';
  h+='<div class="sx-part"><h4>① 끌림과 케미 — '+sc+'/10</h4>'+
     '<div class="sx-meter"><span>끌림</span><div class="bar"><i style="width:'+(sc*10)+'%"></i></div><b>'+sc+'</b><span>/10</span></div>'+
     '<p>'+att+'</p><p>'+touch+'</p></div>';
  h+='<div class="sx-part"><h4>② 잠자리 스타일 &amp; 주도권</h4>'+
     '<p>'+leadTxt+'</p><p>'+weakTxt+'</p>'+
     '<p>'+styleTxt+'</p>'+
     '<p><strong>여기서 붙습니다.</strong> '+good.slice(0,2).join(" ")+'</p>'+
     '<p><strong>여기서 어긋납니다.</strong> '+bad.slice(0,2).join(" ")+'</p></div>';
  h+='<div class="sx-part"><h4>③ 서로의 스위치 — 일상 애정 자극 · 19금 자극 · 은밀한 취향</h4>'+sxSwitchHTML(hc,0)+sxSwitchHTML(hc,1)+'</div>';
  h+='<div class="sx-part"><h4>④ 맞춰가는 한 끗</h4>';
  tips.forEach(function(t,i){ h+='<p>'+(i+1)+'. '+t+'</p>'; });
  h+='<p><strong>솔직히 말하면,</strong> 잠자리는 이 관계의 성적표가 아니라 온도계입니다. 잘 맞는 날의 온도가 평소에도 새어 나오게 하는 게 이 조합의 숙제입니다.</p></div>';
  h+='<p class="sx-note">일지·오행·신살로 계산한 성인 궁합입니다. 몸의 경계는 언제나 서로의 동의가 먼저이고, 재미와 참고로 읽어 주세요.</p>';
  h+='</div>';
  return h;
}

function hmYearHTML(hc){
  var best=hc.best, worst=hc.worst;
  var h='<div class="t-box gold"><p class="t-k">2027년, 함께 움직이기 좋은 달</p>';
  best.forEach(function(x){
    h+='<p class="t-row"><span class="m">'+x.m+'월</span>'+hc.ctxs.map(function(c,i){
      var s=monthLuckOf(c,2027)[x.m-1].score;
      return esc(hmName(hc,i))+' '+s;
    }).join(" · ")+" — 평균 <b>"+x.avg+"점</b>. 이 달에 <b>"+(hc.type==="family"?"가족 여행·큰 결정·모임":"여행·데이트·큰 결정")+"</b>을 잡으세요.<em>"+x.avg+"</em></p>";
  });
  h+='</div><div class="t-box warn"><p class="t-k">2027년, 함께 조심할 달</p>';
  h+='<p class="t-row"><span class="m">'+worst.m+'월</span>평균 <b>'+worst.avg+"점</b>으로 가장 낮습니다. 이 달에는 <b>큰 지출·이사·계약·중대한 대화</b>를 미루고, 각자 회복에 쓰세요.<em>"+worst.avg+"</em></p></div>";
  h+='<div class="deep" style="margin-top:12px"><h3>달마다 누가 흔들리는지</h3><p>';
  var notes=[];
  hc.ctxs.forEach(function(c,i){
    var ms=monthLuckOf(c,2027);
    var low=worstMonth(ms);
    notes.push(esc(josa(hmName(hc,i),"은","는"))+" "+low.m+"월("+low.score+"점)이 가장 약합니다");
  });
  h+=notes.join(", ")+". 같은 달에 겹치면 그 달은 <b>서로 기대를 낮추고</b> 각자 할 일만 하세요.</p></div>";
  return h;
}

function hmColorHTML(hc){
  var lacks={};
  hc.ctxs.forEach(function(c){ lacks[c.lackEl]=(lacks[c.lackEl]||0)+1; });
  var order=Object.keys(lacks).sort(function(a,b){ return lacks[b]-lacks[a]; });
  var e1=ELEM[+order[0]];
  var e2=order.length>1?ELEM[+order[1]]:null;
  var h='<p>함께 채우면 좋은 기운은 <strong>'+e1.k+(e2?" · "+e2.k:"")+"</strong>입니다. "+
    (hc.ctxs.length>1? "두 사람이 같이 부족한 쪽을 채우면, 같은 자리에서 서운해지는 일이 줄어듭니다.":"")+'</p>'+
    '<div class="chips" style="margin:8px 0 10px">'+
    '<span class="chip gold">'+e1.k+' 계열 — '+colorList(+order[0])+'</span>'+
    (e2? '<span class="chip gold">'+e2.k+' 계열 — '+colorList(+order[1])+'</span>':'')+
    '<span class="chip">방향 '+e1.dir+'</span></div>'+
    '<p><strong>생활 처방.</strong> '+e1.boost+' — 이걸 <b>같이</b> 하면 관계가 편해집니다.</p>';
  h+='<div class="deep" style="margin-top:12px"><h3>같이 하면 좋은 것 · 피할 것</h3>'+
    '<p><strong>같이 하면 좋은 것.</strong> '+e1.boost+(e2?", "+e2.boost:"")+" — 거창한 것보다 <b>같이 반복하는 습관</b>이 관계를 잡아 줍니다.</p>"+
    '<p><strong>피할 것.</strong> '+(hc.ctxs[0]?ELEM[hc.ctxs[0].topEls[0]].k:"")+" 기운이 센 사람끼리 같은 방식으로 밀어붙이는 일입니다. 한 사람이 말하면 한 사람은 듣는 순서를 정해 두세요.</p></div>";
  return h;
}

var HM_BELIEF="“어린 아이의 앞날을 섣불리 단정 짓지 않기 위해 아기 단독 사주는 보지 않습니다. 대신 부모와 자녀, 형제는 서로 기운을 맞추며 함께 살아가는 관계이기에, 인원을 추가하셔도 추가 비용 없이 6,900원 그대로 함께 봐드립니다.”";


window.__SAJU_COUPLE_READY = true;
