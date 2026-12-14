import type { Guide } from "@/data/types";

// Visa & Entry
import visaFreeCountries from "./visa-free-countries";
import transit240 from "./240-hour-transit";
import chinaTouristVisaL from "./china-tourist-visa-l";
import specialVisaFree from "./special-visa-free";
import onlineArrivalCard from "./online-arrival-card";
import arrivalImmigration from "./arrival-immigration";
import chinaApostilleLegalisation from "./china-apostille-legalisation";
import chinaEntryExitLawsForeigners from "./china-entry-exit-laws-foreigners";
// Money & Internet
import alipayWechatPay from "./alipay-wechat-pay";
import atmCashDcc from "./atm-cash-dcc";
import sendingMoneyToChina from "./sending-money-to-china";
import internetEsim from "./internet-esim";
import essentialApps from "./essential-apps";
// Transport
import highSpeedTrains from "./high-speed-trains";
import metroDidiMaps from "./metro-didi-maps";
import domesticFlights from "./domestic-flights";
import airports from "./airports";
import sharedBikes from "./shared-bikes";
import drivingInChina from "./driving-in-china";
import hongKongToMainland from "./hong-kong-to-mainland";
// Food & Shopping
import foodOrderingAllergies from "./food-ordering-allergies";
import bubbleTeaCoffee from "./bubble-tea-coffee";
import foodDeliveryLuggage from "./food-delivery-luggage";
import shoppingTaxRefund from "./shopping-tax-refund";
// Practical
import hotelsInChina from "./hotels-in-china";
import medicationsCustomsLostPhone from "./medications-customs-lost-phone";
import noChinesePhoneNumber from "./no-chinese-phone-number";
import dailyRealitiesCultureShock from "./daily-realities-culture-shock";
import soloTravelChina from "./solo-travel-china";
import chinaTravelScams from "./china-travel-scams";
import whatToPackForChina from "./what-to-pack-for-china";
import attractionTickets from "./attraction-tickets";
import whenToGo from "./when-to-go";
import safetyHealth from "./safety-health";
import workingLivingChinaBusinessExpats from "./working-living-china-business-expats";

export const GUIDES: Guide[] = [
  visaFreeCountries,
  transit240,
  chinaTouristVisaL,
  specialVisaFree,
  onlineArrivalCard,
  arrivalImmigration,
  chinaApostilleLegalisation,
  chinaEntryExitLawsForeigners,
  alipayWechatPay,
  atmCashDcc,
  sendingMoneyToChina,
  internetEsim,
  essentialApps,
  highSpeedTrains,
  metroDidiMaps,
  domesticFlights,
  airports,
  sharedBikes,
  drivingInChina,
  hongKongToMainland,
  foodOrderingAllergies,
  bubbleTeaCoffee,
  foodDeliveryLuggage,
  shoppingTaxRefund,
  hotelsInChina,
  medicationsCustomsLostPhone,
  noChinesePhoneNumber,
  dailyRealitiesCultureShock,
  soloTravelChina,
  chinaTravelScams,
  whatToPackForChina,
  attractionTickets,
  whenToGo,
  safetyHealth,
  workingLivingChinaBusinessExpats,
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesByCategory = (c: Guide["category"]) => GUIDES.filter((g) => g.category === c);
