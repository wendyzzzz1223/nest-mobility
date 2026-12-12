import React from "react";
const imgSettingTwo = "./assets/6695a5247d_37be8.svg";
const imgHealthHeartPulse = "./assets/39dde9e729_69b2e.svg";
const imgTaxi = "./assets/2ebcde5773_87c7f.svg";
const imgMap3DContainer = "./assets/91fba2ae34_2ed71.png";
const imgIosSignal = "./assets/71ccb75271_f8fb2.svg";
const imgIosWifiSignal = "./assets/46efe5a61a_8f071.svg";
const imgIosBatteryFull = "./assets/a83b42887f_ce937.svg";
const imgEllipse = "./assets/1b2685eca2_a833a.svg";
const imgEllipse1 = "./assets/2f82ba1acf_80ee2.svg";
const imgMap = "./assets/feba322871_39bf8.svg";
const imgLine1 = "./assets/f4bcb57dd1_a4f79.svg";
const imgClock = "./assets/5e677b851d_cd094.svg";
const imgRoute = "./assets/7ab95ab13f_b24e9.svg";
const imgShieldCheck = "./assets/6db7285a25_9cc59.svg";
const imgHome = "./assets/438a0a041e_f3c8f.svg";
const imgChat = "./assets/2ef8e189f5_bb753.svg";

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

