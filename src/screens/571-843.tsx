import React from "react";
const imgRadarScan = "./assets/af661441bd_3025d.png";
const imgIosSignal = "./assets/5c7c0407b9_f8fb2.svg";
const imgIosWifiSignal = "./assets/97e1c896bf_8f071.svg";
const imgIosBatteryFull = "./assets/d2da1e63e5_ce937.svg";
const imgChevronLeft = "./assets/17fb54a218_a84d9.svg";
const imgChevronDown = "./assets/c613a7bd2e_f7c1f.svg";
const imgChevronDown1 = "./assets/c56dd0ef35_58551.svg";

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:843" data-name="乘车-连接儿童手表">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:844" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:845">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:846" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:847" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:849" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:851" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[19px] top-[54px] w-[355px]" data-node-id="571:853" data-name="screen-content">
        <div className="content-stretch flex h-[49.453px] items-center justify-between px-[21.194px] relative shrink-0 w-full" data-node-id="571:854" data-name="screen-header">
          <div className="bg-white border-[0.883px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[17.662px] shrink-0 size-[35.323px]" data-node-id="571:855" data-name="back-button">
            <div className="relative shrink-0 size-[17.662px]" data-node-id="571:856" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[15.896px] whitespace-nowrap" data-node-id="571:858">
            Link Device
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[35.323px]" data-node-id="571:859" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.299px] h-[3.532px] items-start px-[21.194px] py-[7.065px] relative shrink-0 w-full" data-node-id="571:860" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.532px] min-w-px relative rounded-[1.766px]" data-node-id="571:861" data-name="step-bar-0" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.532px] min-w-px relative rounded-[1.766px]" data-node-id="571:862" data-name="step-bar-1" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.532px] min-w-px relative rounded-[1.766px]" data-node-id="571:863" data-name="step-bar-2" />
        </div>
        <div className="content-stretch flex flex-col gap-[24.726px] items-start p-[21.194px] relative shrink-0 w-full" data-node-id="571:864" data-name="form-content">
          <div className="bg-white content-stretch drop-shadow-[0px_3.528px_5.303px_rgba(6,64,32,0.08)] flex flex-col gap-[14.129px] items-center p-[21.194px] relative rounded-[17.662px] shrink-0 w-full" data-node-id="571:865" data-name="scan-card">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col h-[186px] items-center justify-center overflow-clip relative rounded-[79.478px] shrink-0 w-[191px]" data-node-id="571:866" data-name="scan-radar-wrapper">
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="571:867" data-name="radar-scan">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRadarScan} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12.363px] text-center whitespace-nowrap" data-node-id="571:868">
              Scan with the smartwatch
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[14.129px] items-start relative shrink-0 w-full" data-node-id="571:869" data-name="child-form">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap" data-node-id="571:870">{`Child's Info`}</p>
            <div className="content-stretch flex flex-col gap-[5.299px] items-start relative shrink-0 w-full" data-node-id="571:871" data-name="input-name">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.48px] whitespace-nowrap" data-node-id="571:872">{`Child's Name`}</p>
              <div className="bg-white border-[#e7e7e7] border-[0.883px] border-solid content-stretch flex h-[45.92px] items-center px-[14.129px] relative rounded-[10.597px] shrink-0 w-full" data-node-id="571:873" data-name="input-field">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[13.246px] text-black whitespace-nowrap" data-node-id="571:874">
                  Henry
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[5.299px] items-start relative shrink-0 w-full" data-node-id="571:875" data-name="input-grade">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.48px] whitespace-nowrap" data-node-id="571:876">
                Current Grade
              </p>
              <div className="bg-white border-[#e7e7e7] border-[0.883px] border-solid content-stretch flex h-[45.92px] items-center justify-between px-[14.129px] relative rounded-[10.597px] shrink-0 w-full" data-node-id="571:877" data-name="input-field">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[13.246px] text-black whitespace-nowrap" data-node-id="571:878">
                  Grade 4
                </p>
                <div className="relative shrink-0 size-[14.129px]" data-node-id="571:879" data-name="chevron-down">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[5.3px] items-start relative shrink-0 w-full" data-node-id="571:881" data-name="input-birthday">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.48px] whitespace-nowrap" data-node-id="571:882">
                Birthday
              </p>
              <div className="bg-white border-[#e7e7e7] border-[0.883px] border-solid content-stretch flex h-[45.92px] items-center justify-between px-[14.13px] relative rounded-[10.6px] shrink-0 w-full" data-node-id="571:883" data-name="input-field">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13.25px] whitespace-nowrap" data-node-id="571:884">
                  Select date
                </p>
                <div className="relative shrink-0 size-[14.13px]" data-node-id="571:885" data-name="chevron-down">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown1} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[5.3px] items-start relative shrink-0 w-full" data-node-id="571:887" data-name="input-gender">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[11.48px] whitespace-nowrap" data-node-id="571:888">
                Gender
              </p>
              <div className="content-stretch flex gap-[8.26px] items-start relative shrink-0 w-full" data-node-id="571:889" data-name="gender-options">
                <div className="bg-white border-[#e7e7e7] border-[0.883px] border-solid content-stretch flex flex-[1_0_0] gap-[8.26px] h-[45.92px] items-center min-w-px px-[14.13px] relative rounded-[10.6px]" data-node-id="571:890" data-name="gender-male">
                  <div className="bg-[var(--选中,#1a6cf0)] border-[#6b7280] border-[1.77px] border-solid relative rounded-[7.065px] shrink-0 size-[14.13px]" data-node-id="571:891" data-name="radio" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[13.25px] text-black whitespace-nowrap" data-node-id="571:892">
                    Male
                  </p>
                </div>
                <div className="bg-white border-[#e7e7e7] border-[0.883px] border-solid content-stretch flex flex-[1_0_0] gap-[8.26px] h-[45.92px] items-center min-w-px px-[14.13px] relative rounded-[10.6px]" data-node-id="571:893" data-name="gender-female">
                  <div className="bg-white border-[#6b7280] border-[1.77px] border-solid relative rounded-[7.065px] shrink-0 size-[14.13px]" data-node-id="571:894" data-name="radio" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[13.25px] text-black whitespace-nowrap" data-node-id="571:895">
                    Female
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col h-[94px] items-start left-0 pl-[37px] pr-[30px] py-[16.657px] top-[758px] w-[392px]" data-node-id="571:896" data-name="bottom-cta">
        <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_5.546px_5.554px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] h-[45px] items-center justify-center relative rounded-[17.222px] shrink-0 to-[#1ea6fc] w-[316px]" data-node-id="571:897" data-name="primary-button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="571:898">{`Start Next: Set Home & School`}</p>
        </div>
      </div>
    </div>
  );
}