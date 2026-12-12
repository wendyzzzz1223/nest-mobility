import React from "react";
const imgSettingTwo = "./assets/fed99a37ab_37be8.svg";
const imgHealthHeartPulse = "./assets/2dd277be95_69b2e.svg";
const imgTaxi = "./assets/c7958f10f7_87c7f.svg";
const imgRadarScan = "./assets/a2caa911b2_5c653.png";
const imgIosSignal = "./assets/6583200b39_f8fb2.svg";
const imgIosWifiSignal = "./assets/55e66d9e58_8f071.svg";
const imgIosBatteryFull = "./assets/40c1aa041c_ce937.svg";
const imgChevronLeft = "./assets/51860e76bb_eb0e6.svg";
const imgCar = "./assets/7fb1695057_99d73.svg";
const imgCheck = "./assets/ae37e0a150_1eb86.svg";
const imgCheck1 = "./assets/9508aefcca_f4fe9.svg";
const imgCheck2 = "./assets/2aff30a901_f6d92.svg";
const imgCheck3 = "./assets/d2120b1448_4941f.svg";
const imgHome = "./assets/4fdfce4615_f3c8f.svg";
const imgChat = "./assets/647a55334a_bb753.svg";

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

export default function Component2() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1716" data-name="乘车-打车2">
      <div className="absolute content-stretch flex flex-col h-[84px] items-start left-px pb-[16.657px] pl-[37px] pr-[30px] pt-[11px] top-[705px] w-[392px]" data-node-id="571:1717" data-name="bottom-cta">
        <a className="border border-[#1ea6fc] border-solid content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[17.222px] shadow-[0px_5.546px_11.108px_0px_rgba(30,166,252,0.25)] shrink-0 w-[316px]" data-node-id="571:1718" data-name="primary-button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[15.598px] text-left whitespace-nowrap" data-node-id="571:1719">
            Cancel Request
          </p>
        </a>
      </div>
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1720" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1721">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1722" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1723" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1725" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1727" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1729" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1730" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1731" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1732" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[16.478px] whitespace-nowrap" data-node-id="571:1734">
            Finding Drivers
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1735" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1736" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1737" data-name="step-bar-0" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1738" data-name="step-bar-1" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1739" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1740" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1741" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1742" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[3px] top-[116px] w-[391.888px]" data-node-id="571:1743" data-name="screen-content">
        <div className="content-stretch flex flex-col gap-[23.396px] h-[367px] items-center p-[31.195px] relative shrink-0 w-full" data-node-id="571:1744" data-name="matching-loader">
          <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[107.233px] shrink-0 size-[214.466px]" data-node-id="571:1745" data-name="radar-radar">
            <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="571:1746" data-name="radar-scan">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRadarScan} />
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#1ea6fc] content-stretch drop-shadow-[0px_7.789px_7.802px_rgba(30,166,252,0.35)] flex flex-col items-center justify-center left-1/2 rounded-[35.094px] size-[70.189px] top-1/2" data-node-id="571:1747" data-name="center-icon">
              <div className="relative shrink-0 size-[31.195px]" data-node-id="571:1748" data-name="car">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCar} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[5.849px] items-center leading-[normal] not-italic relative shrink-0 text-center w-full whitespace-nowrap" data-node-id="571:1750" data-name="text-status">
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[19.497px] text-[color:var(--文字深蓝,#1b2343)]" data-node-id="571:1751">
              Matching a certified driver...
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[12.673px]" data-node-id="571:1752">
              Searching near school
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[5px] items-center justify-center pl-[25px] pr-[23.396px] relative shrink-0 w-full" data-node-id="571:1753" data-name="criteria-checklist">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13.648px] whitespace-nowrap" data-node-id="571:1754">{`We're verifying these safety standards:`}</p>
          <div className="bg-white content-stretch flex gap-[9.748px] items-center justify-center p-[11.698px] relative rounded-[11.698px] shrink-0 w-[293px]" data-node-id="571:1755" data-name="crit-0">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center relative rounded-[9.748px] shrink-0 size-[19.497px]" data-node-id="571:1756" data-name="check-mark">
              <div className="relative shrink-0 size-[11.698px]" data-node-id="571:1757" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[12.673px]" data-node-id="571:1759">{`ID verified & background check`}</p>
          </div>
          <div className="bg-white content-stretch flex gap-[9.748px] items-center justify-center p-[11.698px] relative rounded-[11.698px] shrink-0 w-[293px]" data-node-id="571:1760" data-name="crit-1">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center relative rounded-[9.748px] shrink-0 size-[19.497px]" data-node-id="571:1761" data-name="check-mark">
              <div className="relative shrink-0 size-[11.698px]" data-node-id="571:1762" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck1} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[12.673px]" data-node-id="571:1764">
              5+ years safe driving history
            </p>
          </div>
          <div className="bg-white content-stretch flex gap-[9.748px] items-center justify-center p-[11.698px] relative rounded-[11.698px] shrink-0 w-[293px]" data-node-id="571:1765" data-name="crit-2">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center relative rounded-[9.748px] shrink-0 size-[19.497px]" data-node-id="571:1766" data-name="check-mark">
              <div className="relative shrink-0 size-[11.698px]" data-node-id="571:1767" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck2} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[12.673px]" data-node-id="571:1769">
              In-car HD camera online
            </p>
          </div>
          <div className="bg-white content-stretch flex gap-[9.748px] items-center justify-center p-[11.698px] relative rounded-[11.698px] shrink-0 w-[293px]" data-node-id="571:1770" data-name="crit-3">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center relative rounded-[9.748px] shrink-0 size-[19.497px]" data-node-id="571:1771" data-name="check-mark">
              <div className="relative shrink-0 size-[11.698px]" data-node-id="571:1772" data-name="check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck3} />
              </div>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[12.673px]" data-node-id="571:1774">
              Child safety seat intact
            </p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1775" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1776" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1777" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1778" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1780">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1781" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:96" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1784">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1785" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1787">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1788" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1790">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1791" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1793">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}