export default function Component1() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1162" data-name="乘车-打车1">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1163" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1164">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1165" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1166" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1168" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1170" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-[54px] w-[393px]" data-node-id="571:1172" data-name="map-3d-container">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMap3DContainer} />
        <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(214,234,248,0.53)] h-[280px] items-start relative shrink-0 to-[rgba(232,245,233,0)] via-1/2 via-[rgba(255,255,255,0)] w-[393px]" data-node-id="571:1173" data-name="sky-overlay">
          <div className="content-stretch flex flex-col gap-[190px] items-start p-[14px] relative shrink-0 w-[393px]" data-node-id="571:1174" data-name="map-overlays">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1175" data-name="top-chips-row">
              <div className="bg-[rgba(255,255,255,0.93)] content-stretch flex gap-[5px] items-center px-[10px] py-[6px] relative rounded-[100px] shadow-[0px_3px_10px_0px_rgba(6,64,32,0.09)] shrink-0" data-node-id="571:1176" data-name="chip-school">
                <div className="relative shrink-0 size-[8px]" data-node-id="571:1177" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[11px] whitespace-nowrap" data-node-id="571:1178">
                  School
                </p>
              </div>
              <div className="bg-[rgba(255,255,255,0.93)] content-stretch flex items-center px-[12px] py-[6px] relative rounded-[100px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] shrink-0" data-node-id="571:1179" data-name="safe-journey-badge">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1e3a5f] text-[11px] whitespace-nowrap" data-node-id="571:1180">
                  Safe Journey
                </p>
              </div>
              <div className="bg-[rgba(255,255,255,0.93)] content-stretch flex gap-[5px] items-center px-[10px] py-[6px] relative rounded-[100px] shadow-[0px_3px_10px_0px_rgba(6,64,32,0.09)] shrink-0" data-node-id="571:1181" data-name="chip-home">
                <div className="relative shrink-0 size-[8px]" data-node-id="571:1182" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[11px] whitespace-nowrap" data-node-id="571:1183">
                  Home
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="571:1184" data-name="bottom-row">
              <div className="bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] shrink-0 size-[36px]" data-node-id="571:1185" data-name="map-btn">
                <div className="relative shrink-0 size-[20px]" data-node-id="571:1186" data-name="map">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMap} />
                </div>
              </div>
              <div className="h-px relative shrink-0 w-[10px]" data-node-id="571:1188" data-name="spacer" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[26px] top-[356px]" data-node-id="571:1189">
        <div className="absolute bg-white h-[226px] left-[26px] rounded-[15px] shadow-[0px_2px_16px_0px_rgba(15,23,42,0.07)] top-[356px] w-[341px]" data-node-id="571:1190" />
        <div className="[word-break:break-word] absolute content-stretch flex font-['Inter:Bold'] font-bold items-center justify-between leading-[normal] left-[47px] not-italic text-[14.216px] top-[373px] w-[305.179px] whitespace-nowrap" data-node-id="571:1191" data-name="eta-row">
          <p className="relative shrink-0 text-[#0f172a]" data-node-id="571:1192">
            Route
          </p>
          <p className="relative shrink-0 text-[#34c77b]" data-node-id="571:1193">
            ETA 15 min
          </p>
        </div>
        <div className="absolute border-[0.948px] border-[rgba(30,166,252,0.28)] border-solid h-[94.776px] left-[44px] rounded-[9px] top-[412px] w-[305.179px]" data-node-id="571:1194" data-name="line" />
        <div className="absolute content-stretch flex gap-[9px] items-center justify-center left-[87px] top-[427px] w-[236px]" data-node-id="571:1195" data-name="time-block">
          <div className="bg-[#1f86e7] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1196" data-name="period">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1197">
              Start
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[189px]" data-node-id="571:1198">{`Hangzhou Children's Palace`}</p>
        </div>
        <div className="absolute content-stretch flex gap-[9px] items-center justify-center left-[84px] top-[473px] w-[236px]" data-node-id="571:1199" data-name="time-block">
          <div className="bg-[#1dc361] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="571:1200" data-name="period">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="571:1201">
              End
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[189px]" data-node-id="571:1202">
            XDF Education School
          </p>
        </div>
        <div className="absolute flex h-[67px] items-center justify-center left-[66px] top-[427px] w-0" data-node-id="571:1203">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[67px]">
              <div className="absolute inset-[-5px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine1} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex items-center justify-between left-[45px] top-[521px] w-[303.972px]" data-node-id="571:1204" data-name="route-stats">
          <div className="content-stretch flex gap-[6.889px] items-center relative shrink-0" data-node-id="571:1205" data-name="stat-time">
            <div className="bg-[#eff6ff] content-stretch flex flex-col items-center justify-center relative rounded-[6.889px] shrink-0 size-[27.556px]" data-node-id="571:1206" data-name="time-icon-bg">
              <div className="relative shrink-0 size-[15.5px]" data-node-id="571:1207" data-name="clock">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[1.722px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1209" data-name="time-text">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#64748b] text-[10.333px]" data-node-id="571:1210">
                Duration
              </p>
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1e293b] text-[12.917px]" data-node-id="571:1211">
                10 min
              </p>
            </div>
          </div>
          <div className="bg-[#e2e8f0] h-[31px] relative shrink-0 w-[0.861px]" data-node-id="571:1212" data-name="divider" />
          <div className="content-stretch flex gap-[6.889px] items-center relative shrink-0" data-node-id="571:1213" data-name="stat-distance">
            <div className="bg-[#f0fdf4] content-stretch flex flex-col items-center justify-center relative rounded-[6.889px] shrink-0 size-[27.556px]" data-node-id="571:1214" data-name="dist-icon-bg">
              <div className="relative shrink-0 size-[15.5px]" data-node-id="571:1215" data-name="route">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRoute} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[1.722px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1217" data-name="dist-text">
              <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#64748b] text-[10.333px]" data-node-id="571:1218">
                Distance
              </p>
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#1e293b] text-[12.917px]" data-node-id="571:1219">
                2.5 km
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[6px] p-[22.746px] top-[582px] w-[381px]" data-node-id="571:1220" data-name="detail-panel">
        <div className="bg-white border-[#1ea6fc] border-[1.422px] border-solid content-stretch flex items-center justify-between p-[15.164px] relative rounded-[15.164px] shrink-0 w-full" data-node-id="571:1221" data-name="price-info-card">
          <div className="content-stretch flex gap-[11.373px] items-center relative shrink-0" data-node-id="571:1222" data-name="option-left">
            <div className="bg-[#f0f9ff] content-stretch flex flex-col items-center justify-center relative rounded-[9.478px] shrink-0 size-[37.91px]" data-node-id="571:1223" data-name="icon-car">
              <div className="relative shrink-0 size-[20.851px]" data-node-id="571:1224" data-name="shield-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShieldCheck} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[1.896px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1226" data-name="text">
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[14.216px]" data-node-id="571:1227">
                Child Safe Ride
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1ea6fc] text-[11.373px]" data-node-id="571:1228">
                HD camera included
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-end leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-node-id="571:1229" data-name="price">
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[17.06px] text-[color:var(--普兰,#1b2e43)]" data-node-id="571:1230">
              ¥ 15.50
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6b7280] text-[10.425px]" data-node-id="571:1231">
              Coupon applied
            </p>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col h-[84px] items-start left-0 pl-[37px] pr-[30px] py-[16.657px] top-[692px] w-[392px]" data-node-id="571:1232" data-name="bottom-cta">
        <a className="bg-gradient-to-r content-stretch cursor-pointer drop-shadow-[0px_5.546px_5.554px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] h-[45px] items-center justify-center relative rounded-[17.222px] shrink-0 to-[#1ea6fc] w-[316px]" data-node-id="571:1233" data-name="primary-button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[16.5px] text-left text-white whitespace-nowrap" data-node-id="571:1234">
            Book now
          </p>
        </a>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1235" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1236" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1237" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1238" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1240">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1241" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:94" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1244">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1245" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1247">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1248" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1250">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1251" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1253">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}