import React from "react";
const imgSettingTwo = "./assets/a73ee461de_37be8.svg";
const imgHealthHeartPulse = "./assets/04a88e6b85_69b2e.svg";
const imgTaxi = "./assets/4400e426f9_87c7f.svg";
const imgVehicleImg = "./assets/4f819e1662_ee9b2.png";
const imgIosSignal = "./assets/e1b74e99cf_f8fb2.svg";
const imgIosWifiSignal = "./assets/bf3f68260e_8f071.svg";
const imgIosBatteryFull = "./assets/28a4b18c23_ce937.svg";
const imgChevronLeft = "./assets/35bac05120_eb0e6.svg";
const imgCheckCircle = "./assets/dd7224be58_fb199.svg";
const imgCheckCircle1 = "./assets/c908f45e0b_f0fab.svg";
const imgCheckCircle2 = "./assets/c6a747c4b1_f9f02.svg";
const imgCheck = "./assets/c4f689cfe0_a565b.svg";
const imgHome = "./assets/2fdc751ab1_f3c8f.svg";
const imgChat = "./assets/045f358e2f_bb753.svg";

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
    <div className="bg-white relative size-full" data-node-id="571:1412" data-name="乘车-打车5">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1413" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1414">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1415" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1416" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1418" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1420" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1422" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1423" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1424" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1425" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.552px] whitespace-nowrap" data-node-id="571:1427">
            Ensure child boards
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1428" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1429" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1430" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1431" data-name="step-bar-1" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1432" data-name="step-bar-2" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1433" data-name="step-bar-2" />
          <div className="bg-[var(--灰色,#e7e7e7)] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1434" data-name="step-bar-2" />
          <div className="bg-[var(--灰色,#e7e7e7)] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1435" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[13px] items-start left-[8px] p-[22.809px] top-[116px] w-[382.053px]" data-node-id="571:1436" data-name="main-body">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[5.702px] items-start leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="571:1437" data-name="validation-status">
          <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[22.809px] text-[color:var(--文字深蓝,#1b2343)]" data-node-id="571:1438">
            Dual-Check Boarding
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.305px]" data-node-id="571:1439">
            Verify the vehicle before boarding
          </p>
        </div>
        <div className="[word-break:break-word] bg-[#f0f9ff] border-[#1ea6fc] border-[0.95px] border-solid content-stretch flex flex-col gap-[15.206px] items-center not-italic p-[19.008px] relative rounded-[19.008px] shrink-0 w-full whitespace-nowrap" data-node-id="571:1440" data-name="plate-display-card">
          <p className="font-['Inter:Bold'] font-bold leading-[0] relative shrink-0 text-[#1ea6fc] text-[12.355px]" data-node-id="571:1441">
            <span className="leading-[normal]">{`Check `}</span>
            <span className="leading-[normal]">In-car HD camer</span>
            <span className="leading-[normal]">a</span>
          </p>
          <p className="bg-clip-text bg-gradient-to-r font-['Inter:Black'] font-black from-[#1a6bf0] leading-[normal] relative shrink-0 text-[30.412px] text-[transparent] to-[#1ea6fc] tracking-[1.9008px]" data-node-id="571:1442">
            Child boarded
          </p>
        </div>
        <div className="content-stretch flex flex-col h-[228px] items-start overflow-clip relative rounded-[10px] shrink-0 w-full" data-node-id="571:1443" data-name="vehicle-visual-wrapper">
          <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="571:1444" data-name="vehicle-img">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[103.64%] left-[-0.89%] max-w-none top-[-0.12%] w-[101.79%]" src={imgVehicleImg} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch drop-shadow-[0px_3.797px_5.707px_rgba(6,64,32,0.08)] flex flex-col gap-[13.305px] items-start p-[19.008px] relative rounded-[19.008px] shrink-0 w-full" data-node-id="571:1445" data-name="checklist-card">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.256px] text-[color:var(--普兰,#1b2e43)] whitespace-nowrap" data-node-id="571:1446">
            Multi-Check
          </p>
          <div className="content-stretch flex gap-[7.603px] items-center relative shrink-0 w-full" data-node-id="571:1447" data-name="check-item-0">
            <div className="relative shrink-0 size-[17.107px]" data-node-id="571:1448" data-name="check-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.305px] whitespace-nowrap" data-node-id="571:1450">
              Plate matches
            </p>
          </div>
          <div className="content-stretch flex gap-[7.603px] items-center relative shrink-0 w-full" data-node-id="571:1451" data-name="check-item-1">
            <div className="relative shrink-0 size-[17.107px]" data-node-id="571:1452" data-name="check-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle1} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.305px] whitespace-nowrap" data-node-id="571:1454">{`Car model & color match`}</p>
          </div>
          <div className="content-stretch flex gap-[7.603px] items-center relative shrink-0 w-full" data-node-id="571:1455" data-name="check-item-2">
            <div className="relative shrink-0 size-[17.107px]" data-node-id="571:1456" data-name="check-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckCircle2} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.305px] whitespace-nowrap" data-node-id="571:1458">
              Driver face verified
            </p>
          </div>
        </div>
        <div className="bg-[#f0f9ff] border-[#1965e0] border-[1.5px] border-solid content-stretch flex gap-[7.603px] h-[45px] items-center justify-center p-[11.405px] relative rounded-[11.405px] shrink-0 w-full" data-node-id="571:1459" data-name="boarding-success-badge">
          <div className="relative shrink-0 size-[15.206px]" data-node-id="571:1460" data-name="check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[13.305px] whitespace-nowrap" data-node-id="571:1462">
            Verified: Child confirmed via watch
          </p>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1463" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1464" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1465" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1466" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1468">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1469" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:102" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1472">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1473" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1475">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1476" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1478">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1479" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1481">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}