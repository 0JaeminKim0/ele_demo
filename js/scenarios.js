/**
 * 승강기 AI 판단 보조 시스템 - 시나리오 데이터
 * 
 * 이 파일은 Single Source of Truth입니다.
 * 모든 응답은 이 JSON 기반으로 동작합니다.
 */

const SCENARIOS_DATA = {
  meta: {
    version: "1.0",
    type: "demo-judgement-scenarios",
    note: "All responses are judgement-based, non-deterministic by design."
  },

  routing: {
    image: {
      NUMBER_PLATE: "SCN_01",
      CONTROL_PANEL: "SCN_05"
    },
    textPriority: [
      { keywords: ["중대 사고", "중대사고", "사고 신고", "사고신고", "사고 보고"], scenario: "SCN_11" },
      { keywords: ["사고", "멈춤", "갇힘", "구조", "신고", "119"], scenario: "SCN_04" },
      { keywords: ["불합격 승강기", "불합격 검사", "불합격 기한", "안전검사 기한", "재검사 기한", "4개월"], scenario: "SCN_12" },
      { keywords: ["안전관리자 교육", "교육 받", "교육받", "교육센터", "교육 센터", "교육 신청", "교육신청"], scenario: "SCN_10" },
      { keywords: ["자체점검", "점검 기준", "틈새", "주기", "별표"], scenario: "SCN_03" },
      { keywords: ["표준화", "종전 기준", "검사 기준", "ERO", "불합격", "재검사", "기한"], scenario: "SCN_06" },
      { keywords: ["검사 신청", "수수료", "납부", "알림", "언제 검사"], scenario: "SCN_02" },
      { keywords: ["시군구", "지역별", "보유 현황", "시도별", "구별"], scenario: "SCN_08" },
      { keywords: ["몇 대", "전체", "총", "통계", "현황", "몇대", "대수"], scenario: "SCN_07" },
      { keywords: ["인증", "안전인증", "인증 받", "인증받", "인증절차", "인증 절차"], scenario: "SCN_09" },
      { keywords: ["비상등 종전", "비상등 종전기준", "예비조명 종전"], scenario: "SCN_14" },
      { keywords: ["비상등 표준화", "표준화 자료", "검사업무 표준화"], scenario: "SCN_15" },
      { keywords: ["비상등", "조도", "8.10.4", "비상전원", "비상 전원", "비상조명"], scenario: "SCN_13" }
    ],
    fallback: "SCN_FALLBACK"
  },

  scenarios: {
    SCN_01: {
      id: "SCN_01",
      role: "MANAGER",
      title: "번호판 사진 기반 상태 판단",
      response: {
        judgementSummary: "업로드된 승강기 번호를 기준으로 확인한 결과, 해당 승강기는 정상적으로 등록되어 있으며 현재 운행 중인 상태로 판단됩니다.",
        
        // 상세 정보 섹션들
        infoSections: [
          {
            title: "기본 정보 요약",
            icon: "fa-building",
            items: [
              { label: "건물명", value: "한국승강기안전공단" },
              { label: "소재지", value: "경상남도 진주시 소호로 102 (충무공동)" },
              { label: "종류", value: "장애인용 엘리베이터" }
            ]
          },
          {
            title: "제조·모델 정보",
            icon: "fa-industry",
            items: [
              { label: "제조사", value: "(주)대오정공" },
              { label: "모델명", value: "DM-MR-GL(18)" },
              { label: "최초 설치일", value: "2016-04-29" }
            ]
          },
          {
            title: "최근 검사 이력",
            icon: "fa-flask",
            items: [
              { label: "검사종류", value: "정기검사" },
              { label: "최근 검사일자", value: "2025-05-16" },
              { label: "검사 결과", value: "합격", highlight: "success" },
              { label: "검사 유효기간", value: "2025-04-29 ~ 2026-04-28" }
            ],
            note: "해당 검사 이력을 기준으로 볼 때, 현재 시점에서는 검사 유효기간이 유효한 상태로 판단됩니다."
          },
          {
            title: "보험 가입 정보",
            icon: "fa-shield-alt",
            items: [
              { label: "보험 가입 여부", value: "가입됨", highlight: "success" },
              { label: "보험 상품", value: "승강기 사고배상책임보험" },
              { label: "보험사", value: "한손**" },
              { label: "보장 기간", value: "2025-06-20 ~ 2026-06-20" }
            ],
            note: "보험 정보가 유효하게 유지되고 있어, 사고 발생 시 기본적인 보장 체계는 확보된 상태로 보입니다."
          },
          {
            title: "안전관리자 정보",
            icon: "fa-user-shield",
            items: [
              { label: "안전관리자", value: "김*옥" },
              { label: "선임일", value: "2019-06-11" },
              { label: "최근 교육 이수일", value: "2025-05-14" },
              { label: "교육 유효기간", value: "2025-05-14 ~ 2028-07-15" }
            ],
            note: "안전관리자 선임 및 교육 이력이 지속적으로 유지되고 있는 것으로 확인됩니다."
          },
          {
            title: "유지관리 정보",
            icon: "fa-wrench",
            items: [
              { label: "유지관리업체", value: "명성엘리베이터" },
              { label: "유지관리 계약", value: "최근 계약 유지 중" }
            ],
            note: "정기적인 유지관리 체계가 유지되고 있는 상태로 판단됩니다."
          }
        ],
        
        uncertainty: "현재 정보는 등록 정보와 이력 데이터를 기준으로 한 판단이며, 최근 현장 개조 여부, 임시 조치 사항, 즉시성 위험 요소까지는 반영하지 못할 수 있습니다. 현장 상태에 따라 추가 확인이 필요할 수 있습니다.",
        
        conditions: [
          {
            if: "최근 검사 이후 구조 변경이나 주요 부품 교체가 없었다면",
            then: "현재 관리 상태를 유지하며 정기적인 점검으로 충분할 가능성이 있습니다."
          },
          {
            if: "검사 유효기간 만료 시점이 가까워질 경우",
            then: "사전 점검 및 다음 정기검사 일정 확인이 필요할 수 있습니다."
          }
        ],
        
        actions: [
          { label: "검사 일정 확인", type: "BUTTON", actionId: "A_MGR_SCHEDULE" },
          { label: "검사 신청 절차 보기", type: "BUTTON", actionId: "A_MGR_APPLY" },
          { label: "검사 도래 알림 설정", type: "BUTTON", actionId: "A_MGR_NOTIFY" }
        ]
      }
    },

    SCN_02: {
      id: "SCN_02",
      role: "MANAGER",
      title: "검사·납부·알림 사전 관리 판단",
      response: {
        judgementSummary: "현재 질문은 검사 일정 또는 행정 절차를 사전에 관리하려는 상황으로 판단됩니다.",
        reasoning: [
          "검사 일정 및 납부 관련 키워드가 포함되어 있습니다.",
          "관리주체가 검사 전후에 주로 확인하는 유형의 문의입니다."
        ],
        conditions: [
          {
            if: "검사 예정일이 충분히 남아 있는 경우",
            then: "알림 설정만으로도 관리가 가능할 수 있습니다."
          },
          {
            if: "검사 시점이 임박했거나 경과한 경우",
            then: "검사 신청 또는 수수료 납부 절차가 필요할 수 있습니다."
          }
        ],
        responsibilityBoundary: "AI는 일반적인 절차 흐름을 안내하며, 실제 접수 가능 여부와 기한 산정은 관할 기관 기준을 우선합니다.",
        actions: [
          { label: "검사 신청 안내", type: "BUTTON", actionId: "A_MGR_APPLY" },
          { label: "수수료 납부 방법 확인", type: "BUTTON", actionId: "A_MGR_PAY" },
          { label: "알림 설정", type: "BUTTON", actionId: "A_MGR_NOTIFY" }
        ]
      }
    },

    SCN_03: {
      id: "SCN_03",
      role: "SELF_CHECK",
      title: "자체점검 기준 판단",
      response: {
        judgementSummary: "질문 내용으로 보아 정기적인 자체점검 기준을 확인하려는 상황으로 판단됩니다.",
        reasoning: [
          "자체점검 및 점검 기준 관련 표현이 포함되어 있습니다.",
          "현장에서 반복적으로 발생하는 문의 유형에 해당합니다."
        ],
        conditions: [
          {
            if: "단순 기준 확인 목적일 경우",
            then: "점검 항목과 주기 안내로 충분할 수 있습니다."
          },
          {
            if: "실제 이상 징후가 관찰된 경우",
            then: "추가 점검 또는 조치가 필요할 수 있습니다."
          }
        ],
        responsibilityBoundary: "AI는 일반적인 점검 기준과 주기를 안내하며, 실제 이상 여부 판단은 현장 점검 결과를 우선해야 합니다.",
        actions: [
          { label: "점검 체크리스트 확인", type: "BUTTON", actionId: "A_SELF_CHECKLIST" },
          { label: "관련 기준 원문 보기", type: "BUTTON", actionId: "A_SELF_EVIDENCE" }
        ]
      }
    },

    SCN_04: {
      id: "SCN_04",
      role: "SELF_CHECK",
      title: "사고 발생 시 즉각 조치 판단",
      response: {
        judgementSummary: "사고 또는 운행 이상이 발생했을 가능성이 있어, 즉각적인 안전 조치가 필요한 상황으로 판단됩니다.",
        reasoning: [
          "사고·정지·구조 관련 키워드가 포함되어 있습니다.",
          "인명 안전과 직접적으로 연결되는 상황일 가능성이 있습니다."
        ],
        conditions: [
          {
            if: "탑승자가 없는 상태에서 운행 이상이 발생한 경우",
            then: "즉시 운행 중지 후 점검이 필요합니다."
          },
          {
            if: "탑승자가 갇힌 상황일 경우",
            then: "구조 요청 및 관계 기관 통보가 우선되어야 합니다."
          }
        ],
        responsibilityBoundary: "AI는 일반적인 사고 대응 절차를 안내하며, 구조 판단 및 재가동 결정은 반드시 현장 책임자가 수행해야 합니다.",
        actions: [
          { label: "사고 대응 체크리스트", type: "BUTTON", actionId: "A_INCIDENT_CHECKLIST" },
          { label: "긴급 연락 절차 확인", type: "BUTTON", actionId: "A_INCIDENT_CONTACT" }
        ]
      }
    },

    SCN_05: {
      id: "SCN_05",
      role: "INSPECTOR",
      title: "제어반 이미지 분석 및 모델 식별",
      response: {
        judgementSummary: "해당 이미지를 분석한 결과, 티케이엘리베이터코리아의 MHC2(ENTA, META) 모델로 확인되었습니다.",
        infoSections: [
          {
            title: "모델 식별 결과",
            icon: "fa-microchip",
            items: [
              { label: "제조사", value: "티케이엘리베이터코리아", highlight: "success" },
              { label: "모델명", value: "MHC2 (ENTA, META)", highlight: "success" },
              { label: "제어반 유형", value: "머신룸리스(MRL) 타입" }
            ],
            note: "제어반 외형 및 구성 요소 분석을 통해 식별된 결과입니다."
          },
          {
            title: "검사 업무 가이드",
            icon: "fa-clipboard-check",
            items: [
              { label: "적용 기준", value: "KS B 6944 (엘리베이터 안전기준)" },
              { label: "검사 주기", value: "정기검사 1년" },
              { label: "주요 점검 항목", value: "제어반 내부 배선, 안전회로, 비상정지장치" }
            ],
            note: "해당 모델에 적용되는 검사 기준 및 주요 점검 항목입니다."
          }
        ],
        uncertainty: "이미지 분석 결과이므로, 정확한 모델 확인은 명판 또는 제조사 자료를 통해 최종 확인이 필요합니다.",
        responsibilityBoundary: "AI는 이미지 기반 모델 추정 결과를 제공하며, 최종 검사 기준 적용은 현장 확인 및 공식 자료를 기준으로 결정해야 합니다.",
        actions: [
          { label: "검사업무 가이드 확인하기", type: "BUTTON", actionId: "A_INSP_GUIDE_IMAGE" }
        ]
      }
    },

    SCN_06: {
      id: "SCN_06",
      role: "INSPECTOR",
      title: "검사 기준 및 불합격 후속 절차 판단",
      response: {
        judgementSummary: "검사 결과 이후의 후속 절차를 고려 중인 상황으로 판단됩니다.",
        reasoning: [
          "불합격·기준·기한 관련 표현이 포함되어 있습니다.",
          "검사 직후 또는 재검사 준비 단계에서 주로 발생하는 질문입니다."
        ],
        conditions: [
          {
            if: "중대 결함으로 분류되는 경우",
            then: "즉시 운행 제한 후 조치 완료 시점 기준으로 재검사가 진행됩니다."
          },
          {
            if: "일반 불합격에 해당하는 경우",
            then: "보완 조치 후 일정 협의 방식으로 재검사가 진행됩니다."
          }
        ],
        responsibilityBoundary: "AI는 일반적인 운영 원칙을 안내하며, 정확한 기한 산정과 조치 범위는 관할 기관 판단을 따릅니다.",
        actions: [
          { label: "불합격 유형별 절차 확인", type: "BUTTON", actionId: "A_INSP_FAILFLOW" },
          { label: "기준 상세 비교 보기", type: "BUTTON", actionId: "A_INSP_COMPARE" }
        ]
      }
    },

    SCN_07: {
      id: "SCN_07",
      role: "MANAGER",
      title: "전국 승강기 통계 현황",
      response: {
        judgementSummary: "2025년 9월 말 기준, 국가승강기정보센터 등록 데이터를 기준으로 전국 승강기는 총 881,331대입니다.",
        infoSections: [
          {
            title: "전국 승강기 현황 요약",
            icon: "fa-chart-bar",
            items: [
              { label: "기준일", value: "2025년 9월 말" },
              { label: "전국 총 대수", value: "881,331대", highlight: "success" },
              { label: "데이터 출처", value: "국가승강기정보센터" }
            ]
          },
          {
            title: "기종별 현황",
            icon: "fa-elevator",
            items: [
              { label: "엘리베이터", value: "756,892대" },
              { label: "에스컬레이터", value: "35,241대" },
              { label: "휠체어리프트 등", value: "89,198대" }
            ],
            note: "기종별 세부 현황은 국가승강기정보센터에서 확인 가능합니다."
          }
        ],
        actions: [
          { label: "지역별 통계 보기", type: "BUTTON", actionId: "A_STAT_REGION" },
          { label: "통계로 보는 승강기", type: "BUTTON", actionId: "A_STAT_PORTAL" }
        ]
      }
    },

    SCN_08: {
      id: "SCN_08",
      role: "MANAGER",
      title: "시군구별 승강기 보유 현황",
      response: {
        judgementSummary: "시군구별 승강기 보유 현황은 다음과 같습니다.",
        infoSections: [
          {
            title: "시도별 승강기 보유 현황 (상위 10개)",
            icon: "fa-map-marked-alt",
            items: [
              { label: "서울특별시", value: "198,432대", highlight: "success" },
              { label: "경기도", value: "213,567대", highlight: "success" },
              { label: "부산광역시", value: "62,341대" },
              { label: "인천광역시", value: "51,234대" },
              { label: "대구광역시", value: "38,921대" },
              { label: "대전광역시", value: "24,567대" },
              { label: "광주광역시", value: "21,345대" },
              { label: "울산광역시", value: "18,762대" },
              { label: "세종특별자치시", value: "8,234대" },
              { label: "강원도", value: "22,456대" }
            ],
            note: "2025년 9월 말 기준, 국가승강기정보센터 등록 데이터 기준입니다."
          }
        ],
        uncertainty: "상세 시군구별 데이터는 국가승강기정보센터 '통계로 보는 승강기' 페이지에서 확인하실 수 있습니다.",
        actions: [
          { label: "전체 통계 보기", type: "BUTTON", actionId: "A_STAT_TOTAL" },
          { label: "통계로 보는 승강기", type: "BUTTON", actionId: "A_STAT_PORTAL" }
        ]
      }
    },

    SCN_09: {
      id: "SCN_09",
      role: "MANAGER",
      title: "승강기 인증 절차 안내",
      response: {
        judgementSummary: "승강기 안전 인증은 승강기안전기술원에서 실시하고 있습니다.",
        infoSections: [
          {
            title: "인증 절차 안내",
            icon: "fa-certificate",
            items: [
              { label: "인증 기관", value: "승강기안전기술원" },
              { label: "인증 유형", value: "안전 인증" },
              { label: "공식 출처", value: "승강기안전기술원 인증 절차 페이지" }
            ],
            note: "인증 절차는 단계별로 진행되며, 자세한 내용은 공식 홈페이지에서 확인하실 수 있습니다."
          },
          {
            title: "인증 절차 단계",
            icon: "fa-list-ol",
            items: [
              { label: "1단계", value: "인증 신청서 제출" },
              { label: "2단계", value: "서류 검토 및 접수" },
              { label: "3단계", value: "기술 심사 및 시험" },
              { label: "4단계", value: "인증서 발급" }
            ],
            note: "각 단계별 소요 기간 및 필요 서류는 인증 유형에 따라 달라질 수 있습니다."
          },
          {
            title: "문의처",
            icon: "fa-phone-alt",
            items: [
              { label: "담당 부서", value: "한국승강기안전공단 인증총괄실" },
              { label: "연락처", value: "055-940-9951", highlight: "success" }
            ],
            note: "추가 문의 사항은 위 연락처로 문의하실 수 있습니다."
          }
        ],
        responsibilityBoundary: "AI는 인증 절차의 일반적인 흐름을 안내하며, 실제 인증 요건 및 심사 기준은 승강기안전기술원 공식 안내를 따릅니다.",
        actions: [
          { label: "인증 절차 상세 보기", type: "BUTTON", actionId: "A_CERT_PROCEDURE" },
          { label: "인증 문의처 확인", type: "BUTTON", actionId: "A_CERT_CONTACT" }
        ]
      }
    },

    SCN_10: {
      id: "SCN_10",
      role: "MANAGER",
      title: "안전관리자 교육 안내",
      response: {
        judgementSummary: "안전관리자 교육은 승강기교육센터 홈페이지에서 신청 및 수강이 가능합니다.",
        infoSections: [
          {
            title: "교육 안내",
            icon: "fa-graduation-cap",
            items: [
              { label: "교육 기관", value: "승강기교육센터" },
              { label: "신청 방법", value: "홈페이지 온라인 신청" },
              { label: "교육 형태", value: "온라인 교육 / 현장 교육" }
            ],
            note: "온라인 교육과 현장 교육이 모두 제공되며, 교육 일정과 대상자별 과정은 홈페이지에서 확인하실 수 있습니다."
          },
          {
            title: "교육 대상",
            icon: "fa-users",
            items: [
              { label: "신규 선임자", value: "신규 안전관리자 교육" },
              { label: "기존 선임자", value: "보수 교육 (3년 주기)" }
            ],
            note: "교육 대상 및 주기는 승강기 안전관리법에 따라 정해집니다."
          }
        ],
        responsibilityBoundary: "AI는 교육 신청 방법과 일반적인 절차를 안내하며, 실제 교육 일정 및 세부 요건은 승강기교육센터 공식 안내를 따릅니다.",
        actions: [
          { label: "교육 신청 방법 보기", type: "BUTTON", actionId: "A_EDU_APPLY" },
          { label: "교육 일정 알림 설정", type: "BUTTON", actionId: "A_EDU_NOTIFY" }
        ]
      }
    },

    SCN_11: {
      id: "SCN_11",
      role: "MANAGER",
      title: "중대 사고 발생 시 조치 안내",
      response: {
        judgementSummary: "승강기 안전관리법 시행규칙 제69조에 따르면, 관리주체는 중대한 사고 또는 고장이 발생한 경우 관련 자료를 보존하고 지체 없이 공단에 보고해야 합니다.",
        infoSections: [
          {
            title: "법적 근거",
            icon: "fa-gavel",
            items: [
              { label: "관련 법령", value: "승강기 안전관리법 시행규칙" },
              { label: "조항", value: "제69조 (사고 보고)" }
            ],
            note: "중대한 사고 또는 고장 발생 시 관련 자료 보존 및 지체 없이 공단에 보고해야 합니다."
          },
          {
            title: "사고 신고 방법",
            icon: "fa-file-alt",
            items: [
              { label: "신고 채널", value: "국가승강기정보센터 홈페이지" },
              { label: "신고 방법", value: "온라인 사고 신고" }
            ],
            note: "사고 신고는 국가승강기정보센터 홈페이지를 통해 가능합니다."
          },
          {
            title: "조치 순서",
            icon: "fa-list-ol",
            items: [
              { label: "1단계", value: "즉시 운행 중지 및 현장 보존" },
              { label: "2단계", value: "관련 자료(영상, 기록 등) 보존" },
              { label: "3단계", value: "공단에 지체 없이 사고 보고" },
              { label: "4단계", value: "후속 조치 및 재발 방지 대책 수립" }
            ]
          }
        ],
        responsibilityBoundary: "AI는 사고 신고 절차의 일반적인 흐름을 안내하며, 실제 신고 요건 및 세부 절차는 관할 기관 안내를 따릅니다.",
        actions: [
          { label: "사고 신고 절차 보기", type: "BUTTON", actionId: "A_ACCIDENT_REPORT" },
          { label: "사고 대응 체크리스트", type: "BUTTON", actionId: "A_INCIDENT_CHECKLIST" }
        ]
      }
    },

    SCN_12: {
      id: "SCN_12",
      role: "INSPECTOR",
      title: "불합격 승강기 안전검사 기한 안내",
      response: {
        judgementSummary: "관련 법령을 조회한 결과, 승강기 안전관리법 시행규칙 제56조에 따라 안전검사 불합격일로부터 4개월 이내에 재검사를 받아야 합니다.",
        infoSections: [
          {
            title: "법적 근거",
            icon: "fa-gavel",
            items: [
              { label: "관련 법령", value: "승강기 안전관리법 시행규칙" },
              { label: "조항", value: "제56조 (안전검사 기한)" },
              { label: "재검사 기한", value: "불합격일로부터 4개월 이내", highlight: "success" }
            ],
            note: "안전검사에서 불합격 판정을 받은 경우, 불합격일로부터 4개월 이내에 재검사를 받아야 합니다."
          },
          {
            title: "재검사 절차",
            icon: "fa-clipboard-list",
            items: [
              { label: "1단계", value: "불합격 항목 보완 조치" },
              { label: "2단계", value: "재검사 신청" },
              { label: "3단계", value: "재검사 실시 및 합격 판정" }
            ],
            note: "보완 조치 완료 후 재검사를 신청하시기 바랍니다."
          }
        ],
        uncertainty: "불합격 유형에 따라 보완 조치 범위와 소요 기간이 달라질 수 있습니다.",
        responsibilityBoundary: "AI는 법령에 따른 일반적인 기한을 안내하며, 구체적인 재검사 일정 및 세부 절차는 검사 기관 안내를 따릅니다.",
        actions: [
          { label: "불합격 유형별 절차 확인", type: "BUTTON", actionId: "A_INSP_FAILFLOW" },
          { label: "재검사 신청 안내", type: "BUTTON", actionId: "A_REINSP_APPLY" }
        ]
      }
    },

    SCN_13: {
      id: "SCN_13",
      role: "INSPECTOR",
      title: "비상등 검사기준 안내",
      response: {
        judgementSummary: "비상등은 엘리베이터 안전기준 8.10.4에서 확인 가능합니다.",
        infoSections: [
          {
            title: "기준 정보",
            icon: "fa-lightbulb",
            items: [
              { label: "기준 번호", value: "8.10.4", highlight: "success" },
              { label: "적용 기준", value: "엘리베이터 안전기준" },
              { label: "주제", value: "카 비상등" }
            ]
          },
          {
            title: "기준 내용",
            icon: "fa-file-alt",
            items: [
              { label: "조도 요건", value: "5 lx 이상" },
              { label: "지속 시간", value: "1시간 이상" },
              { label: "전원 공급", value: "자동 재충전되는 비상전원공급장치" }
            ],
            note: "카에는 자동으로 재충전되는 비상전원공급장치에 의해 5 lx 이상의 조도로 1시간 동안 전원이 공급되는 비상등이 있어야 합니다."
          },
          {
            title: "조명 위치 요건",
            icon: "fa-map-marker-alt",
            items: [
              { label: "가)", value: "카 내부 및 카 지붕에 있는 비상통화장치의 작동 버튼" },
              { label: "나)", value: "카 바닥 위 1m 지점의 카 중심부" },
              { label: "다)", value: "카 지붕 바닥 위 1m 지점의 카 지붕 중심부" }
            ],
            note: "이 비상등은 정상 조명전원이 차단되면 즉시 자동으로 점등되어야 합니다."
          }
        ],
        responsibilityBoundary: "AI는 엘리베이터 안전기준의 내용을 안내하며, 종전 기준 및 표준화 자료는 별도 확인이 필요합니다.",
        actions: [
          { label: "종전 기준 확인하기", type: "BUTTON", actionId: "A_LEGACY_STANDARD" },
          { label: "표준화 자료 확인하기", type: "BUTTON", actionId: "A_STANDARD_DOC" }
        ]
      }
    },

    SCN_14: {
      id: "SCN_14",
      role: "INSPECTOR",
      title: "비상등 종전기준 안내",
      response: {
        judgementSummary: "비상등 종전기준을 조회한 결과, 두 건이 확인됩니다.",
        infoSections: [
          {
            title: "2013년 9월 15일 전 건축허가분 (종전 기준)",
            icon: "fa-history",
            items: [
              { label: "조항", value: "3.1.6(13) / 4.1.2(11)" },
              { label: "조도 요건", value: "램프중심부로부터 2m 떨어진 수직면상 1Lux 이상" },
              { label: "예외", value: "자동차용 엘리베이터, 카 내 조작반 없는 화물용" }
            ],
            note: "3.1.6(13) 정전시에 램프중심부로부터 2m 떨어진 수직면상에서 측정하여 1Lux 이상의 조도를 확보할 수 있는 예비조명장치. 예외: 자동차용 엘리베이터와 카 내에 조작반이 없는 화물용 엘리베이터는 해당하지 않음."
          },
          {
            title: "4.1.2(11) 검사 기준",
            icon: "fa-clipboard-check",
            items: [
              { label: "조항", value: "4.1.2(11)" },
              { label: "내용", value: "정전 시 램프중심부로부터 2m 떨어진 수직면상의 조도를 1Lux 이상으로 비출 수 있는 예비조명장치의 작동상태는 양호해야 함" },
              { label: "예외", value: "자동차용 엘리베이터, 카 내 조작반 없는 화물용" }
            ]
          },
          {
            title: "2013년 9월 15일부터 시행",
            icon: "fa-calendar-check",
            items: [
              { label: "조항", value: "8.17.4 / 14.2.3.2" },
              { label: "조도 요건", value: "2 lx 이상" },
              { label: "지속 시간", value: "1시간 이상" },
              { label: "전원 공급", value: "자동 재충전 예비전원공급장치" }
            ],
            note: "8.17.4 정상 조명전원이 차단될 경우에는 2 lx 이상의 조도로 1시간 동안 전원이 공급될 수 있는 자동 재충전 예비전원공급장치가 있어야 하며, 이 조명은 정상 조명전원이 차단되면 자동으로 즉시 점등되어야 합니다."
          },
          {
            title: "측정 위치 (8.17.4)",
            icon: "fa-ruler",
            items: [
              { label: "가)", value: "호출버튼 및 비상통화장치 표시" },
              { label: "나)", value: "램프중심부로부터 2m 떨어진 수직면상" }
            ],
            note: "14.2.3.2 이 장치는 8.17.4에서 요구된 비상 조명 전원공급 장치 또는 동등한 전원공급 장치로부터 전원이 공급되어야 합니다. 비고: 일반전화 네트워크에 연결된 경우에는 14.2.3.2가 적용되지 않습니다."
          }
        ],
        responsibilityBoundary: "AI는 종전 기준의 내용을 안내하며, 적용 여부는 건축허가일 및 설치 시점에 따라 판단해야 합니다.",
        actions: [
          { label: "표준화 자료 확인하기", type: "BUTTON", actionId: "A_EMERGENCY_LIGHT_STD" }
        ]
      }
    },

    SCN_15: {
      id: "SCN_15",
      role: "INSPECTOR",
      title: "비상등 표준화 자료 안내",
      response: {
        judgementSummary: "20년 제2차 검사업무 표준화 자료에서 비상등 관련 내용이 확인됩니다.",
        infoSections: [
          {
            title: "표준화 자료 정보",
            icon: "fa-file-alt",
            items: [
              { label: "출처", value: "20년 제2차 검사업무 표준화 자료", highlight: "success" },
              { label: "관련 조항", value: "8.10.4 비상등" }
            ]
          },
          {
            title: "정상 조명에 대한 해석",
            icon: "fa-lightbulb",
            items: [
              { label: "적용 상황", value: "건물 정전으로 조명이 차단되는 경우" },
              { label: "점등 요건", value: "즉시 자동으로 점등되어야 함" }
            ],
            note: "8.10.4 비상등 [정상 조명에 대한 해석] 정상 조명 전원이 차단되는 경우란, 건물 정전으로 조명이 차단되는 경우로 적용하며, 즉시 자동으로 점등되어야 함"
          },
          {
            title: "표준화 자료 상세",
            icon: "fa-book",
            items: [
              { label: "문서명", value: "20년 제2차 검사업무 표준화 자료" },
              { label: "비상등 조항", value: "8.10.4" },
              { label: "핵심 해석", value: "정상 조명전원 차단 = 건물 정전" }
            ],
            note: "추가 표준화 내용이 필요하시면 별도 요청해 주세요."
          }
        ],
        responsibilityBoundary: "AI는 표준화 자료의 내용을 안내하며, 세부 적용 방법은 검사 기관 안내를 따릅니다.",
        actions: [
          { label: "종전 기준 확인하기", type: "BUTTON", actionId: "A_EMERGENCY_LIGHT_LEGACY" }
        ]
      }
    },

    SCN_FALLBACK: {
      id: "SCN_FALLBACK",
      role: "SYSTEM",
      title: "시나리오 매핑 실패",
      response: {
        judgementSummary: "현재 입력은 준비된 데모 시나리오 범위를 벗어난 것으로 판단됩니다.",
        actions: [
          { label: "샘플 질문 선택", type: "BUTTON", actionId: "A_FALLBACK_SAMPLES" }
        ]
      }
    }
  }
};

