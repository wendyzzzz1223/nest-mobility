import React from "react";
const imgMomAvatar = "./assets/84b359fac3_13b91.png";
const imgHenryAvatar = "./assets/6849c3a65b_c5896.png";
const imgDriverLiAvatar = "./assets/d2d904fdbb_a2223.png";
const imgIosSignal = "./assets/85cf1dd014_7e21b.svg";
const imgIosWifiSignal = "./assets/06daa6b229_75d6b.svg";
const imgIosBatteryFull = "./assets/7091908673_f13ab.svg";
const imgHome = "./assets/14bf279a33_4442d.svg";
const imgChat = "./assets/7bdb6a211f_4dbfa.svg";
const imgTaxi = "./assets/d72056f683_14623.svg";
const imgHealthHeartPulse = "./assets/a5a56d2107_80aa0.svg";
const imgSettingTwo = "./assets/c135a886bf_0b766.svg";
const imgLiveLocationMapPreview = "./assets/034e5115b1_f52bb.svg";
const imgLiveIndicator = "./assets/ae87723126_a6ed4.svg";

export default function GroupChat() {
  return (
    <div className="bg-white relative size-full" data-node-id="575:864" data-name="乘车-Group Chat">
      <div className="absolute content-stretch flex h-[54.03px] items-center justify-between left-0 px-[24.005px] top-0 w-[393.217px]" data-node-id="575:865" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14.003px] whitespace-nowrap" data-node-id="575:866">
          9:21
        </p>
        <div className="content-stretch flex gap-[8.002px] items-start relative shrink-0" data-node-id="575:867" data-name="status-icons">
          <div className="relative shrink-0 size-[20.004px]" data-node-id="575:868" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[20.004px]" data-node-id="575:870" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[20.004px] relative shrink-0 w-[28.006px]" data-node-id="575:872" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63.035px] left-0 rounded-tl-[15.008px] rounded-tr-[15.008px] top-[789.2px] w-[393.217px]" data-node-id="575:874" />
      <div className="absolute contents left-0 top-[789.2px]" data-node-id="575:875" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63.035px] left-0 rounded-tl-[15.008px] rounded-tr-[15.008px] top-[789.2px] w-[393.217px]" data-node-id="575:876" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.32px] top-[803.2px] w-[65.036px]" data-node-id="575:877" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.861px]" data-node-id="575:878" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.091px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="575:880">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.36px] top-[803.2px] w-[65.036px]" data-node-id="575:881" data-name="tab-订单">
          <div className="relative shrink-0 size-[28.015px]" data-node-id="578:92" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.091px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="575:884">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.4px] top-[803.2px] w-[65.036px]" data-node-id="575:885" data-name="tab-用餐">
          <div className="relative shrink-0 size-[28.015px]" data-node-id="575:886" data-name="Taxi (出租车)">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTaxi} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.091px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="575:887">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.44px] top-[803.2px] w-[66.036px]" data-node-id="575:888" data-name="tab-用餐">
          <div className="relative shrink-0 size-[28.015px]" data-node-id="575:889" data-name="Health-heart-pulse (健康心电)">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthHeartPulse} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.091px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="575:890">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.48px] top-[803.2px] w-[65.036px]" data-node-id="575:891" data-name="tab-用餐">
          <div className="relative shrink-0 size-[28.015px]" data-node-id="575:892" data-name="Setting-two (设置)">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettingTwo} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.091px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="575:893">
            setting
          </p>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex font-['Inter:Bold'] font-bold gap-[100.723px] items-center leading-[normal] left-[21.33px] not-italic overflow-clip top-[56.88px] w-[350.754px] whitespace-nowrap" data-node-id="575:894" data-name="Header">
        <p className="relative shrink-0 text-[#1ea6fc] text-[29.624px]" data-node-id="575:895">
          ‹
        </p>
        <p className="relative shrink-0 text-[#17233b] text-[20.145px]" data-node-id="575:896">
          Group Chat
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[10.665px] items-start left-[18.96px] overflow-clip top-[107.83px] w-[355.494px]" data-node-id="575:897" data-name="Conversation">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[13.035px] whitespace-nowrap" data-node-id="575:898">
          Mom · Henry · Driver Li
        </p>
        <div className="content-stretch flex gap-[9.48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="575:899" data-name="Mom">
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:900" data-name="Mom avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgMomAvatar} width="37.919" />
          </div>
          <div className="content-stretch flex flex-col gap-[7.11px] items-start overflow-clip relative shrink-0" data-node-id="575:901" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:902">
              Mom
            </p>
            <div className="bg-[#edf7ff] content-stretch flex flex-col items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0" data-node-id="575:903" data-name="Message">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#17233b] text-[14.22px] whitespace-nowrap" data-node-id="575:904">
                Your ride is booked.
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[9.48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="575:905" data-name="Mom">
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:906" data-name="Mom avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgMomAvatar} width="37.919" />
          </div>
          <div className="content-stretch flex flex-col gap-[7.11px] items-start overflow-clip relative shrink-0" data-node-id="575:907" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:908">
              Mom
            </p>
            <div className="bg-[#edf7ff] content-stretch flex flex-col items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0" data-node-id="575:909" data-name="Message">
              <div className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#17233b] text-[14.22px] whitespace-nowrap" data-node-id="575:910">
                <p className="leading-[normal] mb-0 whitespace-pre">{`Driver Li  ·  ZA 12345`}</p>
                <p className="leading-[normal] whitespace-pre">Blue BYD</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[9.48px] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="575:911" data-name="Henry">
          <div className="content-stretch flex flex-col gap-[7.11px] items-end overflow-clip relative shrink-0" data-node-id="575:912" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:913">
              Henry
            </p>
            <div className="bg-[#1ea6fc] content-stretch flex flex-col items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0" data-node-id="575:914" data-name="Message">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[14.22px] text-white whitespace-nowrap" data-node-id="575:915">
                OK
              </p>
            </div>
          </div>
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:916" data-name="Henry avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgHenryAvatar} width="37.919" />
          </div>
        </div>
        <div className="content-stretch flex gap-[9.48px] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="575:917" data-name="Henry">
          <div className="content-stretch flex flex-col gap-[7.11px] items-end overflow-clip relative shrink-0" data-node-id="575:918" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:919">
              Henry
            </p>
            <div className="bg-[#1ea6fc] content-stretch flex flex-col gap-[8.295px] items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0 w-[241.736px]" data-node-id="575:920" data-name="Message">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[14.22px] text-white whitespace-nowrap" data-node-id="575:921">
                My live location
              </p>
              <div className="h-[92.429px] relative shrink-0 w-[213.297px]" data-node-id="575:922" data-name="Live location map preview">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveLocationMapPreview} />
              </div>
              <div className="content-stretch flex gap-[5.925px] items-center overflow-clip relative shrink-0" data-node-id="575:931" data-name="Live location status">
                <div className="relative shrink-0 size-[5.925px]" data-node-id="575:932" data-name="Live indicator">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLiveIndicator} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[11.85px] text-white whitespace-nowrap" data-node-id="575:933">
                  Live location · Updating
                </p>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:934" data-name="Henry avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgHenryAvatar} width="37.919" />
          </div>
        </div>
        <div className="content-stretch flex gap-[9.48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="575:935" data-name="Driver Li">
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:936" data-name="Driver Li avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgDriverLiAvatar} width="37.919" />
          </div>
          <div className="content-stretch flex flex-col gap-[7.11px] items-start overflow-clip relative shrink-0" data-node-id="575:937" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:938">
              Driver Li
            </p>
            <div className="bg-[#edf7ff] content-stretch flex flex-col items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0" data-node-id="575:939" data-name="Message">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#17233b] text-[14.22px] whitespace-nowrap" data-node-id="575:940">
                About 3 minutes away.
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[9.48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="575:941" data-name="Driver Li">
          <div className="relative shrink-0 size-[37.919px]" data-node-id="575:942" data-name="Driver Li avatar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="37.919" src={imgDriverLiAvatar} width="37.919" />
          </div>
          <div className="content-stretch flex flex-col gap-[7.11px] items-start overflow-clip relative shrink-0" data-node-id="575:943" data-name="Message content">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[11.85px] whitespace-nowrap" data-node-id="575:944">
              Driver Li
            </p>
            <div className="bg-[#edf7ff] content-stretch flex flex-col items-start overflow-clip px-[14.22px] py-[11.85px] relative rounded-[14.22px] shrink-0" data-node-id="575:945" data-name="Message">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#17233b] text-[14.22px] whitespace-nowrap" data-node-id="575:946">
                I have arrived at the pickup point.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#edf7ff] content-stretch flex gap-[9.48px] h-[49.769px] items-center left-[14.22px] overflow-clip pl-[11.85px] pr-[7.11px] py-[5.925px] rounded-[16.59px] top-[727.58px] w-[364.974px]" data-node-id="575:947" data-name="Message composer">
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[23.7px] whitespace-nowrap" data-node-id="575:948">
          ＋
        </p>
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[normal] min-w-px not-italic relative text-[#64748b] text-[14.22px]" data-node-id="575:949">
          Type a message…
        </p>
        <div className="bg-[#1ea6fc] content-stretch flex h-[37.919px] items-center justify-center overflow-clip px-[11.85px] relative rounded-[11.85px] shrink-0 w-[69.914px]" data-node-id="575:950" data-name="Send button">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.22px] text-white whitespace-nowrap" data-node-id="575:951">
            Send
          </p>
        </div>
      </div>
    </div>
  );
}