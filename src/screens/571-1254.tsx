import React from "react";
const imgSettingTwo = "./assets/95d87c2e22_37be8.svg";
const imgHealthHeartPulse = "./assets/c0f4a710a9_69b2e.svg";
const imgTaxi = "./assets/d6cc344245_87c7f.svg";
const imgDriverAvatar = "./assets/49d50e67b0_9a6f9.png";
const imgImage236 = "./assets/936c73d98e_2137a.png";
const imgIosSignal = "./assets/8c6d082e9c_f8fb2.svg";
const imgIosWifiSignal = "./assets/47e3bc55f6_8f071.svg";
const imgIosBatteryFull = "./assets/0b37e9a631_ce937.svg";
const imgChevronLeft = "./assets/b033959c3c_eb0e6.svg";
const imgStar = "./assets/742c9684ac_cb2af.svg";
const imgLine = "./assets/7052b58111_3aae0.svg";
const imgLine1 = "./assets/41db7540fa_f0220.svg";
const imgShield = "./assets/1bb79aa8ff_2a523.svg";
const imgPhone = "./assets/0be88dec90_6b5aa.svg";
const imgShare = "./assets/15ba1e0be9_95a5d.svg";
const imgHome = "./assets/173bfbffbd_f3c8f.svg";
const imgChat = "./assets/ffc8ff4e53_bb753.svg";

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

export default function Component3() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1254" data-name="乘车-打车3">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1255" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1256">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1257" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1258" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1260" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1262" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1264" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1265" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1266" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1267" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.507px] whitespace-nowrap" data-node-id="571:1269">
            Driver Matched!
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1270" data-name="spacer-right" />
        </div>
        <div className="content-stretch flex gap-[5.493px] h-[3.662px] items-start px-[21.97px] py-[7.323px] relative shrink-0 w-full" data-node-id="571:1271" data-name="step-indicator">
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1272" data-name="step-bar-0" />
          <div className="bg-[#1ea6fc] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1273" data-name="step-bar-1" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1274" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1275" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1276" data-name="step-bar-2" />
          <div className="bg-[#e7e7e7] flex-[1_0_0] h-[3.662px] min-w-px relative rounded-[1.831px]" data-node-id="571:1277" data-name="step-bar-2" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[23.343px] items-start left-0 p-[23.343px] top-[116px] w-[391px]" data-node-id="571:1278" data-name="main-body">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[5.836px] items-start leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="571:1279" data-name="status-header">
          <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#0f172a] text-[23.343px]" data-node-id="571:1280">
            Safe Driver Assigned
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[13.617px]" data-node-id="571:1281">
            A certified guardian escort is on the way
          </p>
        </div>
        <div className="bg-white content-stretch drop-shadow-[0px_3.886px_5.841px_rgba(6,64,32,0.08)] flex flex-col gap-[19.453px] items-start p-[23.343px] relative rounded-[23.343px] shrink-0 w-full" data-node-id="571:1282" data-name="driver-card">
          <div className="content-stretch flex gap-[15.562px] items-center relative shrink-0 w-full" data-node-id="571:1283" data-name="profile-row">
            <div className="relative shrink-0 size-[62.249px]" data-node-id="571:1284" data-name="driver-avatar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" height="62.249" src={imgDriverAvatar} width="62.249" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.891px] items-start min-w-px relative" data-node-id="571:1285" data-name="profile-info">
              <div className="content-stretch flex gap-[7.781px] items-baseline relative shrink-0" data-node-id="571:1286" data-name="name-rating">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[17.507px] whitespace-nowrap" data-node-id="571:1287">
                  Driver Li
                </p>
                <div className="content-stretch flex gap-[1.945px] items-center relative shrink-0" data-node-id="571:1288" data-name="rating">
                  <div className="relative shrink-0 size-[13.617px]" data-node-id="571:1289" data-name="star">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[13.617px] whitespace-nowrap" data-node-id="571:1291">
                    4.9
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[12.644px] whitespace-nowrap" data-node-id="571:1292">
                1,280 safe drop-offs
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="571:1293" data-name="Line">
            <div className="absolute inset-[-0.97px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[9.726px] items-start leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="571:1294" data-name="vehicle-details">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1295" data-name="plate-number-row">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#6b7280] text-[12.644px]" data-node-id="571:1296">
                Plate No.
              </p>
              <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[#1ea6fc] text-[19.453px]" data-node-id="571:1297">
                ZA·12345
              </p>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1298" data-name="model-row">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#6b7280] text-[12.644px]" data-node-id="571:1299">
                Vehicle
              </p>
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[14.59px] text-[color:var(--文字深蓝,#1b2343)]" data-node-id="571:1300">
                Blue BYD
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="571:1301" data-name="Line">
            <div className="absolute inset-[-0.97px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
          <div className="h-[87px] relative shrink-0 w-[298px]" data-node-id="571:1302" data-name="trust-badges-flow">
            <div className="absolute bg-[#f0f9ff] content-stretch flex items-center left-0 px-[9.726px] py-[3.891px] rounded-[5.836px] top-0" data-node-id="571:1303" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.699px] whitespace-nowrap" data-node-id="571:1304">
                ID Verified
              </p>
            </div>
            <div className="absolute bg-[#f0f9ff] content-stretch flex flex-col items-start justify-center left-0 px-[9.726px] py-[3.891px] rounded-[5.836px] top-[40.09px]" data-node-id="571:1305" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.699px] whitespace-nowrap" data-node-id="571:1306">
                Clean Record
              </p>
            </div>
            <div className="absolute h-[79px] left-[136.31px] top-[0.35px] w-[163px]" data-node-id="571:1307" data-name="image 236">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[458.02%] left-[-114.07%] max-w-none top-[-75.57%] w-[222.22%]" src={imgImage236} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#f0f9ff] content-stretch flex gap-[11.672px] items-center p-[15.562px] relative rounded-[15.562px] shrink-0 w-full" data-node-id="571:1308" data-name="safety-tips-card">
          <div className="relative shrink-0 size-[23.343px]" data-node-id="571:1309" data-name="shield">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShield} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[17.507px] min-w-px not-italic relative text-[#1b4332] text-[12.644px]" data-node-id="571:1311">{`Driver and vehicle info pushed to Xiao Ming's watch for pre-boarding verification.`}</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[11.672px] items-start left-1/2 p-[23.343px] top-[636px] w-[391px]" data-node-id="571:1312" data-name="bottom-cta-section">
        <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_7.772px_7.784px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] gap-[7.781px] h-[50.577px] items-center justify-center relative rounded-[24.136px] shrink-0 to-[#1ea6fc] w-full" data-node-id="571:1313" data-name="button">
          <div className="relative shrink-0 size-[15.562px]" data-node-id="571:1314" data-name="phone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhone} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.59px] text-white whitespace-nowrap" data-node-id="571:1316">
            Call Driver
          </p>
        </div>
        <div className="bg-white border-[#1ea6fc] border-[0.973px] border-solid content-stretch flex gap-[7.781px] h-[50.577px] items-center justify-center relative rounded-[24.136px] shrink-0 w-full" data-node-id="571:1317" data-name="button">
          <div className="relative shrink-0 size-[15.562px]" data-node-id="571:1318" data-name="share">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShare} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[14.59px] whitespace-nowrap" data-node-id="571:1320">
            Share to Child Watch
          </p>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1321" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1322" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1323" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1324" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1326">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1327" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:98" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1330">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1331" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1333">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1334" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1336">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1337" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1339">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}