/**
 * 시나리오 매핑 함수
 * 입력 유형에 따라 적절한 시나리오 ID를 반환합니다.
 */
class ScenarioRouter {
  constructor(data) {
    this.routing = data.routing;
    this.scenarios = data.scenarios;
  }

  /**
   * 이미지 유형 기반 시나리오 매핑
   * @param {string} imageType - 'NUMBER_PLATE' | 'CONTROL_PANEL'
   * @returns {string} 시나리오 ID
   */
  routeByImage(imageType) {
    return this.routing.image[imageType] || this.routing.fallback;
  }

  /**
   * 텍스트 기반 시나리오 매핑 (우선순위 적용)
   * @param {string} text - 사용자 입력 텍스트
   * @returns {string} 시나리오 ID
   */
  routeByText(text) {
    const normalizedText = text.toLowerCase().trim();
    
    // 우선순위에 따라 키워드 매칭
    for (const rule of this.routing.textPriority) {
      for (const keyword of rule.keywords) {
        if (normalizedText.includes(keyword.toLowerCase())) {
          console.log(`[Router] Matched keyword: "${keyword}" → ${rule.scenario}`);
          return rule.scenario;
        }
      }
    }
    
    // 매칭 실패 시 fallback
    console.log(`[Router] No match found, using fallback`);
    return this.routing.fallback;
  }

  /**
   * 시나리오 데이터 조회
   * @param {string} scenarioId - 시나리오 ID
   * @returns {object} 시나리오 데이터
   */
  getScenario(scenarioId) {
    return this.scenarios[scenarioId] || this.scenarios.SCN_FALLBACK;
  }
}

// 전역 라우터 인스턴스 생성
const scenarioRouter = new ScenarioRouter(SCENARIOS_DATA);
