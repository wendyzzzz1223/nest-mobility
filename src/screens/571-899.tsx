import React from "react";
const imgMapPreview = "./assets/b61575a70c_f3f57.png";
const imgIosSignal = "./assets/89e2dff9c6_f8fb2.svg";
const imgIosWifiSignal = "./assets/5c99e2894f_8f071.svg";
const imgIosBatteryFull = "./assets/7bec5aace4_ce937.svg";
const imgChevronLeft = "./assets/aed29587eb_eb0e6.svg";
const imgGraduationCap = "./assets/e4eae45486_ac168.svg";
const imgHouse = "./assets/500349326f_0eb74.svg";
const imgPlus = "./assets/3b4835a4b1_164cb.svg";

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:899" data-name="乘车-设置动线">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:900" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:901">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:902" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:903" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:905" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:907" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:909" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:910" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:911" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:912" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[16.478px] whitespace-nowrap" data-node-id="571:914">
            Set Addresses
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:915" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:916" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:917" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:918" data-name="step-bar-1" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:919" data-name="step-bar-2" />
        </div>
        <div className="content-stretch flex flex-col gap-[18.308px] items-start p-[21.97px] relative shrink-0 w-full" data-node-id="571:920" data-name="form-content">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap" data-node-id="571:921">
            Key Pickup Points
          </p>
          <div className="bg-white content-stretch drop-shadow-[0px_3.657px_5.497px_rgba(6,64,32,0.08)] flex flex-col gap-[10.985px] items-start p-[14.647px] relative rounded-[18.308px] shrink-0 w-full" data-node-id="571:922" data-name="school-address-card">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="571:923" data-name="card-title-row">
              <div className="bg-[var(--选中,#1a6cf0)] border border-[var(--天蓝,#1ea6fc)] border-solid content-stretch flex flex-col items-start px-[10.146px] py-[5.073px] relative rounded-[7.609px] shrink-0" data-node-id="571:924" data-name="badge">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[13.951px] text-white whitespace-nowrap" data-node-id="571:925">
                  Pickup (School)
                </p>
              </div>
            </div>
            <div className="bg-[#f0f9ff] content-stretch flex gap-[7.323px] h-[43.94px] items-center px-[10.985px] relative rounded-[7.323px] shrink-0 w-full" data-node-id="571:926" data-name="input-field">
              <div className="relative shrink-0 size-[16.478px]" data-node-id="571:927" data-name="graduation-cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGraduationCap} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic overflow-hidden relative text-[#1b4332] text-[14px] text-ellipsis whitespace-nowrap" data-node-id="571:929">
                School
              </p>
            </div>
            <div className="h-[91.542px] relative rounded-[9.154px] shrink-0 w-full" data-node-id="571:930" data-name="map-preview">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9.154px]">
                <img alt="" className="absolute h-[140.87%] left-[0.01%] max-w-none top-[0.01%] w-full" src={imgMapPreview} />
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_3.657px_5.497px_rgba(6,64,32,0.08)] flex flex-col gap-[10.985px] items-start p-[14.647px] relative rounded-[18.308px] shrink-0 w-full" data-node-id="571:931" data-name="home-address-card">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="571:932" data-name="card-title-row">
              <div className="bg-[var(--选中,#1a6cf0)] content-stretch flex flex-col items-start px-[10.146px] py-[5.073px] relative rounded-[7.609px] shrink-0" data-node-id="571:933" data-name="badge">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[13.951px] text-white whitespace-nowrap" data-node-id="571:934">
                  Drop-off (Home)
                </p>
              </div>
            </div>
            <div className="bg-[#f0f9ff] content-stretch flex gap-[7.323px] h-[43.94px] items-center px-[10.985px] relative rounded-[7.323px] shrink-0 w-full" data-node-id="571:935" data-name="input-field">
              <div className="relative shrink-0 size-[16.478px]" data-node-id="571:936" data-name="house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHouse} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic overflow-hidden relative text-[#1b4332] text-[14px] text-ellipsis whitespace-nowrap" data-node-id="571:938">
                Home
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_3.66px_5.495px_rgba(6,64,32,0.08)] flex flex-col gap-[10.99px] items-start p-[14.65px] relative rounded-[18.31px] shrink-0 w-full" data-node-id="571:939" data-name="add-more-card">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="571:940" data-name="card-title-row">
              <div className="bg-[var(--选中,#1a6cf0)] content-stretch flex flex-col items-start px-[10.15px] py-[5.07px] relative rounded-[7.61px] shrink-0" data-node-id="571:941" data-name="badge">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[13.95px] text-white whitespace-nowrap" data-node-id="571:942">
                  Add more
                </p>
              </div>
            </div>
            <div className="bg-[#f0f9ff] content-stretch flex h-[43.94px] items-center justify-center px-[10.99px] relative rounded-[7.32px] shrink-0 w-full" data-node-id="571:943" data-name="input-field">
              <div className="h-[34px] relative shrink-0 w-[36px]" data-node-id="571:944" data-name="plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col h-[94px] items-start left-0 pl-[37px] pr-[30px] py-[16.657px] top-[758px] w-[392px]" data-node-id="571:946" data-name="bottom-cta">
        <a className="bg-gradient-to-r content-stretch cursor-pointer drop-shadow-[0px_5.546px_5.554px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] h-[45px] items-center justify-center relative rounded-[17.222px] shrink-0 to-[#1ea6fc] w-[316px]" data-node-id="571:947" data-name="primary-button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap" data-node-id="571:948">
            Start Next: Set Time Schedule
          </p>
        </a>
      </div>
    </div>
  );
}