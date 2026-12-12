import React from "react";
const img = "./assets/107502e953_217f8.png";
const imgImage378 = "./assets/8b9524f465_ddefe.png";
const imgIosSignal = "./assets/79c0d18c71_f8fb2.svg";
const imgIosWifiSignal = "./assets/9fe79a40e3_8f071.svg";
const imgIosBatteryFull = "./assets/2bb547ef50_ce937.svg";
const imgBellRing = "./assets/1c1e0c9269_7a4c1.svg";
const imgEllipse = "./assets/32847bb3de_5651e.svg";
const imgCarTaxiFront = "./assets/7ca1907411_9cb36.svg";
const imgTabletennis = "./assets/ea8817e21d_ea1bb.svg";
const imgMapPin = "./assets/78922fe3c2_5b3e8.svg";
const imgBookOpen = "./assets/06f0233f57_cd9ec.svg";
const imgClock = "./assets/734c3ea61f_ad0fe.svg";
const imgEllipse1 = "./assets/8961fc7361_79663.svg";
const imgEllipse2 = "./assets/7a10ea62e1_2e192.svg";
const imgHeart = "./assets/03b55b7113_edd6c.svg";
const imgThermometer = "./assets/c2e0e15c2d_4ec96.svg";
const imgClock1 = "./assets/f7c0a83544_5d4f7.svg";
const imgHome = "./assets/80ff84490a_f3c8f.svg";
const imgChat = "./assets/aa1664b518_bb753.svg";
const imgTaxi = "./assets/03697dc6bd_87c7f.svg";
const imgHealthHeartPulse = "./assets/ac601b3a05_69b2e.svg";
const imgSettingTwo = "./assets/cc47a8142b_37be8.svg";

function Tabletennis({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[13.915px]"} data-node-id="571:1069" data-name="Tabletennis (乒乓球)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTabletennis} />
    </div>
  );
}

function Taxi({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[28px]"} data-node-id="571:1146" data-name="Taxi (出租车)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTaxi} />
    </div>
  );
}

function HealthHeartPulse({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[28px]"} data-node-id="571:1154" data-name="Health-heart-pulse (健康心电)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthHeartPulse} />
    </div>
  );
}

