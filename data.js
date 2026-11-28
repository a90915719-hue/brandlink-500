// BRANDLINK 500 — 브랜드 500 카탈로그, 인플루언서 DB, 고전환 메시지 자판기 템플릿

window.BRANDLINK_DATA = {
  aiScripts: {
    welcome: {
      title: '시스템 전체 안내',
      audio: './assets/audio/welcome.mp3',
      text: '안녕하세요! 브랜드링크 500 AI 안내 비서입니다. 재고도, 촬영도, 상세페이지도 없이 딱 메시지 두 개로 브랜드와 인플루언서를 연결해 고수익 공동구매 수수료를 만드는 시스템, 지금 바로 안내해 드릴게요.'
    },
    how_message: {
      title: '메시지 자판기 원리',
      audio: './assets/audio/how_message.mp3',
      text: '가장 핵심은 메시지 자판기입니다. 제조사에는 검증된 공구 제안서를, 바쁜 인플루언서에게는 3초 안에 답장이 오는 최저가 단독 제안 메시지를 자동 생성해 원클릭으로 DM, 카톡, 이메일을 보낼 수 있습니다.'
    },
    brand_500: {
      title: '브랜드 500 · 인플루언서',
      audio: './assets/audio/brand_500.mp3',
      text: '브랜드 500 카탈로그에서는 시즌별 인기 상품과 예상 수수료율을 한눈에 비교하고, 매출이 검증된 인플루언서 DB와 즉시 매칭할 수 있습니다. 직접 브랜드와 인플루언서를 추가하는 것도 10초면 끝납니다.'
    },
    revenue_guide: {
      title: '수익 구조 · 1초 설치',
      audio: './assets/audio/revenue_guide.mp3',
      text: '공구 한 건당 매출 5천만 원에 수수료 12%만 적용해도 600만 원의 순수익이 발생합니다. 상단의 1초 설치 버튼을 누르시면 스마트폰 홈 화면에 앱으로 바로 설치해 언제든 사용하실 수 있습니다.'
    }
  },

  // 브랜드 500 대표 엄선 카탈로그 (실제 공구 고전환 카테고리 기반, 사용자 추가 가능)
  initialBrands: [
    {
      id: 'BR-001',
      brand: '웜코지 리빙',
      product: '무전자파 카본 탄소매트 퀸',
      category: '계절가전',
      season: '겨울',
      retailPrice: 249000,
      groupPrice: 139000,
      marginRate: 15,
      avgSales: '2.5억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'partner@warmcozy.kr',
      hook: '겨울 시즌 검색량 1위 · 전자파 0% 인증 · 3일 완판 이력'
    },
    {
      id: 'BR-002',
      brand: '쉘퍼 키친',
      product: '고온 건조분쇄 음식물처리기 Pro',
      category: '주방가전',
      season: '사계절',
      retailPrice: 590000,
      groupPrice: 369000,
      marginRate: 12,
      avgSales: '4.2억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'md@shelfer.kr',
      hook: '검색수 3만건 돌파 · 탈취 필터 1년치 단독 증정 조건'
    },
    {
      id: 'BR-003',
      brand: '오토모 클린',
      product: '자동 먼지비움 스테이션 무선청소기',
      category: '생활가전',
      season: '사계절',
      retailPrice: 480000,
      groupPrice: 289000,
      marginRate: 14,
      avgSales: '3.1억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'sales@otomo.kr',
      hook: '공구 진행 후 네이버 검색량 3만+ 폭증 검증 상품'
    },
    {
      id: 'BR-004',
      brand: '타고가요 키즈',
      product: '접이식 프리미엄 유아 탑승 캐리어',
      category: '육아/키즈',
      season: '사계절',
      retailPrice: 189000,
      groupPrice: 119000,
      marginRate: 18,
      avgSales: '1.8억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'biz@tagogayo.kr',
      hook: '여행·나들이 필수템 · 육아맘 인플루언서 전환율 최상'
    },
    {
      id: 'BR-005',
      brand: '클라우드 베딩',
      product: '호텔식 알러지케어 구스필 차렵이불 풀세트',
      category: '리빙/침구',
      season: '겨울',
      retailPrice: 210000,
      groupPrice: 99000,
      marginRate: 16,
      avgSales: '5.0억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'collab@cloudbedding.kr',
      hook: '단일 공구 일주일 5억 돌파 카테고리 · 객단가·재구매 최강'
    },
    {
      id: 'BR-006',
      brand: '아뜰리에 에이프런',
      product: '원피스형 린넨 패션 앞치마 (방수코팅)',
      category: '주방/리빙',
      season: '사계절',
      retailPrice: 68000,
      groupPrice: 39000,
      marginRate: 20,
      avgSales: '8,500만',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'hello@atelier-apron.kr',
      hook: '시중에 없는 아이디어 패션 앞치마 · 릴스 시연 시 즉시 구매폭발'
    },
    {
      id: 'BR-007',
      brand: '바이탈드롭 랩',
      product: '초고함량 리포좀 글루타치온 & 비타민C',
      category: '건강식품',
      season: '사계절',
      retailPrice: 89000,
      groupPrice: 44000,
      marginRate: 20,
      avgSales: '2.2억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'b2b@vitaldrop.kr',
      hook: '최대 20% 고마진 · 3개월 주기 재공구 앵콜율 82%'
    },
    {
      id: 'BR-008',
      brand: '배스히트 코리아',
      product: '3초 급속 난방 욕실 방수 온풍기',
      category: '계절가전',
      season: '겨울',
      retailPrice: 129000,
      groupPrice: 69000,
      marginRate: 15,
      avgSales: '1.6억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'md@bathheat.kr',
      hook: '아이 목욕·부모님 효도템 · 추운 날 스토리 1개로 주문 폭주'
    },
    {
      id: 'BR-009',
      brand: '실키루트 헤어',
      product: '탈모완화 단백질 워터 트리트먼트 1+1',
      category: '뷰티/헤어',
      season: '사계절',
      retailPrice: 64000,
      groupPrice: 32000,
      marginRate: 19,
      avgSales: '1.4억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'partner@silkyroot.kr',
      hook: '비포·애프터 10초 시연 최적화 · 뷰티·살림 채널 모두 고전환'
    },
    {
      id: 'BR-010',
      brand: '퓨어버블 세제',
      product: '고농축 식물유래 캡슐 세탁세제 120입',
      category: '생활/세제',
      season: '사계절',
      retailPrice: 54000,
      groupPrice: 27900,
      marginRate: 17,
      avgSales: '9,500만',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'sales@purebubble.kr',
      hook: '매달 떨어지는 필수 소모품 · 첫 공구 후 단골 앵콜 자동 연결'
    },
    {
      id: 'BR-011',
      brand: '아이스브리즈',
      product: '초저소음 BLDC 써큘레이터 & 냉감패드 세트',
      category: '계절가전',
      season: '여름',
      retailPrice: 178000,
      groupPrice: 99000,
      marginRate: 14,
      avgSales: '2.0억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'biz@icebreeze.kr',
      hook: '여름 초입 선점 시 단독 최저가 폭발 · 5060 구매층까지 확산'
    },
    {
      id: 'BR-012',
      brand: '셰프스텐 웨어',
      product: '통5중 IH 올스테인리스 냄비 4종 세트',
      category: '주방/리빙',
      season: '사계절',
      retailPrice: 320000,
      groupPrice: 169000,
      marginRate: 15,
      avgSales: '2.8억',
      sampleSupport: true,
      detailPage: true,
      contactEmail: 'md@chefstain.kr',
      hook: '요리·살림 인플루언서 최애 객단가 상품 · 사은품 찜기 단독 포함'
    }
  ],

  // 매출 검증 인플루언서 DB (마이크로 3천~메가 10만+, 직접 추가 가능)
  initialInfluencers: [
    {
      id: 'INF-01',
      name: '지유홈 살림일기',
      handle: 'jiyuhome_living',
      platform: 'Instagram',
      followers: '2.4만',
      tier: '미드 (1~5만)',
      category: '주방/리빙',
      avgSales: '8,000만',
      email: 'jiyuhome@example.com',
      note: '주 6회 공구 진행 · 주방/앞치마/청소기 전환율 최상',
      status: '협업가능'
    },
    {
      id: 'INF-02',
      name: '서아맘 육아꿀템',
      handle: 'seoamom_pick',
      platform: 'Instagram',
      followers: '1.1만',
      tier: '미드 (1~5만)',
      category: '육아/키즈',
      avgSales: '1.2억',
      email: 'seoamom@example.com',
      note: '팔로워 1만대지만 팬덤 충성도 초강력 · 캐리어/온풍기 대박',
      status: '협업가능'
    },
    {
      id: 'INF-03',
      name: '미니멀 하우스 룸',
      handle: 'minimal_house_kr',
      platform: 'Instagram',
      followers: '6.8만',
      tier: '메가 (5만+)',
      category: '리빙/침구',
      avgSales: '3.5억',
      email: 'minimal@example.com',
      note: '침구·계절가전 3일 만에 3억+ 판매 이력',
      status: '핵심셀러'
    },
    {
      id: 'INF-04',
      name: '건강한 언니 루틴',
      handle: 'healthy_unni_lab',
      platform: 'Instagram',
      followers: '8,900',
      tier: '마이크로 (3천~1만)',
      category: '건강식품',
      avgSales: '4,500만',
      email: 'healthyunni@example.com',
      note: '마이크로지만 DM 응답 빠르고 비타민/이너뷰티 재구매율 높음',
      status: '협업가능'
    },
    {
      id: 'INF-05',
      name: '오늘의 주방 레시피',
      handle: 'today_kitchen_table',
      platform: 'Instagram',
      followers: '4.2만',
      tier: '미드 (1~5만)',
      category: '주방가전',
      avgSales: '2.1억',
      email: 'todaykitchen@example.com',
      note: '음식물처리기·냄비세트 릴스 조회수 평균 30만+',
      status: '핵심셀러'
    },
    {
      id: 'INF-06',
      name: '뷰티셀러 민지',
      handle: 'minji_glow_pick',
      platform: 'Instagram',
      followers: '1.9만',
      tier: '미드 (1~5만)',
      category: '뷰티/헤어',
      avgSales: '6,500만',
      email: 'minjiglow@example.com',
      note: '헤어·바디·세제 체험 후기 퀄리티 높음 · 답장 속도 매우 빠름',
      status: '협업가능'
    },
    {
      id: 'INF-07',
      name: '살림왕 5060 라이프',
      handle: 'sallim_5060_life',
      platform: 'YouTube/Insta',
      followers: '3.5만',
      tier: '미드 (1~5만)',
      category: '계절가전',
      avgSales: '1.8억',
      email: 'sallim5060@example.com',
      note: '5060 구매력 탄탄 · 탄소매트/온풍기/건강식품 초고전환',
      status: '협업가능'
    },
    {
      id: 'INF-08',
      name: '똑똑한 소비 연구소',
      handle: 'smart_pick_lab',
      platform: 'Instagram',
      followers: '7,200',
      tier: '마이크로 (3천~1만)',
      category: '생활/세제',
      avgSales: '3,800만',
      email: 'smartpick@example.com',
      note: '신규 급성장 셀러 · 좋은 상품 공급처 상시 찾는 중',
      status: '신규유망'
    }
  ],

  // 초기 파이프라인 데모 데이터 (캡틴이 바로 감을 잡고 수정/삭제 가능)
  initialDeals: [
    {
      id: 'DL-101',
      brand: '클라우드 베딩',
      product: '호텔식 알러지케어 구스필 차렵이불',
      influencer: '미니멀 하우스 룸 (@minimal_house_kr)',
      stage: '공구진행중',
      estSales: 150000000,
      marginRate: 15,
      openDate: '2026-12-01',
      memo: '오픈 1일차 6,200만 돌파 · 앵콜 요청 쇄도'
    },
    {
      id: 'DL-102',
      brand: '웜코지 리빙',
      product: '무전자파 카본 탄소매트 퀸',
      influencer: '살림왕 5060 라이프 (@sallim_5060_life)',
      stage: '일정확정',
      estSales: 80000000,
      marginRate: 15,
      openDate: '2026-12-05',
      memo: '샘플 만족 · 단독 최저가 139,000원 확정'
    },
    {
      id: 'DL-103',
      brand: '쉘퍼 키친',
      product: '고온 건조분쇄 음식물처리기 Pro',
      influencer: '오늘의 주방 레시피 (@today_kitchen_table)',
      stage: '샘플발송',
      estSales: 120000000,
      marginRate: 12,
      openDate: '2026-12-10',
      memo: '샘플 출고 완료 · 다음주 릴스 촬영 예정'
    }
  ],

  // ⭐ 메시지 자판기 핵심 템플릿 엔진
  generateBrandMessage(style, p) {
    const brand = p.brand || '[브랜드명]';
    const product = p.product || '[상품명]';
    const retail = p.retailPrice ? Number(p.retailPrice).toLocaleString() + '원' : '정가 대비';
    const group = p.groupPrice ? Number(p.groupPrice).toLocaleString() + '원' : '최저가';
    const margin = p.marginRate || '15';
    const sender = p.senderName || '브랜드링크 500 파트너';
    const phone = p.senderContact || '010-0000-0000';
    const category = p.category || '리빙/가전';
    const season = p.season || '이번 시즌';

    if (style === 'partner') {
      return `안녕하세요, ${brand} 담당자님!
인플루언서 공동구매 전문 매칭 플랫폼 [${sender}]입니다.

귀사의 '${product}' 제품이 최근 ${category} 분야에서 반응이 매우 좋아, 저희가 협업 중인 매출 검증 인플루언서(건당 3,000만~3억 매출) 라인업에 우선 제안드리고자 연락드렸습니다.

[제안 핵심 요약]
1. 진행 방식: 별도 광고비 0원 / 100% 성과형 공동구매 위탁 매칭
2. 희망 조건: 온라인 최저가(${group} 선) + 중개/셀러 수수료 협의(약 ${margin}%~)
3. 지원 요청: 상세페이지 원본 + 인플루언서 시연용 무상 샘플 1~2개

현재 ${season} 공구 일정을 바로 배정할 수 있는 ${category} 전문 셀러 3~5팀이 대기 중입니다.
공급 제안서(공구가/재고/정산 조건)만 회신 주시면, 즉시 매칭 가능한 인플루언서 리스트를 정리해 보내드리겠습니다.

감사합니다.
${sender} 드림 (${phone})`;
    }

    if (style === 'urgent') {
      return `[${season} 긴급 공구 매칭 제안] ${brand} 담당자님, 안녕하세요!

[${sender}]입니다. 지금 ${season} 시즌 수요가 급증하면서 저희 소속 ${category} 인플루언서분들이 '${product}' 같은 확실한 주력 상품을 급하게 찾고 있습니다.

다음 주~다다음 주 오픈 슬롯이 바로 비어 있어, 조건만 맞으면 48시간 내에 인플루언서 확정 및 샘플 발송까지 원스톱으로 진행 가능합니다.

• 타겟 상품: ${product} (정상가 ${retail} → 공구 희망가 ${group})
• 진행 강점: 초기 마케팅비 0원, 브랜드 검색량·리뷰 동시 상승 효과
• 요청 사항: 공구 가능 단가표 및 이번 주 샘플 출고 가능 여부

간단히 "진행 가능"이라고만 회신 주셔도 바로 전화/메일로 조건 맞춰드리겠습니다!
${sender} (${phone})`;
    }

    if (style === 'sample') {
      return `안녕하세요 ${brand} 마케팅/영업 담당자님, [${sender}]입니다.

저희가 운영 중인 인플루언서 공동구매 채널에서 '${product}' 제품을 테스트해보고 싶다는 셀러 요청이 들어와 정식으로 공동구매 협업을 문의드립니다.

인플루언서 시장에서는 "단독 최저가(${group})"와 "사은품/무료배송" 포인트 하나만 있어도 3일 만에 수천만 원 단위 매출이 터집니다.
브랜드 입장에서는 재고 소진과 동시에 인스타 릴스/스토리로 자연스러운 브랜딩까지 무료로 얻으실 수 있습니다.

혹시 아래 3가지만 회신 가능하실까요?
1) 공구 최저 공급가 및 수수료율(목표 ${margin}%)
2) 셀러 시연용 샘플 지원 가능 여부
3) 위탁 발송 및 CS 처리 프로세스

회신 기다리겠습니다. 감사합니다!
${sender} (${phone})`;
    }

    // followup
    return `안녕하세요, ${brand} 담당자님!
며칠 전 '${product}' 인플루언서 공동구매 매칭 건으로 연락드렸던 [${sender}]입니다.

바쁘셔서 놓치셨을까 봐 짧게 다시 인사드립니다 :)
현재 ${category} 주력 인플루언서 2팀이 ${season} 라인업을 최종 확정 중인데, '${product}' 제품이 핏이 가장 잘 맞아 마지막으로 한 번 더 여쭤봅니다.

광고비 부담 없이 판매된 만큼만 정산하는 구조이며, 조건 협의 후 바로 일정 잡아드릴 수 있습니다.
관심 있으시면 편하게 회신 부탁드립니다!

${sender} 드림 (${phone})`;
  },

  generateInfluencerMessage(style, p) {
    const infName = p.infName || '대표';
    const brand = p.brand || '[브랜드명]';
    const product = p.product || '[상품명]';
    const retail = p.retailPrice ? Number(p.retailPrice).toLocaleString() + '원' : '정가';
    const group = p.groupPrice ? Number(p.groupPrice).toLocaleString() + '원' : '초특가';
    const discount = (p.retailPrice && p.groupPrice && Number(p.retailPrice) > 0)
      ? Math.round((1 - Number(p.groupPrice) / Number(p.retailPrice)) * 100) + '%'
      : '역대급';
    const avgSales = p.avgSales || '수천만~억대';
    const hook = p.hook || '최근 공구 시장 전환율 최상위 검증 상품';
    const sender = p.senderName || '브랜드링크 500';
    const phone = p.senderContact || '010-0000-0000';

    if (style === 'hook3s') {
      return `${infName}님 안녕하세요! 평소 피드 너무 잘 보고 있는 [${sender}]입니다 😊

바쁘실 테니 딱 핵심만 10초 안에 말씀드릴게요!
지금 공구 시장에서 반응 터지고 있는 [${brand} - ${product}] 단독 최저가 조건을 확보해서 ${infName}님께 가장 먼저 제안드립니다.

🔥 왜 지금 팔아야 할까요?
• 시중가 ${retail} → 단독 공구가 ${group} (${discount} 할인!)
• 핵심 포인트: ${hook}
• 기존 셀러 평균 매출: ${avgSales}대 검증 완료

부담 전혀 없이 먼저 써보실 수 있게 **무료 샘플** 보내드릴게요!
"샘플 받아볼게요" 한 마디만 답장 주시면 주소 확인 후 오늘 바로 출고해 드리겠습니다 🙌

— ${sender} (${phone})`;
    }

    if (style === 'revenue') {
      return `안녕하세요 ${infName}님! 브랜드 공동구매 전문 매칭 [${sender}]입니다.

${infName}님 팔로워분들 성향과 100% 딱 맞는 고단가·고전환 상품이 나와서 정식 공구 제안드립니다.

📦 제안 상품: ${brand} [${product}]
💰 공구 조건: 정상가 ${retail} → 온라인 최저가 ${group} (${discount} OFF)
📈 검증 데이터: 유사 채널 기준 단일 공구 ${avgSales} 매출 기록
✨ 셀러 혜택: 업계 최고 수준 수수료 + 상세페이지/주문링크/CS 100% 본사 지원

${infName}님은 제품 써보시고 진솔한 후기 콘텐츠만 올려주시면 됩니다!
제안서와 무료 샘플 받아보실 의향 있으시면 편하게 답장 주세요 :)

${sender} 드림 (${phone})`;
    }

    if (style === 'exclusive') {
      return `${infName}님 안녕하세요! [${sender}] 매니저입니다 ✨

요즘 인스타에서 똑같은 제품 공구 너무 많아서 차별화 고민되시죠?
시중에 흔하지 않으면서 구매 전환이 압도적인 [${brand} ${product}]를 ${infName}님 단독 조건으로 준비했습니다.

✅ ${hook}
✅ 쿠팡/네이버보다 확실히 저렴한 ${group} 최저가 보장
✅ 100% 무상 샘플 체험 후 진행 여부 자유 결정 (진행 강요 X)

직접 만져보시면 "아 이건 무조건 팔리겠다" 바로 느끼실 거예요.
샘플 먼저 받아보시겠어요? 답장 주시면 바로 발송 도와드릴게요! 💌`;
    }

    // ops (진행/일정/정산)
    return `[${brand} × ${infName}님 공구 진행 안내]

안녕하세요 ${infName}님, [${sender}]입니다! 😊
확정된 [${product}] 공구 일정을 매끄럽게 진행하실 수 있도록 핵심 체크리스트 정리해 드립니다.

1. 공구 확정가: ${group} (시중 최저가 확인 완료 ✅)
2. 주문 링크 & 상세페이지: 본사 세팅 완료 (오픈 1시간 전 최종 점검)
3. 배송/CS 안내: 매일 오후 2시 마감 당일 출고 / CS 본사 전담 처리
4. 정산 안내: 공구 종료 후 영업일 기준 7일 이내 실시간 매출 리포트와 함께 정확히 정산

진행 중 필요하신 이미지·소구 포인트나 추가 이벤트 요청은 언제든 편하게 말씀해 주세요!
이번 공구 대박 매출 함께 만들어보겠습니다 🔥

— ${sender} (${phone})`;
  }
};
