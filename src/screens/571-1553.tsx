import React from "react";
const imgSettingTwo = "./assets/47454fe182_37be8.svg";
const imgHealthHeartPulse = "./assets/b7467acc64_69b2e.svg";
const imgTaxi = "./assets/5040a8eb4c_87c7f.svg";
const imgImage381 = "./assets/29fb4ea8ff_07919.png";
const imgIosSignal = "./assets/bc1c20d08a_f8fb2.svg";
const imgIosWifiSignal = "./assets/698c7615d2_8f071.svg";
const imgIosBatteryFull = "./assets/956a125873_ce937.svg";
const imgChevronLeft = "./assets/d7c6427de6_eb0e6.svg";
const imgStar = "./assets/909edf6d3a_5ca86.svg";
const imgClockArrowUp = "./assets/d5392907ef_00185.svg";
const imgLine1 = "./assets/b3d57e70c1_a4f79.svg";
const imgLine = "./assets/0ba4ca65dd_4b102.svg";
const imgHome = "./assets/3da371e862_f3c8f.svg";
const imgChat = "./assets/97f44170a9_bb753.svg";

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

export default function Component6() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1553" data-name="乘车-打车6">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1554" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1555">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1556" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1557" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1559" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1561" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1563" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1564" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1565" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1566" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.522px] whitespace-nowrap" data-node-id="571:1568">
            Trip Complete
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1569" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1570" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1571" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1572" data-name="step-bar-1" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1573" data-name="step-bar-2" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1574" data-name="step-bar-2" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1575" data-name="step-bar-2" />
          <div className="bg-[var(--天蓝,#1ea6fc)] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1576" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[-3px] pb-[23.363px] px-[23.363px] top-[160px] w-[391.332px]" data-node-id="571:1577" data-name="main-body">
        <div className="h-[134px] relative shrink-0 w-[215px]" data-node-id="571:1578" data-name="image 381">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[106.97%] left-[0.08%] max-w-none top-[-0.12%] w-full" src={imgImage381} />
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center pb-[9.735px] pt-[19.469px] relative shrink-0 w-full" data-node-id="571:1579" data-name="success-illustration">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[5.841px] items-center leading-[normal] not-italic relative shrink-0 text-center w-full whitespace-nowrap" data-node-id="571:1580" data-name="msg">
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#0f172a] text-[23.363px]" data-node-id="571:1581">
              Henry Arrived Safely
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.628px]" data-node-id="571:1582">
              Delivered at 15:52 · Trip complete
            </p>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[11.682px] items-start left-px p-[23.363px] top-[618px] w-[391.332px]" data-node-id="571:1583" data-name="bottom-cta">
        <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_7.778px_7.791px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] gap-[7.788px] h-[50.62px] items-center justify-center relative rounded-[24.157px] shrink-0 to-[#1ea6fc] w-full" data-node-id="571:1584" data-name="button">
          <div className="relative shrink-0 size-[15.575px]" data-node-id="571:1585" data-name="star">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.602px] text-white whitespace-nowrap" data-node-id="571:1587">
            Rate Trip
          </p>
        </div>
        <div className="bg-white border-[#e7e7e7] border-[0.973px] border-solid content-stretch flex gap-[7.788px] h-[50.62px] items-center justify-center relative rounded-[24.157px] shrink-0 w-full" data-node-id="571:1588" data-name="button">
          <div className="relative shrink-0 size-[15.575px]" data-node-id="571:1589" data-name="clock-arrow-up">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClockArrowUp} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14.602px] whitespace-nowrap" data-node-id="571:1591">
            View Details
          </p>
        </div>
      </div>
      <div className="absolute bg-white drop-shadow-[0px_3.889px_5.846px_rgba(6,64,32,0.08)] h-[222px] left-[23px] rounded-[19.469px] top-[396px] w-[345px]" data-node-id="571:1592" data-name="journey-overview-card">
        <p className="[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[19.47px] not-italic text-[#1b4332] text-[14.602px] top-[19.47px] whitespace-nowrap" data-node-id="571:1593">
          Trip Bill
        </p>
        <div className="absolute content-stretch flex gap-[9px] items-center justify-center left-[38.53px] top-[50.38px] w-[236px]" data-node-id="571:1594" data-name="time-block">
          <div className="bg-[#1f86e7] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1595" data-name="period">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1596">
              Start
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[189px]" data-node-id="571:1597">{`Hangzhou Children's Palace`}</p>
        </div>
        <div className="absolute flex h-[67px] items-center justify-center left-[19px] top-[50px] w-0" data-node-id="571:1598">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[67px]">
              <div className="absolute inset-[-5px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[9px] items-center justify-center left-[36.53px] top-[97.38px] w-[236px]" data-node-id="571:1599" data-name="time-block">
          <div className="bg-[#1dc361] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1600" data-name="period">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1601">
              End
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[189px]" data-node-id="571:1602">
            XDF Education School
          </p>
        </div>
        <div className="absolute h-[15px] left-[19.47px] right-[19.86px] top-[206.77px]" data-node-id="571:1603" data-name="timeline-details" />
        <div className="absolute h-0 left-[19px] right-[20.33px] top-[142px]" data-node-id="571:1604" data-name="Line">
          <div className="absolute inset-[-0.97px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine} />
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex h-[38.894px] items-start justify-between leading-[normal] left-[19px] not-italic right-[20.33px] top-[157.58px] whitespace-nowrap" data-node-id="571:1605" data-name="summary-meta">
          <div className="content-stretch flex flex-col gap-[3.894px] items-start relative shrink-0" data-node-id="571:1606" data-name="meta-item-0">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9ca3af] text-[11.682px]" data-node-id="571:1607">
              Duration
            </p>
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1b4332] text-[14.602px]" data-node-id="571:1608">
              22 min
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[3.894px] items-start relative shrink-0" data-node-id="571:1609" data-name="meta-item-1">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9ca3af] text-[11.682px]" data-node-id="571:1610">
              Distance
            </p>
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1b4332] text-[14.602px]" data-node-id="571:1611">
              4.2 km
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[3.894px] items-end relative shrink-0" data-node-id="571:1612" data-name="meta-item-2">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9ca3af] text-[11.682px]" data-node-id="571:1613">
              Total Fare
            </p>
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[17.522px] text-[color:var(--天蓝,#1ea6fc)]" data-node-id="571:1614">
              ¥ 15.50
            </p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1615" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1616" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1617" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1618" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1620">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1621" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:106" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1624">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1625" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1627">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1628" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1630">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1631" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1633">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}