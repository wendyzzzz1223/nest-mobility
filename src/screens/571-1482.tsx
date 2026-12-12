import React from "react";
const imgSettingTwo = "./assets/a9d366c082_37be8.svg";
const imgHealthHeartPulse = "./assets/007e174997_69b2e.svg";
const imgTaxi = "./assets/c25222aa85_87c7f.svg";
const imgLiveStreamContainer = "./assets/cd3e35448a_46306.png";
const imgIosSignal = "./assets/ced64b6481_f8fb2.svg";
const imgIosWifiSignal = "./assets/6f3d6e1aa4_8f071.svg";
const imgIosBatteryFull = "./assets/6f9d35f670_ce937.svg";
const imgChevronLeft = "./assets/bdcb580135_eb0e6.svg";
const imgEllipse = "./assets/29295b6167_b3cd8.svg";
const imgVideo = "./assets/e7b2bb3252_77af7.svg";
const imgBellRing = "./assets/c06a38d349_5c21a.svg";
const imgHome = "./assets/190f1abd82_f3c8f.svg";
const imgChat = "./assets/73d51155a4_bb753.svg";

function SettingTwo({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="571:1158" data-name="Setting-two (设置)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettingTwo} />
    </div>
  );
}

function HealthHeartPulse({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="571:1154" data-name="Health-heart-pulse (健康心电)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthHeartPulse} />
    </div>
  );
}

function Taxi({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="571:1146" data-name="Taxi (出租车)">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTaxi} />
    </div>
  );
}

export default function Component5() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1482" data-name="乘车-打车5">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1483" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1484">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1485" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1486" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1488" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1490" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1492" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1493" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1494" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1495" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.552px] whitespace-nowrap" data-node-id="571:1497">
            Live Monitor
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1498" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1499" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1500" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1501" data-name="step-bar-1" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1502" data-name="step-bar-2" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1503" data-name="step-bar-2" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1504" data-name="step-bar-2" />
          <div className="bg-[var(--灰色,#e7e7e7)] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1505" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-center justify-center left-px top-[141px] w-[392px]" data-node-id="571:1506" data-name="screen-content">
        <div className="content-stretch flex flex-col h-[253.532px] items-start justify-between p-[15.602px] relative shrink-0 w-full" data-node-id="571:1507" data-name="live-stream-container">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLiveStreamContainer} />
          <div className="content-stretch flex h-[15px] items-center justify-between relative shrink-0 w-full" data-node-id="571:1508" data-name="overlay-header">
            <div className="bg-[#ef4444] content-stretch flex gap-[5.851px] items-center px-[7.801px] py-[3.9px] relative rounded-[9.679px] shrink-0" data-node-id="571:1509" data-name="live-badge">
              <div className="relative shrink-0 size-[5.851px]" data-node-id="571:1510" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10.726px] text-white whitespace-nowrap" data-node-id="571:1511">
                LIVE · In-Car Cam
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[19.502px] items-start p-[23.403px] relative shrink-0 w-full" data-node-id="571:1512" data-name="main-body">
          <div className="[word-break:break-word] bg-white content-stretch drop-shadow-[0px_3.896px_5.856px_rgba(6,64,32,0.08)] flex flex-col gap-[11.701px] items-start leading-[normal] not-italic p-[15.602px] relative rounded-[15.602px] shrink-0 w-full whitespace-nowrap" data-node-id="571:1513" data-name="telemetry-info">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1514" data-name="row-0">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.652px]" data-node-id="571:1515">
                Speed
              </p>
              <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#1b4332] text-[15.602px]" data-node-id="571:1516">
                35 km/h
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1517" data-name="row-1">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.652px]" data-node-id="571:1518">
                ETA
              </p>
              <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#1ea6fc] text-[15.602px]" data-node-id="571:1519">
                15:52 (8 min)
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1520" data-name="row-2">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.652px]" data-node-id="571:1521">
                Distance
              </p>
              <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#1b4332] text-[15.602px]" data-node-id="571:1522">
                2.8 / 4.2 km
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_3.896px_5.856px_rgba(6,64,32,0.08)] flex flex-col items-start p-[11.701px] relative rounded-[15.602px] shrink-0 w-full" data-node-id="571:1523" data-name="mini-map-card">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[13.652px] whitespace-nowrap" data-node-id="571:1524">
              Current Location
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_7.594px_7.606px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] gap-[7.603px] h-[49.42px] items-center justify-center relative rounded-[23.584px] shrink-0 to-[#1ea6fc] w-[336.435px]" data-node-id="571:1525" data-name="button">
          <div className="relative shrink-0 size-[15.206px]" data-node-id="571:1526" data-name="video">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVideo} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.256px] text-white whitespace-nowrap" data-node-id="571:1528">
            Start Trip Monitor
          </p>
        </div>
        <div className="content-stretch flex flex-col items-start p-[23.403px] relative shrink-0 w-full" data-node-id="571:1529" data-name="bottom-cta">
          <div className="bg-white border-[#1ea6fc] border-[0.973px] border-solid content-stretch flex gap-[7.781px] h-[50.706px] items-center justify-center relative rounded-[24.136px] shrink-0 w-full" data-node-id="571:1530" data-name="button">
            <div className="relative shrink-0 size-[15.602px]" data-node-id="571:1531" data-name="bell-ring">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBellRing} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.627px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1533">
              Emergency SOS
            </p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1534" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1535" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1536" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1537" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1539">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1540" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:104" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1543">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1544" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1546">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1547" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1549">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1550" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1552">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}