import React from "react";
const imgSettingTwo = "./assets/604d2a1add_37be8.svg";
const imgHealthHeartPulse = "./assets/d09eafeed0_69b2e.svg";
const imgTaxi = "./assets/3eccefc8ab_87c7f.svg";
const imgMap = "./assets/982c5d88e5_e9bc7.png";
const imgRoute = "./assets/1ef6630190_36cbf.png";
const imgImage237 = "./assets/ebb139d88d_7fc54.png";
const imgAvatar = "./assets/d010f94d73_e9140.png";
const imgLine = "./assets/18fab5cf13_cd60a.svg";
const imgPhone = "./assets/95b6cb04b8_417ca.svg";
const imgBellRing = "./assets/59f09dbc6d_4a27b.svg";
const imgIosSignal = "./assets/ac1ee6fb3a_f8fb2.svg";
const imgIosWifiSignal = "./assets/17da264295_8f071.svg";
const imgIosBatteryFull = "./assets/db30354077_ce937.svg";
const imgChevronLeft = "./assets/b6b0c2fe9e_eb0e6.svg";
const imgHome = "./assets/803be41f4a_f3c8f.svg";
const imgChat = "./assets/b1707f8cfc_bb753.svg";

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

export default function Component4() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1340" data-name="乘车-打车4">
      <div className="absolute h-[501px] left-0 overflow-clip top-[134px] w-[393px]" data-node-id="571:1341" data-name="Map">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[186.11%] left-[-13.3%] max-w-none top-[-42.23%] w-[130.6%]" src={imgMap} />
        </div>
        <div className="absolute flex h-[211.05px] items-center justify-center left-[73px] top-[192px] w-[160.6px]" data-node-id="571:1342">
          <div className="flex-none rotate-22">
            <div className="h-[188.396px] relative w-[97.096px]" data-name="Route">
              <div className="absolute inset-[-1.06%_-3.57%_-1.06%_-2.06%]">
                <img alt="" className="block max-w-none size-full" height="192.396" src={imgRoute} width="102.562" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[58.175px] items-center justify-center left-[49px] top-[327px] w-[103.595px]" data-node-id="571:1343">
          <div className="flex-none rotate-[-5.99deg]">
            <div className="h-[48.089px] relative w-[99.115px]" data-name="image 237">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[458.02%] left-[-114.07%] max-w-none top-[-75.57%] w-[222.22%]" src={imgImage237} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex items-start left-0 p-[15.602px] top-[7px] w-[392px]" data-node-id="571:1344" data-name="floating-status-container">
          <div className="bg-white content-stretch drop-shadow-[0px_3.896px_5.856px_rgba(6,64,32,0.08)] flex flex-[1_0_0] gap-[7.801px] items-center min-w-px p-[15.602px] relative rounded-[15.602px]" data-node-id="571:1345" data-name="status-floating-card">
            <div className="bg-[#1ea6fc] relative rounded-[5.851px] shrink-0 size-[11.701px]" data-node-id="571:1346" data-name="pulse-circle" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.95px] items-start leading-[normal] min-w-px not-italic relative whitespace-nowrap" data-node-id="571:1347" data-name="eta-text">
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1b4332] text-[14.627px]" data-node-id="571:1348">
                Driver heading to school
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[12.68px]" data-node-id="571:1349">
                Arriving in 3 min
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch drop-shadow-[0px_3.896px_5.856px_rgba(6,64,32,0.08)] flex flex-col gap-[19.502px] h-[246px] items-start left-0 p-[23.403px] rounded-tl-[23.403px] rounded-tr-[23.403px] top-[606px] w-[392px]" data-node-id="571:1350" data-name="bottom-slide-panel">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1351" data-name="driver-simple-info">
          <div className="content-stretch flex gap-[11.701px] items-center relative shrink-0" data-node-id="571:1352" data-name="left-profile">
            <div className="relative shrink-0 size-[46.806px]" data-node-id="571:1353" data-name="avatar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" height="46.806" src={imgAvatar} width="46.806" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[3.9px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1354" data-name="text">
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[15.602px]" data-node-id="571:1355">
                Driver Li
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[12.677px]" data-node-id="571:1356">
                Blue BYD
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-end leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1357" data-name="right-plate">
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#1ea6fc] text-[17.552px]" data-node-id="571:1358">
              浙A · 12345
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[11.701px] text-[color:var(--中蓝,#1b6ff1)]" data-node-id="571:1359">
              5yr Gold Escort
            </p>
          </div>
        </div>
        <div className="h-0 relative shrink-0 w-full" data-node-id="571:1360" data-name="Line">
          <div className="absolute inset-[-0.98px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine} />
          </div>
        </div>
        <div className="content-stretch flex gap-[11.701px] items-start relative shrink-0 w-full" data-node-id="571:1361" data-name="action-row">
          <div className="bg-white border-[#d1fae5] border-[0.975px] border-solid content-stretch flex flex-[1_0_0] gap-[7.801px] h-[50.706px] items-center justify-center min-w-px relative rounded-[24.198px]" data-node-id="571:1362" data-name="button">
            <div className="relative shrink-0 size-[15.602px]" data-node-id="571:1363" data-name="phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhone} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14.627px] whitespace-nowrap" data-node-id="571:1365">
              Call
            </p>
          </div>
          <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_7.792px_7.804px_rgba(30,166,252,0.25)] flex flex-[1_0_0] from-[#1a6bf0] gap-[7.801px] h-[50.706px] items-center justify-center min-w-px relative rounded-[24.198px] to-[#1ea6fc]" data-node-id="571:1366" data-name="button">
            <div className="relative shrink-0 size-[15.602px]" data-node-id="571:1367" data-name="bell-ring">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBellRing} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.627px] text-white whitespace-nowrap" data-node-id="571:1369">
              Remind Watch
            </p>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1370" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1371">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1372" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1373" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1375" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1377" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1379" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1380" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1381" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1382" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.552px] whitespace-nowrap" data-node-id="571:1384">
            Driver Heading Over
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1385" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1386" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1387" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1388" data-name="step-bar-1" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1389" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1390" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1391" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1392" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1393" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1394" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1395" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1396" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1398">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1399" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:100" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1402">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1403" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1405">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1406" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1408">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1409" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1411">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}