/**
 * 승강기 AI 판단 보조 시스템 - 팝업/모달 데이터
 * 
 * CTA 버튼 클릭 시 표시되는 모달 내용을 정의합니다.
 * 모든 데이터는 정적이며, 외부 API 호출 없음.
 */

const POPUPS_DATA = {
  meta: {
    version: "1.0",
    type: "demo-cta-popups",
    note: "Button click opens a modal with static, judgement-oriented follow-up. No external calls."
  },

  uiDefaults: {
    modal: {
      size: "md",
      primaryCta: { label: "확인", action: "CLOSE" },
      secondaryCta: { label: "닫기", action: "CLOSE" }
    }
  },

  actions: {
    A_MGR_SCHEDULE: {
      actionId: "A_MGR_SCHEDULE",
      ui: "MODAL",
      title: "검사 일정 확인",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "현재 정보만으로는 '정확한 도래일'을 확정하기 어렵습니다. 일반적으로는 최근 검사일과 검사 주기(정기/정밀/자체점검 체계)에 따라 도래 시점을 산정합니다."
          },
          {
            type: "BULLETS",
            items: [
              "최근 검사 완료 기록이 있으면: 당장 조치가 필요하지 않을 수 있습니다.",
              "도래 시점이 임박하면: 일정 협의 및 서류 준비가 필요할 수 있습니다.",
              "현장 변경(개조/용도 변경)이 있으면: 일정 산정 방식이 달라질 수 있습니다."
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "데모에서는 '일정 산정 로직'만 보여줍니다. 실제 신청/확정은 관할 기관 절차를 따릅니다."
          }
        ]
      }
    },

    A_MGR_APPLY: {
      actionId: "A_MGR_APPLY",
      ui: "MODAL",
      title: "검사 신청 절차 보기",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "검사 신청은 보통 '대상 확인 → 서류 준비 → 일정 조율 → 신청 접수' 흐름으로 진행됩니다. 다만 관할 기관/검사기관에 따라 접수 방식과 요구 서류가 달라질 수 있습니다."
          },
          {
            type: "NUMBERED",
            items: [
              "검사 대상 여부 및 도래 시점 확인",
              "승강기 기본 정보(설치/유지관리 정보) 확인",
              "검사기관 일정 가용 여부 확인",
              "신청 접수 및 일정 확정"
            ]
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "데모에서는 실제 접수/확정 기능은 제공하지 않습니다. '절차 안내'만 수행합니다."
          }
        ]
      }
    },

    A_MGR_PAY: {
      actionId: "A_MGR_PAY",
      ui: "MODAL",
      title: "수수료 납부 방법 확인",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "수수료 납부는 검사 신청과 연동되는 경우가 많습니다. 납부 방식은 기관별로 상이할 수 있으므로 '안내된 채널'을 우선 확인하는 것이 안전합니다."
          },
          {
            type: "BULLETS",
            items: [
              "납부 방식 예시: 온라인 결제, 계좌이체, 고지서 납부",
              "납부 시점: 신청 전/후 중 기관 안내에 따름",
              "주의: 동일 건 중복 납부 여부 확인 필요"
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "데모에서는 결제/정산을 수행하지 않고, 납부 '가이드'만 표시합니다."
          }
        ]
      }
    },

    A_MGR_NOTIFY: {
      actionId: "A_MGR_NOTIFY",
      ui: "MODAL",
      title: "검사 도래 알림 설정",
      showToast: true,
      toastMessage: "알림이 설정되었습니다.",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "알림은 '도래 리스크'를 줄이기 위한 장치입니다. 실제 운영에서는 도래일 기준 N일 전에 1~2회 알림을 보내는 방식이 일반적입니다."
          },
          {
            type: "BULLETS",
            items: [
              "추천 알림 타이밍: D-30, D-7",
              "알림 내용: 도래 시점, 준비 체크리스트, 신청 링크",
              "예외: 개조/정지/용도 변경 시 알림 기준 재설정 필요"
            ]
          },
          {
            type: "CALLOUT",
            tone: "SUCCESS",
            text: "데모에서는 '알림 설정됨' 토스트를 띄우고 종료합니다."
          }
        ]
      }
    },

    A_SELF_CHECKLIST: {
      actionId: "A_SELF_CHECKLIST",
      ui: "MODAL",
      title: "점검 체크리스트",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "자체점검은 '이상 징후를 조기에 발견'하는 것이 목적입니다. 아래 체크리스트는 현장 점검 흐름을 단순화한 데모 버전입니다."
          },
          {
            type: "CHECKLIST",
            items: [
              { label: "승강장문/문틀 상태 확인(틈새, 이음부, 이탈)", severityHint: "MED" },
              { label: "도어 동작(열림/닫힘) 이상 유무", severityHint: "MED" },
              { label: "이상 소음/진동 발생 여부", severityHint: "LOW" },
              { label: "경고 표시/이상 알람 여부", severityHint: "HIGH" }
            ]
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "안전 관련 이상이 의심되면 즉시 운행 제한 후 유지관리업체 확인이 필요할 수 있습니다."
          }
        ]
      }
    },

    A_SELF_EVIDENCE: {
      actionId: "A_SELF_EVIDENCE",
      ui: "MODAL",
      title: "관련 기준 원문 보기(요약)",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "데모에서는 원문 전체를 제공하지 않고, '기준이 존재한다'는 점을 확인하기 위한 요약 형태로만 표시합니다."
          },
          {
            type: "BULLETS",
            items: [
              "자체점검 항목은 정기적으로 수행되어야 합니다.",
              "승강장문 및 틈새 상태는 주기 점검 대상에 포함됩니다.",
              "이상 발견 시 조치 및 기록이 필요할 수 있습니다."
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "실제 서비스에서는 관할 규정/내부 SOP에 맞춰 원문 링크 또는 문서 뷰어로 확장 가능합니다."
          }
        ]
      }
    },

    A_INCIDENT_CHECKLIST: {
      actionId: "A_INCIDENT_CHECKLIST",
      ui: "MODAL",
      title: "사고 대응 체크리스트",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "사고 대응은 '인명 안전 확보 → 통제 → 신고/통보 → 점검 → 재가동' 순서가 기본입니다. 상황에 따라 우선순위가 달라질 수 있습니다."
          },
          {
            type: "NUMBERED",
            items: [
              "즉시 운행 중지 및 출입 통제",
              "탑승자 유무 확인(갇힘 의심 시 구조 절차 우선)",
              "필요 시 119 등 긴급 구조 요청",
              "유지관리업체 및 안전관리자 통보",
              "점검/조치 완료 확인 후 재가동"
            ]
          },
          {
            type: "CALLOUT",
            tone: "DANGER",
            text: "조치 이전 임의 재가동은 2차 사고로 이어질 수 있으므로 금지하는 것이 안전합니다."
          }
        ]
      }
    },

    A_INCIDENT_CONTACT: {
      actionId: "A_INCIDENT_CONTACT",
      ui: "MODAL",
      title: "긴급 연락 절차 확인(데모)",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "데모에서는 연락 체계를 '예시'로만 제공합니다. 실제 운영에서는 건물/기관별 연락망을 적용해야 합니다."
          },
          {
            type: "BULLETS",
            items: [
              "1순위: 119(인명 구조 필요 시)",
              "2순위: 유지관리업체(현장 출동 요청)",
              "3순위: 안전관리자/관리사무소(현장 통제 및 기록)"
            ]
          }
        ]
      }
    },

    A_INSP_GUIDE_IMAGE: {
      actionId: "A_INSP_GUIDE_IMAGE",
      ui: "MODAL",
      size: "lg",
      title: "MHC2(ENTA, META) 검사업무 가이드",
      body: {
        sections: [
          {
            type: "IMAGE",
            src: "https://www.genspark.ai/api/files/s/qo6zNj2C",
            alt: "MHC2(ENTA, META) 모델별 운전방법 및 안전라인 검사업무 가이드",
            caption: "한국승강기안전공단 - 모델별 운전방법 및 안전라인 검사업무 가이드"
          }
        ]
      }
    },

    A_INSP_GUIDE: {
      actionId: "A_INSP_GUIDE",
      ui: "MODAL",
      title: "MHC2(ENTA, META) 검사 업무 가이드",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "티케이엘리베이터코리아 MHC2(ENTA, META) 모델에 대한 검사 업무 가이드입니다."
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["제조사", "티케이엘리베이터코리아"],
              ["모델명", "MHC2 (ENTA, META)"],
              ["제어반 유형", "머신룸리스(MRL) 타입"],
              ["적용 기준", "KS B 6944"]
            ]
          },
          {
            type: "NUMBERED",
            items: [
              "제어반 외함 및 도장 상태 확인",
              "주회로 차단기 및 접촉기 동작 상태 점검",
              "안전회로(세이프티 체인) 연속성 확인",
              "비상정지장치 작동 테스트",
              "인버터 및 전원부 이상 유무 확인",
              "배선 상태 및 단자 체결 상태 점검"
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "상세 검사 절차는 제조사 매뉴얼 및 검사 기준을 참조하시기 바랍니다."
          }
        ]
      }
    },

    A_INSP_CHECKLIST: {
      actionId: "A_INSP_CHECKLIST",
      ui: "MODAL",
      title: "MHC2 모델 점검 체크리스트",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "MHC2(ENTA, META) 모델 검사 시 확인해야 할 주요 점검 항목입니다."
          },
          {
            type: "CHECKLIST",
            items: [
              { label: "제어반 외함 상태 (변형, 부식, 도장 상태)", severityHint: "MED" },
              { label: "주회로 차단기(MCCB) 정격 및 동작 상태", severityHint: "HIGH" },
              { label: "접촉기(MC) 접점 마모 상태", severityHint: "HIGH" },
              { label: "안전회로 연속성 및 바이패스 여부", severityHint: "HIGH" },
              { label: "비상정지버튼 동작 확인", severityHint: "HIGH" },
              { label: "인버터 에러 코드 및 이력 확인", severityHint: "MED" },
              { label: "배선 피복 상태 및 단자 체결력", severityHint: "MED" },
              { label: "접지 상태 확인", severityHint: "HIGH" }
            ]
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "HIGH 항목은 안전과 직결되므로 반드시 확인이 필요합니다."
          }
        ]
      }
    },

    A_INSP_CRITERIA: {
      actionId: "A_INSP_CRITERIA",
      ui: "MODAL",
      title: "적용 가능 검사 기준 확인(판단형)",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "제어반 외형만으로 기준을 확정하기는 어렵습니다. 다만 설치 시점과 개조 이력에 따라 '종전 기준 중심' 또는 '표준화 기준 병행' 가능성을 판단할 수 있습니다."
          },
          {
            type: "BULLETS",
            items: [
              "설치 시점이 표준화 이전이면: 종전 기준 중심 가능성이 있습니다.",
              "안전 관련 개조/부품 교체가 있으면: 일부 항목 병행 적용 가능성이 있습니다.",
              "현장 기록(설치 연도/개조 이력)이 확인되면 판단 정확도가 올라갑니다."
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "데모에서는 '기준 확정'이 아니라 '적용 가능성 판단'만 제공합니다."
          }
        ]
      }
    },

    A_INSP_VERIFY: {
      actionId: "A_INSP_VERIFY",
      ui: "MODAL",
      title: "추가 확인 필요 항목 보기",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "정확한 모델/기준 확정을 위해서는 최소한 다음 항목이 추가로 확인되어야 합니다."
          },
          {
            type: "CHECKLIST",
            items: [
              { label: "설치 연도(표준화 적용 시점 판단)", severityHint: "HIGH" },
              { label: "개조/부품 교체 이력(병행 적용 여부 판단)", severityHint: "HIGH" },
              { label: "제조사/모델명 표기(명판/문서)", severityHint: "MED" },
              { label: "최근 검사 결과(불합격/지적사항)", severityHint: "MED" }
            ]
          }
        ]
      }
    },

    A_INSP_FAILFLOW: {
      actionId: "A_INSP_FAILFLOW",
      ui: "MODAL",
      title: "불합격 유형별 절차 확인",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "불합격 이후 절차는 '중대 결함'인지 '일반 불합격'인지에 따라 달라질 수 있습니다. 데모에서는 운영 원칙 중심으로만 안내합니다."
          },
          {
            type: "BULLETS",
            items: [
              "중대 결함 가능 시: 즉시 운행 제한 → 조치 완료 후 재검사",
              "일반 불합격 가능 시: 보완 조치 → 일정 협의 후 재검사",
              "기한/범위는 관할 기관 판단이 최우선입니다."
            ]
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "기한 미준수 시 추가 행정 조치가 발생할 수 있으므로 사전 협의가 필요할 수 있습니다."
          }
        ]
      }
    },

    A_INSP_COMPARE: {
      actionId: "A_INSP_COMPARE",
      ui: "MODAL",
      title: "기준 상세 비교 보기(요약)",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "데모에서는 종전/표준화 기준의 '적용 원칙'만 비교합니다. 실제 항목별 상세는 기관 문서 체계에 따라 제공되어야 합니다."
          },
          {
            type: "TABLE",
            columns: ["구분", "종전 기준", "표준화 기준"],
            rows: [
              ["적용 대상", "기존 설치 중심", "표준화 이후 설치/개조 중심"],
              ["운영 원칙", "기존 구조 유지", "안전 강화 항목 중심"],
              ["현장 적용", "기본 적용", "필요 시 병행"]
            ]
          }
        ]
      }
    },

    A_FALLBACK_SAMPLES: {
      actionId: "A_FALLBACK_SAMPLES",
      ui: "MODAL",
      title: "샘플 질문 선택",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "데모에서는 아래 샘플로 시나리오가 100% 재현됩니다."
          },
          {
            type: "SAMPLE_BUTTONS",
            items: [
              { label: "자체점검 기준이 어떻게 되나요?", scenario: "SCN_03" },
              { label: "엘리베이터가 갑자기 멈췄어요", scenario: "SCN_04" },
              { label: "검사 신청은 어떻게 하나요?", scenario: "SCN_02" },
              { label: "불합격 후 재검사 기한이 언제인가요?", scenario: "SCN_06" },
              { label: "승강기는 전체 몇 대야?", scenario: "SCN_07" },
              { label: "시군구별 보유 현황 알려줘", scenario: "SCN_08" },
              { label: "승강기 인증을 받으려면 어떻게 해야 해?", scenario: "SCN_09" },
              { label: "안전관리자 교육 받으려면 어디서 받아야 해?", scenario: "SCN_10" },
              { label: "승강기 중대 사고가 발생했을 때는 어떻게 해야 해?", scenario: "SCN_11" },
              { label: "불합격 승강기 안전검사 기한 알려줘", scenario: "SCN_12" },
              { label: "비상등 관련 검사기준 알려줘", scenario: "SCN_13" },
              { label: "비상등 종전기준은?", scenario: "SCN_14" },
              { label: "비상등 표준화 자료 확인해줘", scenario: "SCN_15" }
            ]
          }
        ]
      }
    },

    A_STAT_REGION: {
      actionId: "A_STAT_REGION",
      ui: "MODAL",
      title: "지역별 통계 보기",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "전국 시도별 승강기 보유 현황입니다. 2025년 9월 말 기준 데이터입니다."
          },
          {
            type: "TABLE",
            columns: ["시도", "보유 대수", "비율"],
            rows: [
              ["경기도", "213,567대", "24.2%"],
              ["서울특별시", "198,432대", "22.5%"],
              ["부산광역시", "62,341대", "7.1%"],
              ["인천광역시", "51,234대", "5.8%"],
              ["대구광역시", "38,921대", "4.4%"],
              ["기타 시도", "316,836대", "36.0%"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "상세 시군구별 데이터는 국가승강기정보센터에서 확인 가능합니다."
          }
        ]
      }
    },

    A_STAT_PORTAL: {
      actionId: "A_STAT_PORTAL",
      ui: "MODAL",
      title: "통계로 보는 승강기",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "국가승강기정보센터에서 제공하는 '통계로 보는 승강기' 페이지에서 다양한 승강기 통계를 확인하실 수 있습니다."
          },
          {
            type: "BULLETS",
            items: [
              "전국 승강기 보유 현황 (시도별/시군구별)",
              "기종별 승강기 현황 (엘리베이터/에스컬레이터/기타)",
              "연도별 승강기 증가 추이",
              "검사 현황 및 합격률 통계",
              "사고 현황 통계"
            ]
          },
          {
            type: "CALLOUT",
            tone: "SUCCESS",
            text: "데모에서는 실제 페이지 연결을 제공하지 않습니다. 실제 서비스에서는 해당 페이지로 바로 이동할 수 있습니다."
          }
        ]
      }
    },

    A_STAT_TOTAL: {
      actionId: "A_STAT_TOTAL",
      ui: "MODAL",
      title: "전체 통계 보기",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "2025년 9월 말 기준, 전국 승강기 현황입니다."
          },
          {
            type: "TABLE",
            columns: ["구분", "대수", "비율"],
            rows: [
              ["엘리베이터", "756,892대", "85.9%"],
              ["에스컬레이터", "35,241대", "4.0%"],
              ["휠체어리프트", "45,123대", "5.1%"],
              ["기타 승강기", "44,075대", "5.0%"],
              ["합계", "881,331대", "100%"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "데이터 출처: 국가승강기정보센터 (2025년 9월 말 기준)"
          }
        ]
      }
    },

    A_CERT_PROCEDURE: {
      actionId: "A_CERT_PROCEDURE",
      ui: "MODAL",
      title: "승강기 인증 절차 상세",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "승강기 안전 인증은 승강기안전기술원에서 실시하고 있으며, 인증 절차는 다음과 같은 단계로 진행됩니다."
          },
          {
            type: "NUMBERED",
            items: [
              "인증 신청서 제출: 필요 서류를 구비하여 인증 신청",
              "서류 검토 및 접수: 제출 서류의 적합성 검토",
              "기술 심사 및 시험: 기술적 요건 충족 여부 확인",
              "인증서 발급: 심사 통과 시 인증서 발급"
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "안내드린 내용의 공식 출처는 승강기안전기술원 인증 절차 페이지입니다."
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "데모에서는 실제 인증 신청/접수 기능을 제공하지 않으며, 절차 안내만 수행합니다."
          }
        ]
      }
    },

    A_CERT_CONTACT: {
      actionId: "A_CERT_CONTACT",
      ui: "MODAL",
      title: "승강기 인증 문의처",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "승강기 인증 관련 추가 문의 사항은 아래 연락처로 문의하실 수 있습니다."
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["기관명", "한국승강기안전공단"],
              ["담당 부서", "인증총괄실"],
              ["전화번호", "055-940-9951"],
              ["공식 웹사이트", "승강기안전기술원"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "SUCCESS",
            text: "인증 유형별 상세 요건 및 필요 서류는 공식 홈페이지에서 확인하실 수 있습니다."
          }
        ]
      }
    },

    A_EDU_APPLY: {
      actionId: "A_EDU_APPLY",
      ui: "MODAL",
      title: "안전관리자 교육 신청 방법",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "안전관리자 교육은 승강기교육센터 홈페이지에서 신청 및 수강이 가능합니다."
          },
          {
            type: "NUMBERED",
            items: [
              "승강기교육센터 홈페이지 접속",
              "회원가입 및 로그인",
              "교육 과정 선택 (온라인/현장)",
              "교육 일정 확인 및 신청",
              "수강료 결제 (해당 시)",
              "교육 수강 및 수료증 발급"
            ]
          },
          {
            type: "TABLE",
            columns: ["교육 유형", "대상", "주기"],
            rows: [
              ["신규 교육", "신규 선임 안전관리자", "선임 후 3개월 이내"],
              ["보수 교육", "기존 안전관리자", "3년마다"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "온라인 교육과 현장 교육이 모두 제공되며, 교육 일정과 대상자별 과정은 홈페이지에서 확인하실 수 있습니다."
          }
        ]
      }
    },

    A_EDU_NOTIFY: {
      actionId: "A_EDU_NOTIFY",
      ui: "MODAL",
      showToast: true,
      toastMessage: "교육 일정 알림이 설정되었습니다.",
      title: "교육 일정 알림 설정",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "교육 일정 알림을 설정하면 교육 도래 시점에 미리 안내를 받으실 수 있습니다."
          },
          {
            type: "BULLETS",
            items: [
              "추천 알림 타이밍: 교육 만료 D-60, D-30, D-7",
              "알림 내용: 교육 만료 시점, 신청 가능 과정, 신청 링크",
              "안전관리자 보수 교육은 3년 주기로 이수해야 합니다."
            ]
          },
          {
            type: "CALLOUT",
            tone: "SUCCESS",
            text: "데모에서는 '알림 설정됨' 토스트를 띄우고 종료합니다."
          }
        ]
      }
    },

    A_ACCIDENT_REPORT: {
      actionId: "A_ACCIDENT_REPORT",
      ui: "MODAL",
      title: "승강기 사고 신고 절차",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "승강기 안전관리법 시행규칙 제69조에 따라, 중대한 사고 또는 고장 발생 시 관리주체는 지체 없이 공단에 보고해야 합니다."
          },
          {
            type: "NUMBERED",
            items: [
              "즉시 운행 중지 및 현장 보존",
              "관련 자료(영상, 기록 등) 확보 및 보존",
              "국가승강기정보센터 홈페이지 접속",
              "사고 신고 메뉴에서 온라인 신고 진행",
              "신고 접수 확인 및 후속 안내 대기"
            ]
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["신고 채널", "국가승강기정보센터 홈페이지"],
              ["신고 방법", "온라인 사고 신고"],
              ["법적 근거", "승강기 안전관리법 시행규칙 제69조"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "DANGER",
            text: "사고 신고 지연 또는 미신고 시 행정 처분이 발생할 수 있으므로 지체 없이 신고해야 합니다."
          }
        ]
      }
    },

    A_REINSP_APPLY: {
      actionId: "A_REINSP_APPLY",
      ui: "MODAL",
      title: "재검사 신청 안내",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "불합격 판정을 받은 승강기는 보완 조치 완료 후 재검사를 신청해야 합니다."
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["법적 근거", "승강기 안전관리법 시행규칙 제56조"],
              ["재검사 기한", "불합격일로부터 4개월 이내"],
              ["신청 방법", "검사 기관에 재검사 신청"]
            ]
          },
          {
            type: "NUMBERED",
            items: [
              "불합격 항목 확인 및 보완 조치 계획 수립",
              "유지관리업체를 통한 보완 조치 실시",
              "보완 조치 완료 확인",
              "검사 기관에 재검사 신청",
              "재검사 실시 및 합격 판정"
            ]
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "4개월 이내에 재검사를 받지 않으면 추가 행정 조치가 발생할 수 있으므로 기한 내 재검사를 완료하시기 바랍니다."
          }
        ]
      }
    },

    A_LEGACY_STANDARD: {
      actionId: "A_LEGACY_STANDARD",
      ui: "MODAL",
      title: "종전 기준 안내",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "종전 기준은 표준화 이전에 설치된 승강기에 적용되는 검사 기준입니다."
          },
          {
            type: "TABLE",
            columns: ["구분", "내용"],
            rows: [
              ["적용 대상", "표준화 기준 시행 이전 설치된 승강기"],
              ["기준 특성", "설치 당시 기준을 기본으로 적용"],
              ["비상등 관련", "종전 기준에서도 비상등 조도 및 지속시간 요건 존재"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "종전 기준의 구체적인 내용은 설치 연도 및 당시 적용 기준에 따라 달라질 수 있습니다. 상세 내용은 검사 기관에 문의하시기 바랍니다."
          }
        ]
      }
    },

    A_STANDARD_DOC: {
      actionId: "A_STANDARD_DOC",
      ui: "MODAL",
      title: "표준화 자료 안내",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "표준화 자료는 현행 엘리베이터 안전기준(KS B 6944)을 기반으로 합니다."
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["기준명", "엘리베이터 안전기준 (KS B 6944)"],
              ["비상등 조항", "8.10.4"],
              ["조도 요건", "5 lx 이상"],
              ["지속시간", "1시간 이상"],
              ["전원 방식", "자동 재충전 비상전원공급장치"]
            ]
          },
          {
            type: "BULLETS",
            items: [
              "카 내부 및 카 지붕의 비상통화장치 작동 버튼 조명",
              "카 바닥 위 1m 지점의 카 중심부 조명",
              "카 지붕 바닥 위 1m 지점의 카 지붕 중심부 조명",
              "정상 조명전원 차단 시 즉시 자동 점등"
            ]
          },
          {
            type: "CALLOUT",
            tone: "SUCCESS",
            text: "표준화 자료의 전체 내용은 국가표준인증종합정보센터에서 확인하실 수 있습니다."
          }
        ]
      }
    },

    A_EMERGENCY_LIGHT_STD: {
      actionId: "A_EMERGENCY_LIGHT_STD",
      ui: "MODAL",
      title: "비상등 표준화 자료 상세",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "20년 제2차 검사업무 표준화 자료에서 비상등(8.10.4)에 대한 해석 내용입니다."
          },
          {
            type: "TABLE",
            columns: ["항목", "내용"],
            rows: [
              ["문서명", "20년 제2차 검사업무 표준화 자료"],
              ["관련 조항", "8.10.4 비상등"],
              ["핵심 해석", "정상 조명 전원 차단 = 건물 정전"],
              ["점등 요건", "즉시 자동으로 점등"]
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "8.10.4 비상등 [정상 조명에 대한 해석] 정상 조명 전원이 차단되는 경우란, 건물 정전으로 조명이 차단되는 경우로 적용하며, 즉시 자동으로 점등되어야 합니다."
          },
          {
            type: "CALLOUT",
            tone: "WARNING",
            text: "추가 표준화 내용이 필요하시면 별도 요청해 주세요."
          }
        ]
      }
    },

    A_EMERGENCY_LIGHT_LEGACY: {
      actionId: "A_EMERGENCY_LIGHT_LEGACY",
      ui: "MODAL",
      title: "비상등 종전기준 상세",
      body: {
        sections: [
          {
            type: "PARAGRAPH",
            text: "비상등에 대한 종전 기준 및 시행 기준을 안내합니다."
          },
          {
            type: "TABLE",
            columns: ["구분", "조항", "조도 요건", "비고"],
            rows: [
              ["2013.09.15 전 건축허가분", "3.1.6(13)", "램프중심 2m 수직면 1Lux 이상", "자동차용/화물용(카내 조작반 無) 예외"],
              ["2013.09.15 전 건축허가분", "4.1.2(11)", "램프중심 2m 수직면 1Lux 이상", "작동상태 양호 확인"],
              ["2013.09.15부터 시행", "8.17.4", "2 lx 이상, 1시간", "자동 재충전 예비전원공급장치"]
            ]
          },
          {
            type: "NUMBERED",
            items: [
              "3.1.6(13): 정전 시 램프중심부로부터 2m 떨어진 수직면에서 1Lux 이상 확보 가능한 예비조명장치 (자동차용/화물용 예외)",
              "4.1.2(11): 정전 시 램프중심부로부터 2m 떨어진 수직면상의 조도를 1Lux 이상 비출 수 있는 예비조명장치 작동상태 양호 확인",
              "8.17.4: 정상 조명전원 차단 시 2 lx 이상, 1시간 동안 전원 공급되는 자동 재충전 예비전원공급장치, 즉시 자동 점등",
              "14.2.3.2: 8.17.4 비상 조명 전원공급 장치 또는 동등한 전원공급 장치로부터 전원 공급 (일반전화 네트워크 연결 시 미적용)"
            ]
          },
          {
            type: "BULLETS",
            items: [
              "측정 위치 (8.17.4): 가) 호출버튼 및 비상통화장치 표시, 나) 램프중심부로부터 2m 떨어진 수직면상"
            ]
          },
          {
            type: "CALLOUT",
            tone: "INFO",
            text: "적용 기준은 건축허가일 및 설치 시점에 따라 달라집니다. 정확한 적용 기준은 검사 기관에 문의하시기 바랍니다."
          }
        ]
      }
    }
  }
};

/**
 * 팝업 데이터 조회 함수
 * @param {string} actionId - 액션 ID
 * @returns {object|null} 팝업 데이터
 */
function getPopupData(actionId) {
  return POPUPS_DATA.actions[actionId] || null;
}
