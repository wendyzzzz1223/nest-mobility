import React from "react";
const imgSettingTwo = "./assets/0db4738ed1_37be8.svg";
const imgHealthHeartPulse = "./assets/4174646a87_69b2e.svg";
const imgTaxi = "./assets/407e04c5a1_87c7f.svg";
const imgMap = "./assets/c263bb8d23_f3f57.png";
const imgIosSignal = "./assets/9963219110_f8fb2.svg";
const imgIosWifiSignal = "./assets/20ae1ac0bf_8f071.svg";
const imgIosBatteryFull = "./assets/df01cc6ee9_ce937.svg";
const imgChevronLeft = "./assets/4580456b66_eb0e6.svg";
const imgStar = "./assets/7f376d1a9d_425a8.svg";
const imgStar1 = "./assets/6736f0e749_ad53c.svg";
const imgStar2 = "./assets/fc15c19237_5ca14.svg";
const imgStar3 = "./assets/6cfd3ebef8_d2261.svg";
const imgStar4 = "./assets/c35b03c539_10087.svg";
const imgLine = "./assets/89a55f6bf7_63cb4.svg";
const imgShieldCheck = "./assets/566f4741f6_8e18c.svg";
const imgHome = "./assets/90f77e8ef4_f3c8f.svg";
const imgChat = "./assets/352e2f8c19_bb753.svg";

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

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="571:1634" data-name="乘车-打车评分">
      <div className="absolute content-stretch flex h-[54px] items-center justify-between left-0 px-[23.992px] top-0 w-[393px]" data-node-id="571:1635" data-name="status-bar">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[13.995px] whitespace-nowrap" data-node-id="571:1636">
          9:21
        </p>
        <div className="content-stretch flex gap-[7.997px] items-start relative shrink-0" data-node-id="571:1637" data-name="status-icons">
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1638" data-name="ios-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosSignal} />
          </div>
          <div className="relative shrink-0 size-[19.993px]" data-node-id="571:1640" data-name="ios-wifi-signal">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosWifiSignal} />
          </div>
          <div className="h-[19.993px] relative shrink-0 w-[27.991px]" data-node-id="571:1642" data-name="ios-battery-full">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIosBatteryFull} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[12px] top-[54px] w-[368px]" data-node-id="571:1644" data-name="screen-content">
        <div className="content-stretch flex h-[51.264px] items-center justify-between px-[21.97px] relative shrink-0 w-full" data-node-id="571:1645" data-name="screen-header">
          <div className="bg-white border-[0.915px] border-[var(--淡蓝,#d1ecfa)] border-solid content-stretch flex items-center justify-center relative rounded-[18.308px] shrink-0 size-[36.617px]" data-node-id="571:1646" data-name="back-button">
            <div className="relative shrink-0 size-[18.308px]" data-node-id="571:1647" data-name="chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronLeft} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17.522px] whitespace-nowrap" data-node-id="571:1649">
            Trip Summary
          </p>
          <div className="bg-[rgba(0,0,0,0)] relative shrink-0 size-[36.617px]" data-node-id="571:1650" data-name="spacer-right" />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[19.451px] items-start left-[calc(50%-0.02px)] p-[23.341px] top-[108px] w-[390.961px]" data-node-id="571:1651" data-name="main-body">
        <div className="content-stretch flex flex-col gap-[11.67px] items-center pb-[9.725px] relative shrink-0 w-full" data-node-id="571:1652" data-name="rating-header">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[17.506px] text-center whitespace-nowrap" data-node-id="571:1653">
            Rate Driver
          </p>
          <div className="content-stretch flex gap-[7.78px] items-start relative shrink-0" data-node-id="571:1654" data-name="star-row">
            <div className="relative shrink-0 size-[31.121px]" data-node-id="571:1655" data-name="star">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar} />
            </div>
            <div className="relative shrink-0 size-[31.121px]" data-node-id="571:1657" data-name="star">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar1} />
            </div>
            <div className="relative shrink-0 size-[31.121px]" data-node-id="571:1659" data-name="star">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar2} />
            </div>
            <div className="relative shrink-0 size-[31.121px]" data-node-id="571:1661" data-name="star">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar3} />
            </div>
            <div className="relative shrink-0 size-[31.121px]" data-node-id="571:1663" data-name="star">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStar4} />
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-[19.306997299194336px_7.78px] items-start justify-center pt-[7.78px] relative shrink-0 w-full" data-node-id="571:1665" data-name="eval-tags">
            <div className="bg-[var(--浅蓝,#f0f9ff)] content-stretch flex items-center px-[9.725px] py-[3.89px] relative rounded-[19.307px] shrink-0" data-node-id="571:1666" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.698px] whitespace-nowrap" data-node-id="571:1667">
                On Time
              </p>
            </div>
            <div className="bg-[var(--浅蓝,#f0f9ff)] content-stretch flex items-center px-[9.725px] py-[3.89px] relative rounded-[19.307px] shrink-0" data-node-id="571:1668" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.698px] whitespace-nowrap" data-node-id="571:1669">
                Safe
              </p>
            </div>
            <div className="bg-[var(--浅蓝,#f0f9ff)] content-stretch flex items-center px-[9.725px] py-[3.89px] relative rounded-[19.307px] shrink-0" data-node-id="571:1670" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.698px] whitespace-nowrap" data-node-id="571:1671">
                Friendly
              </p>
            </div>
            <div className="bg-[var(--浅蓝,#f0f9ff)] content-stretch flex items-center px-[9.725px] py-[3.89px] relative rounded-[19.307px] shrink-0" data-node-id="571:1672" data-name="badge">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1ea6fc] text-[10.698px] whitespace-nowrap" data-node-id="571:1673">
                Clean
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch drop-shadow-[0px_3.886px_5.84px_rgba(6,64,32,0.08)] flex flex-col gap-[9.725px] items-start p-[11.67px] relative rounded-[19.451px] shrink-0 w-full" data-node-id="571:1674" data-name="map-playback-card">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[13.616px] whitespace-nowrap" data-node-id="571:1675">
            Route Playback
          </p>
          <div className="h-[140px] relative rounded-[11.67px] shrink-0 w-full" data-node-id="571:1676" data-name="map">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[11.67px]">
              <img alt="" className="absolute h-[100.29%] left-[0.01%] max-w-none top-[0.01%] w-[99.96%]" src={imgMap} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch drop-shadow-[0px_3.886px_5.84px_rgba(6,64,32,0.08)] flex flex-col gap-[11.67px] items-start p-[15.561px] relative rounded-[19.451px] shrink-0 w-full" data-node-id="571:1677" data-name="cost-details-card">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#1b4332] text-[13.616px] whitespace-nowrap" data-node-id="571:1678">
            Fare Breakdown
          </p>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-start justify-between leading-[normal] not-italic relative shrink-0 text-[12.643px] w-full whitespace-nowrap" data-node-id="571:1679" data-name="fee-item">
            <p className="relative shrink-0 text-[#6b7280]" data-node-id="571:1680">
              Base Fare
            </p>
            <p className="relative shrink-0 text-[#1b4332]" data-node-id="571:1681">
              ¥ 12.00
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-start justify-between leading-[normal] not-italic relative shrink-0 text-[12.643px] w-full whitespace-nowrap" data-node-id="571:1682" data-name="fee-item">
            <p className="relative shrink-0 text-[#6b7280]" data-node-id="571:1683">
              Distance (4.2 km)
            </p>
            <p className="relative shrink-0 text-[#1b4332]" data-node-id="571:1684">
              ¥ 10.50
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-start justify-between leading-[normal] not-italic relative shrink-0 text-[12.643px] text-[color:var(--中蓝,#1b6ff1)] w-full whitespace-nowrap" data-node-id="571:1685" data-name="fee-item">
            <p className="relative shrink-0" data-node-id="571:1686">
              Kids Coupon
            </p>
            <p className="relative shrink-0" data-node-id="571:1687">
              - ¥ 7.00
            </p>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="571:1688" data-name="Line">
            <div className="absolute inset-[-0.97px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="571:1689" data-name="total-row">
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[14.588px]" data-node-id="571:1690">
              Total Paid
            </p>
            <p className="font-['Inter:Extra_Bold'] font-extrabold relative shrink-0 text-[19.451px] text-[color:var(--天蓝,#1ea6fc)]" data-node-id="571:1691">
              ¥ 15.50
            </p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%-0.02px)] p-[23.341px] top-[675px] w-[390.961px]" data-node-id="571:1692" data-name="bottom-cta">
        <div className="bg-gradient-to-r content-stretch drop-shadow-[0px_7.771px_7.783px_rgba(30,166,252,0.25)] flex from-[#1a6bf0] gap-[7.78px] h-[50.572px] items-center justify-center relative rounded-[24.134px] shrink-0 to-[#1ea6fc] w-full" data-node-id="571:1693" data-name="button">
          <div className="relative shrink-0 size-[15.561px]" data-node-id="571:1694" data-name="shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShieldCheck} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[14.588px] text-white whitespace-nowrap" data-node-id="571:1696">
            Confirm ¥ 25.50
          </p>
        </div>
      </div>
      <div className="absolute contents left-0 top-[789px]" data-node-id="571:1697" data-name="Group">
        <div className="absolute bg-[var(--浅蓝,#f0f9ff)] h-[63px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-[789px] w-[393px]" data-node-id="571:1698" />
        <div className="absolute content-stretch flex flex-col items-center left-[18.31px] top-[803px] w-[65px]" data-node-id="571:1699" data-name="tab-首页">
          <div className="relative shrink-0 size-[27.846px]" data-node-id="571:1700" data-name="home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1702">
            home
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[91.31px] top-[803px] w-[65px]" data-node-id="571:1703" data-name="tab-订单">
          <div className="relative shrink-0 size-[28px]" data-node-id="578:108" data-name="chat">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChat} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1706">
            chat
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[163.31px] top-[803px] w-[65px]" data-node-id="571:1707" data-name="tab-用餐">
          <Taxi className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1709">
            taxi
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[235.31px] top-[803px] w-[66px]" data-node-id="571:1710" data-name="tab-用餐">
          <HealthHeartPulse className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1712">
            vitals
          </p>
        </div>
        <div className="absolute content-stretch flex flex-col items-center left-[308.31px] top-[803px] w-[65px]" data-node-id="571:1713" data-name="tab-用餐">
          <SettingTwo className="relative shrink-0 size-[28px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11.085px] text-[color:var(--灰蓝注释,#6c7381)] whitespace-nowrap" data-node-id="571:1715">
            setting
          </p>
        </div>
      </div>
    </div>
  );
}