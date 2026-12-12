import React from "react";
const imgIosSignal = "./assets/475f5b8ed8_f8fb2.svg";
const imgIosWifiSignal = "./assets/d64d47d1fa_8f071.svg";
const imgIosBatteryFull = "./assets/49f33be016_ce937.svg";
const imgChevronLeft = "./assets/bdd0118dd5_eb0e6.svg";
const imgBookOpen = "./assets/ae3089d9c1_3fa0f.svg";
const imgVector = "./assets/8418ddaa83_f9d39.svg";
const imgClock = "./assets/830c43ef05_766e9.svg";
const imgPlus = "./assets/4ea396e17d_62b49.svg";

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:949" data-name="乘车-设置时间">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:950" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:951">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:952" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:953" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:955" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:957" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:959" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:960" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:961" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:962" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[16.478px] whitespace-nowrap" data-node-id="571:964">
            Set Schedule
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:965" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:966" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:967" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:968" data-name="step-bar-1" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:969" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] h-[544px] items-start left-px overflow-clip pt-[22px] px-[22px] top-[123px] w-[392px]" data-node-id="571:970" data-name="Schedule form">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="571:971" data-name="Introduction">
          <p className="font-['Inter:Bold'] font-bold leading-[normal] relative shrink-0 text-[#0f172a] text-[20px] w-full" data-node-id="571:972">
            Vacation Plan
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-full" data-node-id="571:973">
            Add the classes to your child’s schedule.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="571:974" data-name="Schedule list">
          <div className="bg-white content-stretch flex gap-[19px] items-start overflow-clip p-[16px] relative rounded-[18px] shadow-[0px_4px_14px_0px_rgba(6,64,32,0.08)] shrink-0 w-full" data-node-id="571:975" data-name="Schedule card">
            <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[74px]" data-node-id="571:976" data-name="Time">
              <div className="bg-[#2474f5] content-stretch flex flex-col items-start overflow-clip px-[9px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="571:977" data-name="Period">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="571:978">
                  Morning
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[28px] not-italic relative shrink-0 text-[#1b4332] text-[24px] whitespace-nowrap" data-node-id="571:979">
                9:30
              </p>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap" data-node-id="571:980">
                — 10:30
              </p>
            </div>
            <div className="bg-[var(--天蓝,#1ea6fc)] min-h-[88px] relative self-stretch shrink-0 w-px" data-node-id="571:981" data-name="Divider" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="571:982" data-name="Class details">
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="571:983" data-name="Class title">
                <div className="bg-[#e8f6ff] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="571:984" data-name="Class icon">
                  <div className="relative shrink-0 size-[18px]" data-node-id="571:985" data-name="book-open">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookOpen} />
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold'] font-bold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[16.5px]" data-node-id="571:987">
                  Table Tennis
                </p>
              </div>
              <div className="bg-[#f0f9ff] content-stretch flex gap-[8px] h-[38px] items-center overflow-clip px-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="571:988" data-name="Location">
                <div className="h-[14.251px] relative shrink-0 w-[15.001px]" data-node-id="571:989" data-name="Vector">
                  <div className="absolute inset-[-5.26%_-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector} />
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic overflow-hidden relative text-[#1b4332] text-[13px] text-ellipsis whitespace-nowrap" data-node-id="571:990">{`Hangzhou Children's Palace`}</p>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[14px] items-start overflow-clip p-[16px] relative rounded-[18px] shadow-[0px_4px_14px_0px_rgba(6,64,32,0.08)] shrink-0 w-full" data-node-id="571:991" data-name="Schedule card">
            <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[79px]" data-node-id="571:992" data-name="Time">
              <div className="bg-[#2474f5] content-stretch flex flex-col items-start overflow-clip px-[9px] py-[4px] relative rounded-[8px] shrink-0" data-node-id="571:993" data-name="Period">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="571:994">
                  Afternoon
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[28px] not-italic relative shrink-0 text-[#1b4332] text-[24px] whitespace-nowrap" data-node-id="571:995">
                3:00
              </p>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap" data-node-id="571:996">
                — 5:00
              </p>
            </div>
            <div className="flex items-center justify-center min-h-[88px] relative self-stretch shrink-0" data-node-id="571:997">
              <div className="-scale-y-100 flex-none h-full rotate-180">
                <div className="bg-[var(--天蓝,#1ea6fc)] h-full relative w-px" data-name="Divider" />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px overflow-clip relative" data-node-id="571:998" data-name="Class details">
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="571:999" data-name="Class title">
                <div className="bg-[#e8f6ff] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[34px]" data-node-id="571:1000" data-name="Class icon">
                  <div className="relative shrink-0 size-[18px]" data-node-id="571:1001" data-name="book-open">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookOpen} />
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold'] font-bold leading-[normal] min-w-px not-italic relative text-[#1b4332] text-[16.5px]" data-node-id="571:1003">
                  Math Class
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="571:1004" data-name="Duration">
                <div className="relative shrink-0 size-[16px]" data-node-id="571:1005" data-name="clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[13px] whitespace-nowrap" data-node-id="571:1007">
                  2 hours
                </p>
              </div>
              <div className="border-2 border-[var(--天蓝,#1ea6fc)] border-solid content-stretch flex h-[38px] items-center justify-center overflow-clip px-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="571:1008" data-name="Location">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic overflow-hidden relative shrink-0 text-[13px] text-[color:var(--天蓝,#1ea6fc)] text-ellipsis w-[163px] whitespace-nowrap" data-node-id="571:1009">
                  Choose a preset address
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[121px] items-start overflow-clip p-[16px] relative rounded-[18px] shadow-[0px_4px_14px_0px_rgba(6,64,32,0.08)] shrink-0 w-full" data-node-id="571:1010" data-name="Schedule card">
            <div className="bg-[#f0f9ff] content-stretch flex flex-[1_0_0] h-[89px] items-center justify-center min-w-px overflow-clip px-[8px] relative rounded-[10px]" data-node-id="571:1011" data-name="Location">
              <div className="h-[56.047px] relative shrink-0 w-[58.999px]" data-node-id="571:1012" data-name="plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col h-[94px] items-start left-0 pl-[37px] pr-[30px] py-[16.657px] top-[758px] w-[392px]" data-node-id="571:1014" data-name="bottom-cta">
        <a className="bg-gradient-to-r content-stretch cursor-pointer drop-shadow-[0px_5.546px_5.554px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] h-[45px] items-center justify-center relative rounded-[17.222px] shrink-0 to-[#1ea6fc] w-[316px]" data-node-id="571:1015" data-name="primary-button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[16.5px] text-left text-white whitespace-nowrap" data-node-id="571:1016">
            Save Schedule
          </p>
        </a>
      </div>
    </div>
  );
}