function SettingTwo({ className }: { className?: string }) {
  return (
    <div className={className || "relative shrink-0 size-[28px]"} data-node-id="571:1158" data-name="Setting-two (设置)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettingTwo} />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1017" data-name="乘车-主界面">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1018" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1019">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1020" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1021" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1023" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1025" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-0 pb-[8.533px] pt-[12.8px] px-[25.6px] top-[49px] w-[388px]" data-node-id="571:1027" data-name="header-bar">
        <div className="content-stretch flex gap-[10.667px] items-center relative shrink-0" data-node-id="571:1028" data-name="child-picker">
          <div className="bg-[#b9e3ff] overflow-clip relative rounded-[26.4px] shrink-0 size-[52.801px]" data-node-id="571:1029" data-name="头像-上半身">
            <div className="-translate-x-1/2 absolute h-[113px] left-[calc(50%+2.5px)] top-[-25.8px] w-[77px]" data-node-id="571:1030" data-name="人物-上半身">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[79.44%] left-[3.28%] max-w-none top-[18.67%] w-[85.46%]" src={img} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[2.133px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1031" data-name="picker-text">
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1b4332] text-[17.067px]" data-node-id="571:1032">
              Henry
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[12.8px] text-[color:var(--天蓝,#1ea6fc)]" data-node-id="571:1033">
              GPS Online
            </p>
          </div>
        </div>
        <div className="content-stretch flex items-start relative shrink-0" data-node-id="571:1034" data-name="icon-actions">
          <div className="bg-white border-2 border-[#1a6bf0] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[21.333px] shrink-0 size-[42.667px]" data-node-id="571:1035" data-name="circle-icon-btn">
            <div className="relative shrink-0 size-[21.333px]" data-node-id="571:1036" data-name="bell-ring">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBellRing} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[24px] h-[660px] items-start left-[8px] p-[19.226px] top-[123px] w-[372px]" data-node-id="571:1038" data-name="main-body">
        <div className="bg-[#f0f9ff] border border-[#1ea6fc] border-solid content-stretch drop-shadow-[0px_3.2px_4.811px_rgba(6,64,32,0.08)] flex flex-col gap-[16.021px] items-start p-[16.021px] relative rounded-[19.226px] shrink-0 w-full" data-node-id="571:1039" data-name="notification-card">
          <div className="content-stretch flex flex-col gap-[9.613px] items-start relative shrink-0 w-full" data-node-id="571:1040" data-name="dismiss-info">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1041" data-name="badge-row">
              <div className="bg-[#fee2e2] content-stretch flex gap-[3.204px] items-center px-[8.011px] py-[3.204px] relative rounded-[15.903px] shrink-0" data-node-id="571:1042" data-name="alert-badge">
                <div className="relative shrink-0 size-[4.806px]" data-node-id="571:1043" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#ef4444] text-[9.613px] whitespace-nowrap" data-node-id="571:1044">
                  School Out
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[10.414px] whitespace-nowrap" data-node-id="571:1045">
                15:30
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[3.204px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-node-id="571:1046" data-name="alert-text">
              <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[19.226px] text-[color:var(--文字深蓝,#1b2343)] whitespace-nowrap" data-node-id="571:1047">
                Henry is requesting a ride
              </p>
              <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#6b7280] text-[11.215px] w-[min-content]" data-node-id="571:1048">
                Henry has requested a ride from Children’s Palace. Review and approve the request.
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[9.613px] items-start relative shrink-0 w-full" data-node-id="571:1049" data-name="action-buttons-row">
            <div className="bg-white border-[#d1fae5] border-[0.801px] border-solid content-stretch flex flex-[1_0_0] h-[38.451px] items-center justify-center min-w-px relative rounded-[15.903px]" data-node-id="571:1050" data-name="btn-later">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.215px] whitespace-nowrap" data-node-id="571:1051">
                Later
              </p>
            </div>
            <div className="bg-[#1ea6fc] content-stretch flex flex-[1_0_0] gap-[4.806px] h-[38.451px] items-center justify-center min-w-px relative rounded-[15.903px]" data-node-id="571:1052" data-name="btn-call">
              <div className="relative shrink-0 size-[12.817px]" data-node-id="571:1053" data-name="car-taxi-front">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarTaxiFront} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[11.215px] text-white whitespace-nowrap" data-node-id="571:1055">
                Book Safe Ride
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch drop-shadow-[0px_3.2px_4.811px_rgba(6,64,32,0.08)] flex flex-col gap-[12.817px] items-start p-[12.817px] relative rounded-[16.021px] shrink-0 w-full" data-node-id="571:1056" data-name="今日日程">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[14px] whitespace-nowrap" data-node-id="571:1057">
            Today Schedule
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="571:1058" data-name="schedule-list">
            <div className="bg-white content-stretch flex gap-[12px] items-start p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="571:1059" data-name="schedule-card">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[60px]" data-node-id="571:1060" data-name="time-block">
                <div className="bg-[#2474f5] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1061" data-name="period">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1062">
                    Morning
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[16px] whitespace-nowrap" data-node-id="571:1063">
                  9:30
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[10px] whitespace-nowrap" data-node-id="571:1064">
                  - 10:30
                </p>
              </div>
              <div className="bg-[var(--天蓝,#1ea6fc)] relative self-stretch shrink-0 w-px" data-node-id="571:1065" data-name="divider" />
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-node-id="571:1066" data-name="details">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="571:1067" data-name="title-row">
                  <div className="bg-[#e8f6ff] content-stretch flex flex-col items-center justify-center relative rounded-[6px] shrink-0 size-[24px]" data-node-id="571:1068" data-name="icon">
                    <Tabletennis />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--文字深蓝,#1b2343)] whitespace-nowrap" data-node-id="571:1076">
                    Table Tennis
                  </p>
                </div>
                <div className="bg-[#f0f9ff] content-stretch flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="571:1077" data-name="location">
                  <div className="relative shrink-0 size-[12px]" data-node-id="571:1078" data-name="map-pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMapPin} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#1b4332] text-[10px] text-ellipsis whitespace-nowrap" data-node-id="571:1080">{`Hangzhou Children's Palace`}</p>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex gap-[12px] items-start p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="571:1081" data-name="schedule-card">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[60px]" data-node-id="571:1082" data-name="time-block">
                <div className="bg-[#2474f5] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1083" data-name="period">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1084">
                    Afternoon
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[16px] whitespace-nowrap" data-node-id="571:1085">
                  3:00
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[10px] whitespace-nowrap" data-node-id="571:1086">
                  - 5:00
                </p>
              </div>
              <div className="bg-[var(--天蓝,#1ea6fc)] relative self-stretch shrink-0 w-px" data-node-id="571:1087" data-name="divider" />
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-node-id="571:1088" data-name="details">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="571:1089" data-name="title-row">
                  <div className="bg-[#e8f6ff] content-stretch flex flex-col items-center justify-center relative rounded-[6px] shrink-0 size-[24px]" data-node-id="571:1090" data-name="icon">
                    <div className="relative shrink-0 size-[14px]" data-node-id="571:1091" data-name="book-open">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookOpen} />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--文字深蓝,#1b2343)] whitespace-nowrap" data-node-id="571:1093">
                    Math Class
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="571:1094" data-name="duration">
                  <div className="relative shrink-0 size-[12px]" data-node-id="571:1095" data-name="clock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[10px] whitespace-nowrap" data-node-id="571:1097">
                    2 hours
                  </p>
                </div>
                <div className="bg-[#f0f9ff] content-stretch flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[6px] shrink-0 w-full" data-node-id="571:1098" data-name="location">
                  <div className="relative shrink-0 size-[12px]" data-node-id="571:1099" data-name="map-pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMapPin} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#1b4332] text-[10px] text-ellipsis whitespace-nowrap" data-node-id="571:1101">
                    XDF Education School
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[12.82px] h-[160.505px] items-start relative shrink-0 w-full" data-node-id="571:1102" data-name="extra-modules-row">
          <div className="bg-[#f0f9ff] content-stretch drop-shadow-[0px_3.2px_4.81px_rgba(6,64,32,0.08)] flex flex-[1_0_0] flex-col gap-[10px] h-[160.505px] items-center justify-center min-w-px p-[12.82px] relative rounded-[16.02px]" data-node-id="571:1103" data-name="activity-status-card">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1104" data-name="header">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="571:1105">
                Activity
              </p>
              <div className="bg-white content-stretch flex gap-[4px] items-center px-[8.01px] py-[3.2px] relative rounded-[15.9px] shrink-0" data-node-id="571:1106" data-name="status-pill">
                <div className="relative shrink-0 size-[4.81px]" data-node-id="571:1107" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[9.61px] text-[color:var(--天蓝,#1ea6fc)] whitespace-nowrap" data-node-id="571:1108">
                  Walking
                </p>
              </div>
            </div>
            <div className="h-[127px] relative shrink-0 w-[106px]" data-node-id="571:1109" data-name="image 378">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[198.43%] left-[-113.46%] max-w-none top-[-98.43%] w-[425.04%]" src={imgImage378} />
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_3.2px_4.81px_rgba(6,64,32,0.08)] flex flex-[1_0_0] flex-col gap-[37px] h-[160.505px] items-start min-w-px p-[12.82px] relative rounded-[16.02px]" data-node-id="571:1110" data-name="vital-signs-card">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1111" data-name="header">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--文字深蓝,#1b2343)] whitespace-nowrap" data-node-id="571:1112">
                Vitals
              </p>
              <div className="bg-[var(--浅蓝,#f0f9ff)] content-stretch flex gap-[4px] items-center px-[8.01px] py-[3.2px] relative rounded-[15.9px] shrink-0" data-node-id="571:1113" data-name="status-pill">
                <div className="relative shrink-0 size-[4.81px]" data-node-id="571:1114" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[9.61px] text-black whitespace-nowrap" data-node-id="571:1115">
                  Normal
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="571:1116" data-name="content">
              <div className="content-stretch flex gap-[9.205px] items-start relative shrink-0 w-[134.63px]" data-node-id="571:1117" data-name="metrics">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2.301px] items-start min-w-px relative" data-node-id="571:1118" data-name="metric">
                  <div className="content-stretch flex gap-[4.603px] items-center relative shrink-0" data-node-id="571:1119" data-name="Frame">
                    <div className="relative shrink-0 size-[13.808px]" data-node-id="571:1120" data-name="heart">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.507px] whitespace-nowrap" data-node-id="571:1122">
                      HR
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.959px] text-[color:var(--文字深蓝,#1b2343)] whitespace-nowrap" data-node-id="571:1123">
                    72 bpm
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2.301px] items-start min-w-px relative" data-node-id="571:1124" data-name="metric">
                  <div className="content-stretch flex gap-[4.603px] items-center relative shrink-0" data-node-id="571:1125" data-name="Frame">
                    <div className="relative shrink-0 size-[13.808px]" data-node-id="571:1126" data-name="thermometer">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThermometer} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.507px] whitespace-nowrap" data-node-id="571:1128">
                      Temp
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14.959px] whitespace-nowrap" data-node-id="571:1129">
                    36.5°C
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="571:1130" data-name="timeline-container">
              <div className="relative shrink-0 size-[12px]" data-node-id="571:1131" data-name="clock">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock1} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal h-full leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.21px] w-[93px]">Last check: 15:30</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1134" />
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1135" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1136" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1137" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1138" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1140">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1141" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="571:1142" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1144">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1145" data-name="tab-用餐">
          <Taxi />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1152">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1153" data-name="tab-用餐">
          <HealthHeartPulse />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1156">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1157" data-name="tab-用餐">
          <SettingTwo />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1161">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}