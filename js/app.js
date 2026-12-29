document.addEventListener('DOMContentLoaded', function () {
    const pageScroll = createPortfolioSmoothScroll();
    /* =========================================================
       02. 질문 버튼 → Work 탭 바로 이동
       ========================================================= */

    function selectQuestion(button) {
        const category = button.dataset.question;
        if (!workPanels[category]) return;

        switchCategory(category);
        setActiveNav('#work');

        const tab = document.getElementById('tab-' + category);

        if (tab) {
            tab.focus({ preventScroll: true });
        }

        const work = document.getElementById('work');

        if (work) {
            pageScroll.scrollTo(work);
        }
    }

    /* =========================================================
       03. Work 데이터

       portrait: 세로 작업
       wide: 가로 작업

       description: 목록에 표시할 짧은 설명
       detailDescription: 모달에 표시할 긴 설명 (백틱 안에 작성)
       빈 상태이면 기존 description을 표시합니다.
       문단 사이에는 빈 줄을 넣으세요.
       글 안에 백틱을 사용할 때는 \`로, ${를 쓸 때는 \${로 적으세요.

       image: 목록 썸네일
       detailImages: 모달 상세 이미지
       ========================================================= */

    const workData = {
        branding: [
            {
                slug: 'liton',
                title: '컨템포러리 스킨케어 브랜드, LIT:ON',
                category: 'Brand Identity · Logo · Package · Detail Page',
                description: '하루가 끝나고, 내가 빛나는 시간.',                // 목록에 보일 짧은 감성 문구
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                scope: '',           // 예: 네이밍 · 로고 · 패키지 · 응용 디자인
                role: '기획 · 디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
                period: '14일',
                tools: 'Illustrator · Photoshop · Figma · ChatGPT',           // 사용 프로그램
                brandConcept: ``,    // 브랜드가 지향하는 가치 · 타깃 · 핵심 콘셉트
                identityNotes: ``,   // 로고 · 컬러 · 서체 · 응용 디자인의 전개
                layout: 'wide',
                // 썸네일: 지금은 빈 화면입니다. 완성되면 이미지 경로를 바꿔주세요.
                image: 'images/work/liton-hero-thumb.webp',
                // 브랜드 보드 · 상세페이지 두 개를 탭으로 나눠 보여줍니다. (상세페이지 탭은 860px 원래 폭으로 가운데 정렬)
                detailTabs: [
                    // 브랜드 보드 (1920×1080, 14장): 모달 전체 폭
                    { label: '브랜드 보드', images: [
                        'images/work/liton-board01.webp',
                        'images/work/liton-board02.webp',
                        'images/work/liton-board03.webp',
                        'images/work/liton-board04c.webp',
                        'images/work/liton-board05.webp',
                        'images/work/liton-board06.webp',
                        'images/work/liton-board07.webp',
                        'images/work/liton-board08.webp',
                        'images/work/liton-board09.webp',
                        'images/work/liton-board10.webp',
                        'images/work/liton-board11.webp',
                        'images/work/liton-board12.webp',
                        'images/work/liton-board13.webp',
                        'images/work/liton-board14.webp'
                    ] },
                    { label: '하이드로겔 마스크', narrow: true, images: [
                        'images/work/liton-dp1.webp',
                        'images/work/liton-dp2.mp4',
                        'images/work/liton-dp3b.webp',
                        'images/work/liton-dp4.mp4',
                        'images/work/liton-dp5.webp',
                        'images/work/liton-dp6.mp4',
                        'images/work/liton-dp7.mp4',
                        'images/work/liton-dp8b.webp',
                        'images/work/liton-dp9.webp',
                        'images/work/liton-dp10.webp'
                    ] },
                    { label: '나이트 세럼', narrow: true, images: [
                        'images/work/liton-sr1.webp',
                        'images/work/liton-sr2b.webp',
                        'images/work/liton-dp2.mp4',
                        'images/work/liton-sr4.webp',
                        'images/work/liton-sr5.mp4',
                        'images/work/liton-sr6b.webp',
                        'images/work/liton-sr7.webp'
                    ] }
                ],
                detailImages: ['images/work/liton-dp1.webp']
            },
            {
                title: '웰니스 라이프스타일 브랜드, 올리브베러',
                category: 'Rebranding · Logo · Package · Web',
                description: '나에게 필요한 웰니스를 찾다.',
                detailDescription: ``,
                format: 'Desktop 메인 페이지',
                role: '기획 · 디자인 / 개인 작업 100%',
                period: '14일',
                tools: 'Illustrator · Photoshop · Figma · ChatGPT',
                layout: 'wide',
                image: 'images/work/olivebetter-bag-thumb.webp',
                detailImages: [
                    // 브랜드 보드 12장 (파일 번호 순서)
                    'images/work/olivebetter-b01.webp',
                    'images/work/olivebetter-b02.webp',
                    'images/work/olivebetter-b03.webp',
                    'images/work/olivebetter-b04.webp',
                    'images/work/olivebetter-b05.webp',
                    'images/work/olivebetter-b06.webp',
                    'images/work/olivebetter-b07.webp',
                    'images/work/olivebetter-b08.webp',
                    'images/work/olivebetter-b09.webp',
                    'images/work/olivebetter-b10.webp',
                    'images/work/olivebetter-b11.webp',
                    'images/work/olivebetter-b12.webp'
                ],
                projectUrl: ''
            },
            {
                slug: 'fold',
                title: '페이스트리 하우스, fold',
                category: 'Brand Identity · Logo',
                description: '겹겹이 쌓이는 일상의 온기.',
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                // 이 브랜드의 모달에 표시할 내용을 입력하세요.
                scope: '네이밍 · 로고',           // 예: 네이밍 · 로고 · 패키지 · 응용 디자인
                role: '기획 · 디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
                period: '8일',
                tools: 'Illustrator · Photoshop · Figma · ChatGPT',           // 사용 프로그램
                brandConcept: ``,    // 브랜드가 지향하는 가치 · 타깃 · 핵심 콘셉트
                identityNotes: ``,   // 로고 · 컬러 · 서체 · 응용 디자인의 전개
                layout: 'wide',
                image: 'images/work/fold-exterior-thumb.webp',
                detailImages: [
                    'images/work/fold-board.webp'
                ]
            },
            {
                slug: 'burgerclub',
                title: '수제버거 브랜드, BURGERCLUB',
                category: 'Brand Identity · Package',
                description: '편하게, 맛있게, 마음껏.',
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                // 이 브랜드의 모달에 표시할 내용을 입력하세요.
                scope: '네이밍 · 로고 · 패키지 · 응용 디자인',           // 예: 네이밍 · 로고 · 패키지 · 응용 디자인
                role: '기획 · 디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
                period: '10일',
                tools: 'Illustrator · Photoshop · Figma · ChatGPT',           // 사용 프로그램
                brandConcept: ``,    // 브랜드가 지향하는 가치 · 타깃 · 핵심 콘셉트
                identityNotes: ``,   // 로고 · 컬러 · 서체 · 응용 디자인의 전개
                layout: 'wide',
                image: 'images/work/burgerclub-thumb.webp',
                detailImages: [
                    'images/work/burgerclub.webp'
                ]
            }
        ],

        graphic: [
            {
            title: 'YENA [LOVE CATCHER] 앨범 커버 디자인',
            category: 'Album Cover',
            description: '사랑을 잡아채는 순간, Catch! catch!',
            detailDescription: `YENA의 5번째 미니앨범 [LOVE CATCHER]를 가정해 디자인한 비공식 팬메이드 앨범 커버입니다. (비상업적 개인 작업)`,
            format: '3000 × 3000 px / CD 패키지 · 스트리밍 커버',
            role: '기획 · 디자인 · 레터링 / 개인 작업 100%',
            period: '4시간',
            tools: 'Photoshop',
            designIntent: `타이틀 'Catch! catch!'의 장난스럽고 사랑스러운 에너지를 한눈에 전달하는 데 집중했습니다.
                손가락 사이로 시선을 마주치는 클로즈업 사진을 중심에 두고, 타이틀이 얼굴 위를 가로지르도록 배치해
                '마음을 붙잡는 순간'을 시각적으로 표현했습니다.`,
            designApproach: `첫 'Catch!'는 흐르는 필기체로, 두 번째 'catch!'는 별 장식을 넣은 버블 글자로 만들어 리듬감과 대비를 주었습니다.
                레터링에는 크롬처럼 반짝이는 질감과 핑크 그림자를 더해 사진의 핑크 톤과 어울리게 했고,
                전체에 필름 노이즈를 입혀 Y2K 감성을 살렸습니다. 앨범 정보는 얇은 산세리프로 작게 정리해 레터링이 돋보이도록 했습니다.`,
            layout: 'portrait',
            image: 'images/work/yena-album-cd-thumb.webp',
            detailImages: [
                'images/work/yena-album-cd-thumb.webp',
                'images/work/yena-album-cover.webp',
                'images/work/yena-album-phone.jpg'
            ]
        },
            {
            title: '덕진공원의 밤 홍보포스터',
            category: 'Poster',
            description: '달빛이 연못에 내려앉는 시간.',
            // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
            detailDescription: ``,
            // 이 작업의 모달에 표시할 내용을 입력하세요.
            format: 'A3',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
            role: '기획 · 디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
            period: '5시간',
            tools: 'Illustrator · Photoshop',           // 사용 프로그램
            designIntent: `전주를 찾는 관광객과 시민들에게 덕진공원의 밤이 주는 낭만적인 매력을 각인시키고자 했습니다.
                설명적인 텍스트를 과감히 덜어내고 시적인 카피('달빛이 연못에 내려앉는 시간')와 몽환적인 비주얼을 결합하여,
                보는 이가 연화정도서관을 거닐며 밤 산책을 상상하고 직접 방문하고 싶도록 유도하는 데 목적을 두었습니다.

`,    // 작업의 목적 · 대상 · 전달할 메시지
            designApproach: `압도적인 크기의 보랏빛 슈퍼문과 대비감이 뚜렷한 연화정도서관을 배치해 초현실적이고 몽환적인 공간감을 연출했습니다.
                어두운 밤하늘 배경 위에 따뜻한 크림 옐로우 톤의 타이틀과 은은한 그림자를 더해 가독성과 입체감을 높였으며,
                심플한 화이트 단색 심볼 로고('VISIT JEONJU')를 우측 상단에 정렬하여 아트 포스터로서의 세련된 균형을 완성했습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
            layout: 'portrait',
            image: 'images/work/deokjin-poster1-thumb.webp',
            detailImages: [
                'images/work/deokjin-poster1-thumb.webp',
                'images/work/deokjin-poster3.webp',
                'images/work/deokjin-poster2.webp',

            ]
        },
            {
            title: '청년창업지원사업 안내포스터',
            category: 'Poster',
            description: '청년의 시작을 그리다.',
            // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
            detailDescription: ``,
            // 이 작업의 모달에 표시할 내용을 입력하세요.
            format: 'A3',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
            role: '기획 · 디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
            period: '3시간',
            tools: 'Illustrator',           // 사용 프로그램
            designIntent: `청년층을 대상으로 하는 홍보물인 만큼 
                성장과 시작을 상징하는 초록색 컬러를 
                메인으로 사용하였습니다.

`,    // 작업의 목적 · 대상 · 전달할 메시지
            designApproach: `공공기관 홍보물의 기본적인 정보 전달 구조는 
                유지하면서도 활기찬 청년을 보여주는 일러스트 요소를
                활용하여 친근하고 적극적인 분위기를 표현했습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
            layout: 'portrait',
            image: 'images/work/youth-startup-mockup-thumb.webp',
            detailImages: [
                'images/work/youth-startup-mockup.webp',
                'images/work/youth-startup-poster1.jpg',
                'images/work/youth-startup-poster2.jpg'
            ]
        },
            {
            title: '스타벅스 3단 리플렛',
            category: 'Leaflet',
            description: '스타벅스와 함께 특별한 순간을.',
            // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
            detailDescription: ``,
            // 이 작업의 모달에 표시할 내용을 입력하세요.
            format: 'A4',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
            role: '디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
            period: '2일',
            tools: 'Illustrator · Photoshop · ChatGPT',           // 사용 프로그램
            designIntent: `외지에서는 실제 스타벅스의 UI를 첨부하여 사용자가 직접 화면을 따라 딜리버스 서비스를 접수할 수 있도록 유도했습니다.

`,    // 작업의 목적 · 대상 · 전달할 메시지
            designApproach: `내지에서는 많은 정보량을 압축하여 한눈에 이해할 수 있도록 메뉴를 아이콘으로 만들어 디자인했습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
            layout: 'wide',
            image: 'images/work/starbucks-leaflet1-thumb.webp',
            detailImages: [
                'images/work/starbucks-leaflet5.jpg',
                'images/work/starbucks-leaflet1.jpg',
                'images/work/starbucks-leaflet2.jpg',
                'images/work/starbucks-leaflet3.jpg',
                'images/work/starbucks-leaflet4.jpg',
            ]
        },
            {
            title: '공기업 취업특강 안내포스터 리디자인',
            category: 'Poster',
            description: '이제는 취업하세요!',
            // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
            detailDescription: ``,
            // 이 작업의 모달에 표시할 내용을 입력하세요.
            format: 'A3',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
            role: '디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
            period: '1일',
            tools: 'Illustrator',           // 사용 프로그램
            designIntent: `리디자인에서는 제목의 '업'을 'UP'으로 
                치환한 타이틀을 가장 먼저 보이도록 배치하여 
                특강 참여가 참여자를 긍정적인 방향으로 
                이끌어줄 수 있다는 느낌을 주도록 하였습니다.

`,    // 작업의 목적 · 대상 · 전달할 메시지
            designApproach: `레드 계열의 컬러를 사용하여
                가독성에 부담을 준다고 판단하여
                블루 계열의 컬러를 사용함으로써
                이를 개선하였습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
            layout: 'portrait',
            image: 'images/work/job-lecture-mockup-thumb.webp',
            detailImages: [
                'images/work/job-lecture-mockup.webp',
                'images/work/job-lecture-before-after.webp',
                'images/work/job-lecture-poster1.jpg'
            ]
        }
        ],

        contents: [
            {
                title: 'IOPE 맨즈 웹사이트 & 상세페이지 리디자인 프로젝트',
                category: 'Web · Detail Page',
                description: '남자의 스킨케어, 하나로 완성되는 자신감.',
                detailDescription: ``,
                format: '1920 * 5390 px / 860 * 16775 px',
                role: '디자인 / 개인 작업 100%',
                period: '6일',
                tools: 'Figma · ChatGPT',
                designIntent: `간편하면서도 효과적인 피부 관리를 원하는 사용자를 위해 ‘하나로 충분한 스킨케어’라는 메시지를 시각적으로 전달하고자 했습니다.
                딥 네이비와 화이트를 중심으로 정제된 브랜드 이미지를 표현하고, 제품 이미지와 핵심 정보를 명확하게 제시해 제품에 대한 관심이 구매 및 탐색으로 이어지도록 설계했습니다.
                또한, 상세페이지에서는 여러 단계의 스킨케어를 한 번에 끝내고 싶은 남성 사용자를 위해, 아이오페 맨 프로 레티놀 올인원의 기능과 사용법을 한 페이지에 담았습니다.
                ‘사용 7일 후’를 기준으로 피부 개선 항목과 사용자 만족도를 구분해, 구매 전 궁금한 효과를 쉽게 찾아볼 수 있도록 기획했습니다.`,
                designApproach: `메인 배너는 딥 네이비 배경과 스톤 질감의 받침으로 제품의 존재감을 강조하고, 좌측 카피와 우측 제품 이미지로 시선을 분리했습니다.
                제품 라인업은 일정한 그리드로 정렬해 비교가 쉽도록 구성했으며, 주력 제품 영역은 연출 이미지와 효능 수치를 함께 배치해 정보의 주목도를 높였습니다.
                넓은 여백과 블루 포인트 컬러로 시각적 일관성을 유지하고, 브랜드 배너와 높낮이를 달리한 리뷰 카드로 화면에 리듬을 더했습니다.
                하단에는 기프트 이미지를 활용한 이벤트 영역을 배치해 구매 혜택을 안내했습니다.
                또한, 상세페이지에서는 블랙과 화이트를 중심으로 섹션 제목을 검은 띠에 통일하고, 연초록을 포인트 컬러로 피부 개선 부위와 리뷰의 핵심 문구를 짚는 데 사용했습니다.
                7일 후 개선 항목은 모델의 눈가와 볼 위에 표시하고, 4주 후 만족도는 가로 막대로 구성해 항목별 응답 비율을 비교할 수 있도록 했습니다.
                정보가 이어지는 구간 사이에는 제품 사진을 에디토리얼 무드로 배치하고, 주요 기능과 성분은 아이콘과 도식으로 시각화했습니다.
                하단에는 제형의 질감과 손등에 덜어낸 모습을 차례로 보여주어 제품을 어떻게 사용할지 떠올릴 수 있도록 했습니다.`,
                layout: 'wide',
                image: 'images/work/iope-web1-thumb.webp',
                detailImages: ['images/work/iope-web1-thumb.webp', 'images/work/iope-web2.webp', 'images/work/iope-detail2.jpg'],
                // 웹사이트와 상세페이지를 탭으로 나눠 보여줍니다.
                detailTabs: [
                    { label: '웹사이트', images: ['images/work/iope-web1-thumb.webp', 'images/work/iope-web2.webp'] },
                    { label: '상세페이지', images: ['images/work/iope-detail2.jpg'] }
                ],
                projectUrl: ''
            },
            {
                title: 'CHERIE 코스메틱 웹사이트 메인배너 디자인',
                category: 'Web Banner',
                description: '당신의 무드를 말하는 단 하나의 컬러.',
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                // 이 작업의 모달에 표시할 내용을 입력하세요.
                format: '1280 * 720px',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
                role: '디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
                period: '2시간',
                tools: 'Illustrator · Photoshop',           // 사용 프로그램
                designIntent: `색조 제품을 선택할 때 확인하는 발색과 광택을 
                첫 화면에서 함께 보여주고자 했습니다.
                입술을 크게 드러낸 모델 이미지에 틴트 용기와 제형을 연결하여 
                제품의 사용 모습과 실제 형태를 한 화면에서 확인하도록 구성했습니다.

`,    // 작업의 목적 · 대상 · 전달할 메시지
                designApproach: `립 컬러에서 가져온 버건디와 브라운을 화면 전반에 적용하고, 
                왼쪽 배경의 명도를 낮춰 카피 영역을 확보했습니다. 
                굵은 산세리프 제목에 가는 필기체를 겹쳐 형태의 대비를 주었으며 
                제목 아래에 설명과 컬렉션 이동 버튼을 배치해 읽는 순서를 정리했습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
                layout: 'portrait',
                image: 'images/work/cherie-banner1-thumb.webp',
                detailImages: [
                    'images/work/cherie-banner1-thumb.webp',
                    'images/work/cherie-banner2-jpg.jpg'
                ]
            },
            {
            title: '민생회복소비쿠폰 카드뉴스',
            category: 'Card News',
            description: '일상에 닿는 정책의 언어.',
            // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
            detailDescription: ``,
            // 이 작업의 모달에 표시할 내용을 입력하세요.
            format: '1080 * 1080 px',          // 예: A3 포스터 / 3단 리플렛 / SNS 카드뉴스
            role: '디자인 / 개인 작업 100%',            // 담당 역할 · 기여도
            period: '2일',
            tools: 'Illustrator',           // 사용 프로그램
            designIntent: `복잡한 정책 정보를 한눈에 파악할 수 있도록
                페이지의 내용마다 컬러를 다르게 사용하였습니다.
                중요한 내용은 레드 컬러와 크기 대비를 통해
                자연스럽게 강조했습니다.
`,    // 작업의 목적 · 대상 · 전달할 메시지
            designApproach: `첫 페이지에서 시선을 유도하기 위해
                큰 사이즈의 타이포그래피를 적용하였습니다.
                신청을 유도하고, 정보를 직관적으로 인지할 수 있도록
                일러스트 요소를 활용했습니다.`,  // 컬러 · 서체 · 이미지 · 레이아웃의 표현 의도
            layout: 'portrait',
            image: 'images/work/coupon-cardnews7-thumb.webp',
            detailImages: [
                'images/work/coupon-cardnews7.jpg',
                'images/work/coupon-cardnews8.jpg',
                'images/work/coupon-cardnews1-jpg.jpg',
                'images/work/coupon-cardnews2-jpg.jpg',
                'images/work/coupon-cardnews3-jpg.jpg',
                'images/work/coupon-cardnews4-jpg.jpg',
                'images/work/coupon-cardnews5-jpg.jpg',
                'images/work/coupon-cardnews6-jpg.jpg'

            ]
        },
            {
                title: 'G-MARKET 2D 30s 모션그래픽',
                category: 'Motion Graphics',
                description: '검색부터 선택까지, 쇼핑의 흐름을 담은 2D 모션그래픽',
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                // 영상 모달 설명: 따옴표/백틱 안에 작업별 내용을 입력하세요.
                duration: '00:30',                  // 예: '00:30'
                role: '기획 · 디자인 · 편집 / 개인 작업 100%',                      // 예: '기획 · 디자인 · 편집 / 개인 작업 100%'
                period: '7일',
                tools: 'Illustrator · After Effects · ChatGPT',                     // 예: 'After Effects · Premiere Pro'
                productionNotes: `온라인 쇼핑 플랫폼 G마켓을 주제로, 검색부터 상품을 발견하고 선택해 장바구니에 담는 과정을
                하나의 흐름으로 구성한 30초 모션그래픽 광고 영상을 제작했습니다.

                전체 영상은 SEARCH → FIND → CHOOSE → ADD의 쇼핑 경험을 중심으로 전개했으며,
                검색창에 키워드를 직접 입력하고 삭제하는 타이핑 모션, 상품 카드의 이동과 회전, 아이콘 및
                타이포그래피 전환 등 다양한 2D 모션을 활용해 짧은 러닝타임 안에서도 화면의 리듬이 끊기지
                않도록 구성했습니다.
                
                특히 ‘사람과 상품을 잇는, 취향과 브랜드를 잇는’이라는 메시지를 중심으로 ‘잇는’이라는 키워드가
                자연스럽게 연결되도록 연출하고, 검색과 선택이라는 익숙한 쇼핑 행동을 직관적인 그래픽으로
                시각화했습니다.
                
                G마켓의 브랜드 컬러와 쇼핑 UI에서 연상되는 그래픽 요소를 적극적으로 활용하되,
                실제 웹 화면을 그대로 재현하기보다는 광고 영상에 적합한 타이포그래피와 카드형 레이아웃으로
                재구성했습니다.

                빠르고 경쾌한 온라인 쇼핑 경험을 표현하는 데 중점을 두었습니다.`,           // 기획 의도와 제작 과정을 여러 문단으로 입력
                projectUrl: '',                // 상세 페이지가 있으면 주소 입력

                layout: 'wide',
                image: 'images/work/gmarket1-thumb.webp',

                // YouTube 공유 주소의 영상 ID
                youtubeId: 'F6jmoRrXnYE',

                detailImages: [
                    'images/work/gmarket2.jpg'
                ]
            },
            {
                title: '한국수목원정원관리원 공모전 생성형 AI 활용 (숏폼 부문)',
                category: 'AI Short-form',
                description: '한국수목원정원관리원의 역할을 캐릭터로 풀어낸 생성형 AI 숏폼',
                // 아래 백틱 사이에 이 작업의 긴 설명을 적어주세요.
                detailDescription: ``,
                // 영상 모달 설명: 따옴표/백틱 안에 작업별 내용을 입력하세요.
                duration: '00:15',                  // 예: '00:30'
                role: '기획 · 디자인 · 편집 / 개인 작업 100%',                      // 예: '기획 · 디자인 · 편집 / 개인 작업 100%'
                period: '3일',
                tools: 'ChatGPT · Google Flow',                     // 예: 'After Effects · Premiere Pro'
                productionNotes: `한국수목원정원관리원의 핵심 업무를 친근하게 전달하기 위해
                산림생태계 관리, 식물 증식 및 복원, 곤충 관리, 희귀·자생식물 보전, 시설물 관리를
                각각 하나의 캐릭터로 의인화하여 세계관을 구성했습니다.

                자연을 소재로 한 캐릭터의 형태와 색감, 의상, 표정 등을 통일해
                각기 다른 역할을 지니면서도 하나의 시리즈처럼 보이도록 디자인했습니다.

                AI 이미지 생성 과정에서는 캐릭터의 외형과 배경 스타일이 장면마다 달라지지 않도록
                프롬프트를 반복적으로 수정하며 일관성을 높였습니다.

                또한 영상으로 확장했을 때 장면이 자연스럽게 연결될 수 있도록
                카메라 구도와 빛의 방향, 시간대와 장면 전환까지 함께 고려해
                수목원의 다양한 역할과 자연 보전의 이야기가 하나의 흐름으로 이어지도록 구성했습니다.`,           // 기획 의도와 제작 과정을 여러 문단으로 입력
                projectUrl: '',                // 상세 페이지가 있으면 주소 입력

                layout: 'wide',
                image: 'images/work/kna-shortform1-thumb.webp',

                // ★ 여기 수정: 실제 영상 파일 경로로 변경
                youtubeId: '51oUgEjIf9U',
                videoPortrait: true, // 모달 미리보기: 9:16 세로형, 수목원 영상과 동일한 높이

                detailImages: [
                    'images/work/kna-shortform1.jpg',
                    'images/work/kna-shortform2.jpg',
                    'images/work/kna-shortform3.jpg',
                    'images/work/kna-shortform4.jpg',
                    'images/work/kna-shortform5.jpg',
                    'images/work/kna-shortform6.jpg'
                ]
            },
        ],

        // Artwork: 개인 취향의 아트워크 자리입니다. 비어 있으면 Work의 Artwork 탭이 자동으로 숨겨집니다.
        // 채울 때는 아래 예시의 // 를 지우고 내용을 바꾸세요. (정보칸 없이 이미지와 한 줄 코멘트만 보여요)
        artwork: [
            // 예시 자리: 실제 작품이 생기면 이 항목을 바꾸거나 지우세요.
            {
                title: '준비 중인 아트워크',
                category: 'Personal Artwork',
                description: '곧 채워질 자리예요.',
                layout: 'portrait',
                image: 'images/work/artwork-placeholder.webp',
                detailImages: ['images/work/artwork-placeholder.webp']
            },
            // {
            //     title: '작품 제목',
            //     category: 'Personal Artwork',
            //     description: '한 줄 코멘트',
            //     layout: 'portrait',            // 세로 카드: 'portrait' / 가로 카드: 'wide'
            //     image: 'images/work/artwork1.webp',
            //     detailImages: ['images/work/artwork1.webp']
            // },
        ]
    };

    // 이미지 비율(세로/가로): 목록이 잘리지 않도록 자리를 미리 잡는 데 씁니다. 새 이미지는 없어도 동작합니다.
    const RATIO = {
        'images/work/liton-board01.webp': 0.5625,
        'images/work/liton-board02.webp': 0.5625,
        'images/work/liton-board03.webp': 0.5625,
        'images/work/liton-board04c.webp': 0.5625,
        'images/work/liton-board05.webp': 0.5625,
        'images/work/liton-board06.webp': 0.5625,
        'images/work/liton-board07.webp': 0.5625,
        'images/work/liton-board08.webp': 0.5625,
        'images/work/liton-board09.webp': 0.5625,
        'images/work/liton-board10.webp': 0.5625,
        'images/work/liton-board11.webp': 0.5625,
        'images/work/liton-board12.webp': 0.5625,
        'images/work/liton-board13.webp': 0.5625,
        'images/work/liton-board14.webp': 0.5625,
        'images/work/artwork-placeholder.webp': 1.25,
        'images/work/liton-sr1.webp': 3.9547,
        'images/work/liton-sr2b.webp': 4.3477,
        'images/work/liton-sr4.webp': 3.7349,
        'images/work/liton-sr5.mp4': 1.6140,
        'images/work/liton-sr6b.webp': 3.5837,
        'images/work/liton-sr7.webp': 5.0302,

        'images/work/liton-dp1.webp': 6.9988,
        'images/work/liton-dp2.mp4': 1.0140,
        'images/work/liton-dp3b.webp': 1.4000,
        'images/work/liton-dp4.mp4': 1.8791,
        'images/work/liton-dp5.webp': 1.1895,
        'images/work/liton-dp6.mp4': 2.3907,
        'images/work/liton-dp7.mp4': 1.3767,
        'images/work/liton-dp8b.webp': 4.6849,
        'images/work/liton-dp9.webp': 4.4140,
        'images/work/liton-dp10.webp': 2.6651,
 "images/work/liton-wide-thumb.webp": 0.6669, "images/work/liton-hero-thumb.webp": 0.6669, "images/work/olivebetter-b01.webp": 0.5625, "images/work/olivebetter-b02.webp": 0.5625, "images/work/olivebetter-b03.webp": 0.5625, "images/work/olivebetter-b04.webp": 0.5625, "images/work/olivebetter-b05.webp": 0.5625, "images/work/olivebetter-b06.webp": 0.5625, "images/work/olivebetter-b07.webp": 0.5625, "images/work/olivebetter-b08.webp": 0.5625, "images/work/olivebetter-b09.webp": 0.5625, "images/work/olivebetter-b10.webp": 1.0419, "images/work/olivebetter-b11.webp": 2.6069, "images/work/olivebetter-b12.webp": 0.5625, "images/work/olivebetter-board1b.webp": 1.1225, "images/work/fold-board.webp": 3.3756, "images/work/olivebetter-board1.jpg": 1.6838, "images/work/olivebetter-board2.webp": 2.8125, "images/work/olivebetter-board3.webp": 2.1656, "images/work/olivebetter-board4.webp": 2.43, "images/work/olivebetter-board5.jpg": 0.5625, "images/work/liton-poster.webp": 1.4, "images/work/olivebetter-bag-thumb.webp": 0.6664, "images/work/liton-thumb.webp": 0.6664, "images/work/fold-exterior-thumb.webp": 0.6664, "images/work/job-lecture-before-after.webp": 0.75, "images/work/job-lecture-mockup-thumb.webp": 1.3333, "images/work/job-lecture-mockup.webp": 1.3333, "images/work/youth-startup-mockup-thumb.webp": 1.3333, "images/work/youth-startup-mockup.webp": 1.3333, "images/work/yena-album-cd-thumb.webp": 1.3333, "images/work/yena-album-cover.webp": 1.0, "images/work/yena-album-phone.jpg": 1.3333, "images/work/burgerclub-thumb.webp": 0.75, "images/work/burgerclub.webp": 4.915, "images/work/cherie-banner1-thumb.webp": 0.6664, "images/work/cherie-banner2-jpg.jpg": 0.5625, "images/work/coupon-cardnews1-jpg.jpg": 1.0, "images/work/coupon-cardnews2-jpg.jpg": 1.0, "images/work/coupon-cardnews3-jpg.jpg": 1.0, "images/work/coupon-cardnews4-jpg.jpg": 1.0, "images/work/coupon-cardnews5-jpg.jpg": 1.0, "images/work/coupon-cardnews6-jpg.jpg": 1.0, "images/work/coupon-cardnews7-thumb.webp": 1.2488, "images/work/coupon-cardnews7.jpg": 1.2488, "images/work/coupon-cardnews8.jpg": 0.6613, "images/work/deokjin-poster1-thumb.webp": 1.25, "images/work/deokjin-poster2.webp": 1.25, "images/work/deokjin-poster3.webp": 1.4144, "images/work/fold-thumb.webp": 0.7078, "images/work/fold.jpg": 3.9381, "images/work/gmarket1-thumb.webp": 0.6664, "images/work/gmarket2.jpg": 0.5625, "images/work/iope-detail2.jpg": 19.5058, "images/work/iope-web1-thumb.webp": 0.75, "images/work/iope-web2.webp": 2.8075, "images/work/job-lecture-poster1.jpg": 1.4137, "images/work/job-lecture-poster2.jpg": 0.6667, "images/work/job-lecture-poster3-thumb.webp": 1.25, "images/work/kna-shortform1-thumb.webp": 1.7737, "images/work/kna-shortform1.jpg": 1.7737, "images/work/kna-shortform2.jpg": 1.7655, "images/work/kna-shortform3.jpg": 1.7696, "images/work/kna-shortform4.jpg": 1.7806, "images/work/kna-shortform5.jpg": 1.7788, "images/work/kna-shortform6.jpg": 1.7806, "images/work/olivebetter-web1-thumb.webp": 0.6664, "images/work/olivebetter-web2.jpg": 2.92, "images/work/starbucks-leaflet1-thumb.webp": 0.8, "images/work/starbucks-leaflet1.jpg": 0.8, "images/work/starbucks-leaflet2.jpg": 0.8006, "images/work/starbucks-leaflet3.jpg": 0.7101, "images/work/starbucks-leaflet4.jpg": 0.7109, "images/work/starbucks-leaflet5.jpg": 0.6667, "images/work/youth-startup-poster1.jpg": 1.4119, "images/work/youth-startup-poster2.jpg": 0.6667, "images/work/youth-startup-poster3-thumb.webp": 1.25 };

    // 상세 페이지도 같은 데이터를 사용합니다. 설명과 이미지는 workData에서 수정하세요.
    if (document.body.dataset.page === 'branding-detail') {
        document.dispatchEvent(new CustomEvent('branding:ready', {
            detail: workData.branding
        }));
        return;
    }

    // 유튜브 영상은 모달 대신 새 탭에서 재생합니다.
    function youtubeWatchUrl(project) {
        const id = project && project.youtubeId;
        return /^[A-Za-z0-9_-]{11}$/.test(id || '')
            ? 'https://www.youtube.com/watch?v=' + id : '';
    }


    /* =========================================================
       04. 공통 / 모션 설정
       ========================================================= */

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const HAS_GSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
    const MOTION = HAS_GSAP && !reducedMotion.matches;
    const EASE = 'power3.out';
    if (HAS_GSAP) gsap.registerPlugin(ScrollTrigger);

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function paragraphs(text) {
        return String(text || '').split(/\n\s*\n/).map(function (p) {
            return p.replace(/\s*\n\s*/g, ' ').trim();
        }).filter(Boolean);
    }

    /* =========================================================
       05. Work 목록: 가로 슬라이드 (Swiper)
       ========================================================= */

    const CATS = { branding: 'Branding', graphic: 'Graphic', contents: 'Contents', artwork: 'Artwork' };
    const workTabs = document.querySelectorAll('.work-tabs button');
    const workPanels = {
        branding: document.getElementById('panel-branding'),
        graphic: document.getElementById('panel-graphic'),
        contents: document.getElementById('panel-contents'),
        artwork: document.getElementById('panel-artwork')
    };

    // 상세 페이지 이전/다음 이동을 위해 전체 작업을 한 줄로 모읍니다.
    const allWorks = [];
    Object.keys(CATS).forEach(function (cat) {
        (workData[cat] || []).forEach(function (w, i) {
            allWorks.push(Object.assign({ _cat: cat, _index: i }, w));
        });
    });
    document.querySelectorAll('[data-work-total]').forEach(function (el) {
        el.textContent = String(allWorks.length).padStart(2, '0');
    });

    const workSwipers = {};

    function renderProjects(category) {
        const panel = workPanels[category];
        if (!panel) return;

        if (workSwipers[category]) {
            workSwipers[category].destroy(true, true);
            delete workSwipers[category];
        }

        const projects = workData[category] || [];

        panel.classList.remove('work-grid--mixed');
        panel.classList.add('work-grid--carousel');

        if (!projects.length) {
            panel.replaceChildren();
            const empty = document.createElement('p');
            empty.className = 'work-empty';
            empty.textContent = '등록된 작업이 없습니다.';
            panel.appendChild(empty);
            return;
        }

        panel.innerHTML = `
            <div class="swiper work-swiper" aria-label="${category} 작업물 갤러리">
                <div class="swiper-wrapper"></div>
            </div>
            <div class="work-carousel-controls">
                <span class="work-carousel-hint">
                    드래그하거나 화살표로 넘겨보세요
                </span>
                <div class="work-carousel-navigation">
                    <span
                        class="work-carousel-count"
                        aria-live="polite"
                        aria-atomic="true"
                    ></span>
                    <button
                        type="button"
                        class="work-carousel-prev"
                        aria-label="이전 작업물"
                    >←</button>
                    <button
                        type="button"
                        class="work-carousel-next"
                        aria-label="다음 작업물"
                    >→</button>
                </div>
            </div>
        `;

        const wrapper = panel.querySelector('.swiper-wrapper');

        const entries = projects.map(function (project, index) {
            return {
                project: project,
                index: index
            };
        });

        // workData에 작성한 순서를 그대로 유지합니다.

        entries.forEach(function (entry) {
            const project = entry.project;
            const layout =
                project.layout === 'wide' ? 'wide' : 'portrait';

            const card = document.createElement('article');

            card.className =
                'swiper-slide work-card work-card--' + layout;

            card.dataset.category = category;
            card.dataset.index = entry.index;

            card.innerHTML = `
                <button
                    type="button"
                    class="work-card-button"
                    aria-label="${project.title} 프로젝트 보기"
                >
                    <div class="work-card-image">
                        <img
                            src="${project.image}"
                            alt="${project.title}"
                            loading="lazy"
                        >
                    </div>
                    <div class="work-card-info">
                        <span class="work-card-category">
                            ${project.category}
                        </span>
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                    </div>
                </button>
            `;

            wrapper.appendChild(card);
        });

        bindProjectCards(panel);

        panel.querySelector('.work-carousel-count').textContent =
            (projects.length ? '01' : '00') + ' / ' +
            String(projects.length).padStart(2, '0');
    }

    function activateWorkSwiper(category) {
        const panel = workPanels[category];

        if (
            !panel ||
            panel.hidden ||
            typeof Swiper === 'undefined'
        ) {
            return;
        }

        Object.values(workSwipers).forEach(function (swiper) {
            if (swiper.keyboard) swiper.keyboard.disable();
        });

        // 빈 카테고리는 Swiper를 만들지 않습니다.
        if (!(workData[category] || []).length) return;

        if (!workSwipers[category]) {
            workSwipers[category] = new Swiper(
                panel.querySelector('.work-swiper'),
                {
                    slidesPerView: 'auto',
                    spaceBetween: 24,
                    speed: reducedMotion.matches ? 0 : 500,
                    rewind: true,
                    grabCursor: true,
                    watchOverflow: true,
                    preventClicks: true,
                    preventClicksPropagation: true,
                    navigation: {
                        prevEl: panel.querySelector('.work-carousel-prev'),
                        nextEl: panel.querySelector('.work-carousel-next')
                    },
                    keyboard: {
                        enabled: true,
                        onlyInViewport: true
                    },
                    // 트랙패드 두 손가락 가로 스와이프(또는 가로 휠)로 넘기기.
                    // 위아래 스크롤은 그대로 페이지를 내립니다.
                    mousewheel: {
                        forceToAxis: true,
                        sensitivity: 1,
                        thresholdDelta: 12,
                        thresholdTime: 350
                    },
                    a11y: {
                        enabled: true,
                        prevSlideMessage: '이전 작업물',
                        nextSlideMessage: '다음 작업물'
                    },
                    on: {
                        init: updateCount,
                        slideChange: updateCount,
                        resize: updateCount
                    }
                }
            );
        }

        workSwipers[category].update();

        if (workSwipers[category].keyboard) {
            workSwipers[category].keyboard.enable();
        }

        function updateCount(swiper) {
            panel.querySelector('.work-carousel-count').textContent =
                String(swiper.realIndex + 1).padStart(2, '0') + ' / ' +
                String(workData[category].length).padStart(2, '0');
        }

        updateCount(workSwipers[category]);

        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    }

    /* =========================================================
       06. 프로젝트 카드 클릭
       ========================================================= */

    function bindProjectCards(panel) {
        panel.querySelectorAll('.work-card').forEach(function (card) {
            const button = card.querySelector('.work-card-button');
            if (!button) return;

            button.addEventListener('click', function (event) {
                const swiper = workSwipers[card.dataset.category];

                if (swiper && !swiper.allowClick) {
                    event.preventDefault();
                    return;
                }

                openProjectModal(allWorks.findIndex(function (w) {
                    return w._cat === card.dataset.category && w._index === Number(card.dataset.index);
                }));
            });
        });
    }

    /* =========================================================
       06. 카테고리 전환
       ========================================================= */

    let currentCat = null;

    function revealIn(panel) {
        const items = panel.querySelectorAll('.work-card-button');
        if (!MOTION) {
            items.forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
            return;
        }
        gsap.fromTo(items, { opacity: 0, y: 32 }, {
            opacity: 1, y: 0, duration: .8, ease: EASE, stagger: .08, overwrite: true
        });
    }

    // Shift + 세로 휠로 작업을 넘길 때 페이지까지 같이 내려가지 않게 막습니다.
    Object.values(workPanels).forEach(function (panel) {
        if (!panel) return;
        panel.addEventListener('wheel', function (e) {
            if (e.shiftKey && e.target.closest('.work-swiper')) { e.preventDefault(); e.stopPropagation(); }
        }, { passive: false });
    });

    function switchCategory(cat, focus) {
        const targetPanel = workPanels[cat];
        if (!targetPanel || cat === currentCat) return;
        const first = currentCat === null;
        currentCat = cat;
        workTabs.forEach(function (button) {
            const on = button.dataset.category === cat;
            button.setAttribute('aria-selected', String(on));
            button.classList.toggle('is-active', on);
            button.tabIndex = on ? 0 : -1;
            if (on && focus) button.focus();
        });
        Object.values(workPanels).forEach(function (panel) {
            if (!panel) return;
            const on = panel === targetPanel;
            panel.hidden = !on;
            panel.classList.toggle('is-active', on);
        });
        activateWorkSwiper(cat);
        if (!first) revealIn(targetPanel);
        if (HAS_GSAP) ScrollTrigger.refresh();
        pageScroll.resize();
    }

    /* =========================================================
       07. 작업 상세 모달
       ========================================================= */

    const page = document.getElementById('work-page');
    let pageIndex = 0;
    let lastFocus = null;

    function factRow(label, value) {
        return value ? '<div><dt>' + label + '</dt><dd>' + esc(value) + '</dd></div>' : '';
    }
    function processRow(label, text) {
        const ps = paragraphs(text);
        return ps.length
            ? '<div><dt>' + label + '</dt><dd>' + ps.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</dd></div>'
            : '';
    }

    function fillWorkPage(i) {
        pageIndex = (i + allWorks.length) % allWorks.length;
        const w = allWorks[pageIndex];
        const cat = w._cat;
        const catLabel = w.category || CATS[cat];

        document.getElementById('wp-count').textContent =
            String(pageIndex + 1).padStart(2, '0') + ' / ' + String(allWorks.length).padStart(2, '0');
        document.getElementById('wp-category').textContent = catLabel;
        document.getElementById('wp-title').textContent = w.title;
        document.getElementById('wp-desc').innerHTML =
            paragraphs(w.detailDescription || w.description).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

        const isVideo = !!(w.youtubeId || w.duration);
        const third = isVideo ? ['RUNNING TIME', w.duration]
            : cat === 'branding' ? ['SCOPE', w.scope] : ['FORMAT', w.format];
        // Graphic · Contents: 정보 4칸은 위, 의도 · 표현 방식은 왼쪽, 이미지는 오른쪽 (FORMAT/RUNNING TIME은 생략)
        const isSplit = cat === 'graphic' || cat === 'contents';
        document.getElementById('wp-facts').innerHTML =
            factRow('PROJECT TYPE', catLabel) + (isSplit ? '' : factRow(third[0], third[1])) +
            factRow('ROLE · CONTRIBUTION', w.role) + factRow('PERIOD', w.period) + factRow('TOOLS', w.tools);

        let process = '';
        if (isVideo) process = processRow('기획 의도 · 제작 과정', w.productionNotes);
        else if (cat === 'branding') process = processRow('브랜드 콘셉트', w.brandConcept) + processRow('아이덴티티 전개', w.identityNotes);
        else process = processRow('디자인 의도', w.designIntent) + processRow('표현 방식 · 제작 과정', w.designApproach);
        document.getElementById('wp-process').innerHTML = process;
        document.getElementById('wp-process-wrap').hidden = !process;

        const link = document.getElementById('wp-link');
        const yt = youtubeWatchUrl(w);
        if (yt) { link.href = yt; link.textContent = '유튜브에서 영상 보기 ↗'; link.hidden = false; }
        else if (w.projectUrl) { link.href = w.projectUrl; link.textContent = '프로젝트 자세히 보기 ↗'; link.hidden = false; }
        else link.hidden = true;

        let media = '';
        if (yt) {
            // 영상은 유튜브 새 탭에서 재생합니다. (로컬 파일로 열어도 재생 가능)
            media = '<a class="wp-video' + (w.videoPortrait ? ' wp-video--portrait' : '') + '" href="' + yt + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(w.title) + ' — 유튜브에서 영상 보기 (새 탭)">' +
                '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + ' 영상 썸네일" decoding="async"><span class="wp-video__play" aria-hidden="true">▶</span></a>';
        } else {
            const renderImgs = function (imgs) { return imgs.map(function (src, k) {
                // 비율을 미리 잡아 두어 이미지가 로딩되면서 화면이 밀리지 않게 합니다.
                const ratioStyle = RATIO[src] ? ' style="aspect-ratio: 1 / ' + RATIO[src] + '"' : '';
                // .mp4는 소리 없이 자동 반복되는 영상으로 넣습니다. (움직이는 GIF 대신)
                const img = /\.mp4$/i.test(src)
                    ? '<video src="' + esc(src) + '"' + ratioStyle + ' autoplay muted loop playsinline preload="metadata" aria-label="' + esc(w.title) + ' 상세 영상 ' + (k + 1) + '"></video>'
                    : '<img src="' + esc(src) + '" alt="' + esc(w.title) + ' 상세 이미지 ' + (k + 1) + '"' + ratioStyle + ' loading="' + (k < 1 ? 'eager' : 'lazy') + '" decoding="async">';
                // 아주 긴 상세페이지 이미지는 접어 두고 '전체 보기'로 펼칩니다.
                return (cat !== 'branding' && !w.detailTabs && (RATIO[src] || 0) > 2.4)
                    ? '<div class="wp-long">' + img + '<button class="wp-long__toggle" type="button" aria-expanded="false">전체 보기 ↓</button></div>'
                    : img;
            }).join(''); };
            if (w.detailTabs && w.detailTabs.length) {
                // 상세페이지가 여러 개면 탭으로 나눠 보여줍니다.
                media = (w.boards ? '<div class="wp-boards">' + renderImgs(w.boards) + '</div>' : '') + '<div class="wp-tabs" role="tablist">' + w.detailTabs.map(function (t, k) {
                    return '<button type="button" class="wp-tab' + (k ? '' : ' is-active') + '" role="tab" aria-selected="' + (k ? 'false' : 'true') + '" data-tab="' + k + '">' + esc(t.label) + '</button>';
                }).join('') + '</div>' + w.detailTabs.map(function (t, k) {
                    return '<div class="wp-tabpanel' + (t.narrow ? ' wp-tabpanel--narrow' : '') + '" role="tabpanel" data-panel="' + k + '"' + (k ? ' hidden' : '') + '>' + renderImgs(t.images) + '</div>';
                }).join('');
            } else {
                media = renderImgs((w.detailImages && w.detailImages.length) ? w.detailImages : [w.image]);
            }
        }
        document.getElementById('wp-media').innerHTML = media;
        requestAnimationFrame(function () { if (!page.hidden) page.querySelectorAll('#wp-media video').forEach(function (v) { if (v.closest('[hidden]')) return; v.muted = true; const pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }); });
        // Branding: 보드 이미지를 크게 먼저 보여주고, 작은 정보는 아래에 둡니다.
        page.querySelector('.wp-body').classList.toggle('wp-body--stack', cat === 'branding' || cat === 'artwork');
        page.querySelector('.wp-body').classList.toggle('wp-body--split', isSplit);
        // Artwork: 정보칸 없이 이미지만 크게 보여줍니다.
        page.querySelector('.wp-body').classList.toggle('wp-body--art', cat === 'artwork');
        page.querySelector('.wp-body').classList.toggle('wp-body--narrow', !!w.narrow);
        document.getElementById('wp-dialog').scrollTop = 0;

    }

    // 이전/다음: 내용이 부드럽게 사라졌다가 새 작업으로 나타납니다. (연타해도 꼬이지 않게)
    let pageBusy = false;
    function goWorkPage(i) {
        if (pageBusy) return;
        const inner = page.querySelector('.wp-inner');
        if (!MOTION) { fillWorkPage(i); return; }
        pageBusy = true;
        gsap.to(inner, {
            opacity: 0, duration: .22, ease: 'power2.out', overwrite: true,
            onComplete: function () {
                fillWorkPage(i);
                gsap.fromTo(inner, { opacity: 0, y: 12 }, {
                    opacity: 1, y: 0, duration: .5, ease: EASE, clearProps: 'transform',
                    onComplete: function () { pageBusy = false; }
                });
            }
        });
    }

    // 상세페이지 탭 전환: 보이는 탭의 영상만 재생하고, 탭이 위에 오도록 스크롤을 맞춥니다.
    document.getElementById('wp-media').addEventListener('click', function (e) {
        const btn = e.target.closest('.wp-tab');
        if (!btn) return;
        const k = btn.dataset.tab;
        const media = document.getElementById('wp-media');
        media.querySelectorAll('.wp-tab').forEach(function (b) { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
        media.querySelectorAll('.wp-tabpanel').forEach(function (p) {
            const on = p.dataset.panel === k; p.hidden = !on;
            p.querySelectorAll('video').forEach(function (v) { if (on) { v.muted = true; const pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); });
        });
        const dlg = document.getElementById('wp-dialog');
        const tabs = media.querySelector('.wp-tabs');
        const bar = dlg.querySelector('.wp-bar');
        const top = media.getBoundingClientRect().top - dlg.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0);
        if (top < 0) dlg.scrollTop += top;
    });

    function openProjectModal(i) {
        lastFocus = document.activeElement;
        fillWorkPage(i);
        pageBusy = false;
        if (HAS_GSAP) gsap.set(page.querySelector('.wp-inner'), { clearProps: 'opacity,transform' });
        page.hidden = false;
        page.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('wp-open');
        // 다시 열 때 항상 맨 위부터 보이게 합니다.
        const dlg = document.getElementById('wp-dialog');
        dlg.scrollTop = 0; requestAnimationFrame(function () { dlg.scrollTop = 0; });
        // 상세 영상은 모달이 보인 뒤에 재생을 시작합니다. (숨겨진 상태에서는 브라우저가 자동재생을 멈춤)
        page.querySelectorAll('#wp-media video').forEach(function (v) { if (v.closest('[hidden]')) return; v.muted = true; const pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); });
        pageScroll.stop();
        if (MOTION) {
            gsap.fromTo(page.querySelector('.wp-backdrop'), { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power2.out' });
            gsap.fromTo('#wp-dialog', { opacity: 0, y: 40, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: EASE });
        }
        // 닫기 버튼에 강조 테두리가 생기지 않도록 모달 창 자체에 포커스를 둡니다. (키보드 Tab으로 버튼 이동 가능)
        const dialog = document.getElementById('wp-dialog');
        dialog.setAttribute('tabindex', '-1');
        dialog.focus({ preventScroll: true });
    }

    function closeProjectModal() {
        if (page.hidden) return;
        function done() {
            page.hidden = true;
            page.setAttribute('aria-hidden', 'true');
            document.getElementById('wp-media').innerHTML = '';
            document.documentElement.classList.remove('wp-open');
            document.getElementById('wp-dialog').scrollTop = 0;
            pageScroll.start();
            if (lastFocus) lastFocus.focus({ preventScroll: true });
        }
        if (MOTION) {
            gsap.to(page.querySelector('.wp-backdrop'), { opacity: 0, duration: .35, ease: 'power2.out' });
            gsap.to('#wp-dialog', { opacity: 0, y: 24, duration: .35, ease: 'power2.out', onComplete: done });
        }
        else done();
    }

    /* =========================================================
       08. Work 초기화 / 이벤트
       ========================================================= */

    function initWork() {
        if (!workTabs.length) return;
        Object.keys(workPanels).forEach(renderProjects);
        // 작업이 하나도 없는 탭(예: 아직 비어 있는 Artwork)은 숨깁니다.
        workTabs.forEach(function (button) { button.hidden = !(workData[button.dataset.category] || []).length; });
        const shownTabs = Array.prototype.filter.call(workTabs, function (b) { return !b.hidden; });
        shownTabs.forEach(function (button, i) {
            const count = button.querySelector('sup');
            const cat = button.dataset.category;
            if (count && workData[cat]) count.textContent = String(workData[cat].length).padStart(2, '0');
            button.addEventListener('click', function () { switchCategory(cat); });
            button.addEventListener('keydown', function (e) {
                const keys = { ArrowRight: (i + 1) % shownTabs.length, ArrowLeft: (i - 1 + shownTabs.length) % shownTabs.length, Home: 0, End: shownTabs.length - 1 };
                if (e.key in keys) { e.preventDefault(); switchCategory(shownTabs[keys[e.key]].dataset.category, true); }
            });
        });
        const requested = new URLSearchParams(window.location.search).get('category');
        switchCategory(Object.prototype.hasOwnProperty.call(workPanels, requested) ? requested : 'branding');

        document.addEventListener('click', function (e) {
            const card = e.target.closest('[data-open-work]');
            if (card) openProjectModal(parseInt(card.dataset.openWork, 10));
        });
        if (!page) return;
        page.querySelectorAll('[data-wp-close]').forEach(function (b) { b.addEventListener('click', closeProjectModal); });
        page.querySelectorAll('[data-wp-prev]').forEach(function (b) { b.addEventListener('click', function () { goWorkPage(pageIndex - 1); }); });
        page.querySelectorAll('[data-wp-next]').forEach(function (b) { b.addEventListener('click', function () { goWorkPage(pageIndex + 1); }); });
        document.getElementById('wp-media').addEventListener('click', function (e) {
            const t = e.target.closest('.wp-long__toggle');
            if (!t) return;
            const box = t.parentElement;
            const open = !box.classList.contains('is-open');
            box.classList.toggle('is-open', open);
            t.setAttribute('aria-expanded', String(open));
            t.textContent = open ? '접기 ↑' : '전체 보기 ↓';
            if (!open) box.scrollIntoView({ block: 'start' });
        });
        document.addEventListener('keydown', function (e) {
            if (page.hidden) return;
            if (e.key === 'Escape') closeProjectModal();
            if (e.key === 'Tab') {
                const f = Array.from(page.querySelectorAll('button, a[href]')).filter(function (el) { return el.offsetParent !== null && !el.hidden; });
                if (!f.length) return;
                if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
                else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
            }
        });
    }

    /* =========================================================
       12. 질문 버튼 연결
       ========================================================= */

    document.querySelectorAll('.question-options button').forEach(function (button) {
        button.addEventListener('click', function () { selectQuestion(button); });
    });

    /* =========================================================
       13. Work 기능 시작
       ========================================================= */

    initWork();

    /* =========================================================
       14. 메인: 앰비언트 그라디언트 · 스크롤 안내
       ========================================================= */

    (function initHeroExtras() {
        const hero = document.getElementById('main');
        if (!hero) return;

        // 앰비언트 빛 (은은하게, 아주 천천히 움직임)
        const ambient = document.createElement('div');
        ambient.className = 'hero-ambient';
        ambient.setAttribute('aria-hidden', 'true');
        ambient.innerHTML = '<span class="a1"></span><span class="a2"></span><span class="a3"></span>';
        hero.prepend(ambient);
        if (MOTION) {
            gsap.to(ambient.querySelector('.a1'), { xPercent: 6, yPercent: -8, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            gsap.to(ambient.querySelector('.a2'), { xPercent: 12, yPercent: 6, duration: 17, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            gsap.to(ambient.querySelector('.a3'), { xPercent: -10, yPercent: 10, duration: 19, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }

        // 스크롤 안내
        const cue = document.createElement('a');
        cue.className = 'hero-scroll';
        cue.href = '#work';
        cue.innerHTML = 'SCROLL<i aria-hidden="true"></i>';
        cue.setAttribute('aria-label', '작업 보기로 이동');
        hero.appendChild(cue);

    })();

    /* =========================================================
       15. 등장 모션
       - 제목: 단어가 아래에서 올라오는 마스크 효과
       - 나머지: 아래에서 살짝 떠오르며 등장 (한 번만)
       ========================================================= */

    function splitWords(el) {
        const frag = document.createDocumentFragment();
        let last = null;
        function makeWord() {
            const w = document.createElement('span');
            w.className = 'op-w';
            w.setAttribute('aria-hidden', 'true');
            w.appendChild(document.createElement('span'));
            return w;
        }
        Array.from(el.childNodes).forEach(function (node) {
            if (node.nodeType === 3) {
                node.textContent.split(/(\s+)/).forEach(function (part) {
                    if (!part) return;
                    if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); last = null; return; }
                    // 공백 없이 이어진 글자(예: 강조어 뒤 '으로')는 앞 단어에 붙입니다.
                    if (last) { last.firstChild.appendChild(document.createTextNode(part)); return; }
                    const w = makeWord();
                    w.firstChild.textContent = part;
                    frag.appendChild(w);
                    last = w;
                });
            } else if (node.nodeName === 'BR') {
                frag.appendChild(node.cloneNode());
                last = null;
            } else {
                // 강조 단어(span)는 통째로 한 단어처럼 움직입니다.
                const clone = node.cloneNode(true);
                if (last) { last.firstChild.appendChild(clone); }
                else { const w = makeWord(); w.firstChild.appendChild(clone); frag.appendChild(w); last = w; }
            }
        });
        el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
        el.textContent = '';
        el.appendChild(frag);
        return el.querySelectorAll('.op-w > span');
    }

    if (MOTION) {
        // 히어로: 첫 화면 등장
        const heroTitle = document.querySelector('#main h1');
        if (heroTitle) {
            // 큰 강조어와 일반 글자의 기준선이 어긋나지 않도록 히어로는 잘라내지 않고 떠오르게 합니다.
            const words = splitWords(heroTitle);
            heroTitle.classList.add('op-soft');
            gsap.timeline({ defaults: { ease: EASE } })
                .from('#main .eyebrow', { opacity: 0, y: 16, duration: .7 }, .1)
                .fromTo(words, { opacity: 0, yPercent: 45 }, { opacity: 1, yPercent: 0, duration: 1, stagger: .08 }, .2)
                .from('#main .prompt-display', { opacity: 0, y: 24, duration: .8 }, .55)
                .fromTo('#main .question-options button', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, stagger: .08, clearProps: 'transform' }, .7);
        }

        // 섹션 제목
        document.querySelectorAll('#work .work-heading h2, #about .about-heading h2, #about .about-profile-copy h2, #contact .contact-title').forEach(function (el) {
            const words = splitWords(el);
            gsap.set(words, { yPercent: 110 });
            ScrollTrigger.create({
                trigger: el, start: 'top 92%', once: true,
                onEnter: function () { gsap.to(words, { yPercent: 0, duration: .9, ease: EASE, stagger: .08 }); }
            });
        });

        // 나머지 요소
        document.querySelectorAll(
            '#work .section-kicker, #work .work-intro, #work .work-tabs, ' +
            '#about .section-kicker, #about .portrait, #about .about-principle, #about .about-fact, ' +
            '#contact .section-kicker, #contact .contact-conversation, #contact .social-links, #contact .contact-bottom'
        ).forEach(function (el) { el.setAttribute('data-reveal', ''); });

        gsap.set('[data-reveal]', { opacity: 0, y: 32 });
        ScrollTrigger.batch('[data-reveal]', {
            start: 'top 94%', once: true,
            onEnter: function (batch) {
                gsap.to(batch, { opacity: 1, y: 0, duration: .8, ease: EASE, stagger: .08, overwrite: true });
            }
        });

        // 작업 카드: Work 영역에 들어올 때 떠오르기
        const workSection = document.getElementById('work');
        if (workSection) {
            gsap.set('#work .work-card-button', { opacity: 0, y: 32 });
            ScrollTrigger.create({
                trigger: workSection, start: 'top 70%', once: true,
                onEnter: function () { revealIn(workSection.querySelector('.work-grid:not([hidden])')); gsap.set('#work .work-grid[hidden] .work-card-button', { opacity: 1, y: 0 }); }
            });
        }

        // 프로필 사진: 살짝 확대된 상태에서 제자리로 + 스크롤에 따라 미세하게 움직임
        const photo = document.querySelector('#profile-photo');
        if (photo) {
            gsap.fromTo(photo, { scale: 1.12 }, { scale: 1.04, duration: 1.4, ease: EASE, scrollTrigger: { trigger: photo, start: 'top 88%', once: true } });
            gsap.fromTo(photo, { yPercent: -2 }, { yPercent: 2, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true } });
        }

        window.addEventListener('load', function () { ScrollTrigger.refresh(); }, { once: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }


    /* =========================================================
       17. GNB 선택 메뉴 밑줄
       ========================================================= */

    const navLinks = document.querySelectorAll(
        'header nav a[href^="#"]'
    );

    function setActiveNav(target) {
        navLinks.forEach(function (link) {
            const active = link.getAttribute('href') === target;

            link.classList.toggle('active', active);

            if (active) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setActiveNav(link.getAttribute('href'));
        });
    });

    function syncNavWithHash() {
        const target = window.location.hash || '#main';

        if (
            Array.from(navLinks).some(function (link) {
                return link.getAttribute('href') === target;
            })
        ) {
            setActiveNav(target);
        }
    }

    syncNavWithHash();
    window.addEventListener('hashchange', syncNavWithHash);

    // Follow the section actually visible beneath the sticky header.
    const navSections = Array.from(navLinks).map(function (link) {
        return document.querySelector(link.getAttribute('href'));
    }).filter(Boolean);
    let navFramePending = false;
    function syncNavWithScroll() {
        navFramePending = false;
        const header = document.querySelector('header');
        const marker = (header ? header.getBoundingClientRect().height : 0) + window.innerHeight * 0.28;
        let current = navSections[0];
        navSections.forEach(function (section) {
            if (section.getBoundingClientRect().top <= marker) current = section;
        });
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
            current = navSections[navSections.length - 1];
        }
        if (current) setActiveNav('#' + current.id);
    }
    function queueNavSync() {
        if (!navFramePending) {
            navFramePending = true;
            window.requestAnimationFrame(syncNavWithScroll);
        }
    }
    window.addEventListener('scroll', queueNavSync, { passive: true });
    window.addEventListener('resize', queueNavSync);
    window.addEventListener('load', queueNavSync);
    queueNavSync();


    /* =========================================================
       18. 학력 / 자격증 더보기
       ========================================================= */

    document
        .querySelectorAll('[data-about-disclosure]')
        .forEach(function (list) {
            const items = Array.from(list.children).filter(function (item) {
                return item.tagName === 'LI';
            });

            // 접힌 상태에서 보일 개수 (data-about-visible, 기본 1개)
            const visible = parseInt(list.dataset.aboutVisible || '1', 10);
            if (items.length <= visible) return;

            const label = list.dataset.aboutDisclosure;

            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'about-more-toggle';
            toggle.setAttribute('aria-controls', list.id);

            toggle.innerHTML =
                '<span class="about-more-label"></span>' +
                '<svg viewBox="0 0 24 24" width="18" height="18" ' +
                'aria-hidden="true" focusable="false">' +
                '<path d="m6 9 6 6 6-6" fill="none" ' +
                'stroke="currentColor" stroke-width="1.5" ' +
                'stroke-linecap="round" stroke-linejoin="round"/>' +
                '</svg>';

            list.insertAdjacentElement('afterend', toggle);

            function setExpanded(expanded) {
                items.slice(visible).forEach(function (item) {
                    item.hidden = !expanded;
                });

                toggle.setAttribute(
                    'aria-expanded',
                    String(expanded)
                );

                toggle.setAttribute(
                    'aria-label',
                    label + (expanded ? ' 접기' : ' 더보기')
                );

                toggle.querySelector('.about-more-label').textContent =
                    expanded ? '접기' : '더보기';
            }

            setExpanded(false);

            toggle.addEventListener('click', function () {
                setExpanded(
                    toggle.getAttribute('aria-expanded') !== 'true'
                );

                if (typeof ScrollTrigger !== 'undefined') {
                    ScrollTrigger.refresh();
                }
            });
        });

    /* =========================================================
       19. Hero 질문 타이핑 + 검색 결과 미리보기
       소개 문장 → 4개 질문을 차례로 타이핑하고,
       질문이 다 써지면 그 분야 대표 작업이 "검색 결과"처럼 나타납니다.
       ========================================================= */

    const prompt = document.getElementById('prompt-text');
    const promptBox = prompt ? prompt.closest('.prompt-display') : null;

    // 분야별로 보여 줄 대표 작업 (각 분야 안에서 몇 번째 작업인지, 0부터)
    const HERO_PICKS = { branding: 0, graphic: 0, contents: 0 };  // 각 카테고리 맨 앞 작업

    if (prompt && promptBox) {
        const introText = prompt.textContent.trim();
        const questionButtons = Array.from(document.querySelectorAll('#main .question-options [data-question]'));

        // 4개 질문을 먼저 보여 주고, 소개 문장은 한 바퀴의 마지막에 나옵니다.
        const steps = questionButtons.map(function (btn) {
            const label = btn.cloneNode(true);
            label.querySelectorAll('span').forEach(function (s) { s.remove(); });
            return { text: label.textContent.replace(/\s+/g, ' ').trim(), cat: btn.dataset.question };
        }).concat([{ text: introText, cat: null }]);

        // 검색 결과 카드
        const result = document.createElement('button');
        result.type = 'button';
        result.className = 'hero-result';
        result.setAttribute('tabindex', '-1');
        result.innerHTML = '<span class="hero-result-thumb"><img alt="" decoding="async"></span>' +
            '<span class="hero-result-text"><span class="hero-result-label"></span><span class="hero-result-title"></span></span>' +
            '<span class="hero-result-go" aria-hidden="true">↗</span>';
        const resultSlot = document.createElement('div');
        resultSlot.className = 'hero-result-slot';
        resultSlot.appendChild(result);
        const conversation = document.querySelector('#main .conversation');
        if (conversation) conversation.appendChild(resultSlot);  // 버튼 아래에 미리보기 카드
        else promptBox.after(resultSlot);
        const resultImg = result.querySelector('img');
        const resultLabel = result.querySelector('.hero-result-label');
        const resultTitle = result.querySelector('.hero-result-title');
        let resultIndex = -1;

        function pickFor(cat) {
            const i = HERO_PICKS[cat] || 0;
            const globalIndex = allWorks.findIndex(function (w) { return w._cat === cat && w._index === i; });
            return globalIndex < 0 ? null : { globalIndex: globalIndex, work: allWorks[globalIndex] };
        }

        // 썸네일 미리 받아 두기
        steps.forEach(function (s) {
            const p = s.cat && pickFor(s.cat);
            if (p) { const img = new Image(); img.src = p.work.image; }
        });

        function showResult(cat) {
            const p = pickFor(cat);
            if (!p) return;
            resultIndex = p.globalIndex;
            resultImg.src = p.work.image;
            resultLabel.textContent = (CATS[cat] || cat).toUpperCase() + ' · ' + String((HERO_PICKS[cat] || 0) + 1).padStart(2, '0');  // 카테고리 안 순서
            resultTitle.textContent = p.work.title;
            result.setAttribute('aria-label', p.work.title + ' 작업 보기');
            result.removeAttribute('tabindex');
            result.classList.add('is-visible');
            questionButtons.forEach(function (b) { b.classList.toggle('is-matched', b.dataset.question === cat); });
        }

        function hideResult() {
            result.classList.remove('is-visible');
            result.setAttribute('tabindex', '-1');
            questionButtons.forEach(function (b) { b.classList.remove('is-matched'); });
        }

        result.addEventListener('click', function () {
            if (resultIndex >= 0 && result.classList.contains('is-visible')) openProjectModal(resultIndex);
        });

        if (reducedMotion.matches) {
            // 움직임 줄이기 설정: 타이핑 없이 첫 질문 결과만 고정해서 보여 줍니다.
            if (steps[0]) showResult(steps[0].cat);
        } else {
            const typingTarget = document.createElement('span');
            const cursor = document.createElement('span');
            typingTarget.setAttribute('aria-hidden', 'true');
            cursor.className = 'typed-cursor';
            cursor.setAttribute('aria-hidden', 'true');
            cursor.textContent = '|';
            prompt.setAttribute('aria-label', introText);
            prompt.replaceChildren(typingTarget, cursor);

            const TYPE_SPEED = 55;      // 글씨 써지는 속도
            const BACK_SPEED = 22;      // 글씨 지워지는 속도
            const START_DELAY = 500;    // 다음 문장 시작 전 대기
            const INTRO_HOLD = 2600;    // 소개 문장이 다 써진 뒤 대기
            const RESULT_HOLD = 3400;   // 결과를 보여 주는 시간

            const RELEASE_HOLD = 1400;  // 마우스를 뗀 뒤 다음 질문으로 넘어가기까지

            let s = 0;
            let chars = [];
            let n = 0;
            let phase = 'idle';   // type → hold → delete
            let held = false;     // 질문 버튼·결과 카드에 마우스가 올라가 있는 동안 멈춤
            let timer = null;

            function go(fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); }
            function render() { typingTarget.textContent = chars.slice(0, n).join(''); }

            function startStep(i) {
                s = i;
                chars = Array.from(steps[s].text);
                n = 0;
                render();
                prompt.setAttribute('aria-label', steps[s].text);
                phase = 'type';
                if (steps[s].cat) showResult(steps[s].cat);   // 작품은 타이핑 시작과 함께 나타납니다.
                typeTick();
            }

            function typeTick() {
                if (n < chars.length) { n++; render(); go(typeTick, TYPE_SPEED); return; }
                waitThenDelete(steps[s].cat ? RESULT_HOLD : INTRO_HOLD);
            }

            function waitThenDelete(ms) {
                phase = 'hold';
                if (held) { clearTimeout(timer); return; }
                go(startDelete, ms);
            }

            function startDelete() { phase = 'delete'; hideResult(); deleteTick(); }

            function deleteTick() {
                if (n > 0) { n--; render(); go(deleteTick, BACK_SPEED); return; }
                go(function () { startStep((s + 1) % steps.length); }, START_DELAY);
            }

            function hold() {
                held = true;
                if (phase === 'hold') clearTimeout(timer);
            }

            function release() {
                held = false;
                if (phase === 'hold') go(startDelete, RELEASE_HOLD);
            }

            // 질문 버튼에 마우스를 올리면 그 질문을 처음부터 다시 쓰고 결과를 보여 줍니다.
            function askQuestion(i) {
                held = true;
                if (s === i && phase !== 'delete' && phase !== 'idle') {
                    if (phase === 'hold') clearTimeout(timer);
                    return;
                }
                clearTimeout(timer);
                hideResult();
                startStep(i);
            }

            // 호버 의도 감지: 버튼 위를 스쳐 지나갈 때는 바꾸지 않고,
            // 마우스가 버튼 위에서 잠깐 멈추거나(180ms) 충분히 머물 때(450ms)만 질문을 바꿉니다.
            var intent = { timer: null, maxTimer: null, x: 0, y: 0 };
            function cancelIntent() { clearTimeout(intent.timer); clearTimeout(intent.maxTimer); intent.timer = intent.maxTimer = null; }
            function armIntent(i, e) {
                cancelIntent();
                intent.x = e.clientX; intent.y = e.clientY;
                intent.timer = setTimeout(function () { cancelIntent(); askQuestion(i); }, 180);
                intent.maxTimer = setTimeout(function () { cancelIntent(); askQuestion(i); }, 450);
            }
            questionButtons.forEach(function (btn, i) {
                btn.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') armIntent(i, e); });
                btn.addEventListener('pointermove', function (e) {
                    if (e.pointerType !== 'mouse' || !intent.timer) return;
                    if (Math.abs(e.clientX - intent.x) + Math.abs(e.clientY - intent.y) > 6) {
                        intent.x = e.clientX; intent.y = e.clientY;
                        clearTimeout(intent.timer);
                        intent.timer = setTimeout(function () { cancelIntent(); askQuestion(i); }, 180);
                    }
                });
                btn.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { cancelIntent(); release(); } });
                btn.addEventListener('focus', function () { if (btn.matches(':focus-visible')) askQuestion(i); });
                btn.addEventListener('blur', release);
            });

            result.addEventListener('pointerenter', hold);
            result.addEventListener('pointerleave', release);
            result.addEventListener('focus', hold);
            result.addEventListener('blur', release);

            go(function () { startStep(0); }, START_DELAY);
        }
    }


    /* =========================================================
       20. 등장 위치 다시 계산
       학력/자격증 접기, 글꼴·이미지 로딩으로 페이지 높이가 바뀌면
       About·Contact가 늦게 나타나므로 그때마다 위치를 다시 잡습니다.
       ========================================================= */

    if (HAS_GSAP) {
        let refreshTimer = null;
        const queueRefresh = function () {
            clearTimeout(refreshTimer);
            refreshTimer = setTimeout(function () {
                pageScroll.resize();
                ScrollTrigger.refresh();
            }, 120);
        };
        queueRefresh();
        document.querySelectorAll('img').forEach(function (img) {
            if (!img.complete) img.addEventListener('load', queueRefresh, { once: true });
        });
        if (window.ResizeObserver) new ResizeObserver(queueRefresh).observe(document.body);
    }
});

/* 스무스 스크롤: Lenis (js/vendor/lenis.min.js, 사이트에 포함) + GSAP 티커 연동.
   움직임 줄이기 설정을 켠 사용자는 브라우저 기본 스크롤을 사용합니다. */
function createPortfolioSmoothScroll() {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let blocked = false;
    let tick = null;

    function offset() {
        const header = document.querySelector('header');
        return (header ? header.getBoundingClientRect().height : 0) + 12;
    }

    function scrollToElement(target) {
        if (blocked || !target) return;
        if (lenis) {
            lenis.resize();
            // 숫자 위치로 이동해야 CSS scroll-margin/padding이 중복으로 빠지지 않습니다.
            lenis.scrollTo(Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset()), { duration: 1.2 });
        } else {
            window.scrollTo({
                top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset()),
                behavior: motion.matches ? 'instant' : 'smooth'
            });
        }
    }

    function destroy() {
        if (tick && window.gsap) window.gsap.ticker.remove(tick);
        tick = null;
        if (lenis) lenis.destroy();
        lenis = null;
    }

    function start() {
        if (motion.matches || lenis || !window.Lenis) return;
        lenis = new window.Lenis({
            duration: 1.1,                                   // 숫자를 높이면 더 천천히 멈춥니다.
            easing: function (t) { return 1 - Math.pow(1 - t, 3); },
            smoothWheel: true,
            syncTouch: false,                                // 모바일 터치는 기본 스크롤 유지
            autoRaf: false,
            prevent: function (node) {
                return node instanceof Element && Boolean(node.closest('#work-page, [data-lenis-prevent]'));
            }
        });
        if (window.gsap && window.ScrollTrigger) {
            lenis.on('scroll', window.ScrollTrigger.update);
            tick = function (time) { if (lenis) lenis.raf(time * 1000); };
            window.gsap.ticker.add(tick);
            window.gsap.ticker.lagSmoothing(0);
        } else {
            const raf = function (time) { if (!lenis) return; lenis.raf(time); requestAnimationFrame(raf); };
            requestAnimationFrame(raf);
        }
        if (blocked) lenis.stop();
    }

    // 메뉴의 #앵커 링크도 같은 부드러운 스크롤로 이동합니다.
    document.addEventListener('click', function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
            event.ctrlKey || event.shiftKey || event.altKey || blocked) return;
        const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
        if (!link) return;
        const id = decodeURIComponent(link.getAttribute('href').slice(1));
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        event.preventDefault();
        if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
        if (id === 'main') {
            if (lenis) lenis.scrollTo(0, { duration: 1.2 });
            else window.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
        } else {
            scrollToElement(target);
        }
    });

    motion.addEventListener('change', function () { if (motion.matches) destroy(); else start(); });
    start();

    return {
        scrollTo: scrollToElement,
        resize: function () { if (lenis) lenis.resize(); },
        stop: function () { blocked = true; if (lenis) lenis.stop(); },
        start: function () { blocked = false; if (lenis) { lenis.resize(); lenis.start(); } }
    };
}
