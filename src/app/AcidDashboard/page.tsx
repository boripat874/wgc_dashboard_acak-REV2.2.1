"use client";
// import { FillOverview } from "@/components/Charts/fill-overview";
// import { UsedDevices } from "@/components/Charts/used-devices";
// import { TransferOverview } from "@/components/Charts/transfer-overview";
// import { TopChannels } from "@/components/Tables/top-channels";
// import { TopChannelsSkeleton } from "@/components/Tables/top-channels/skeleton";
// import { createTimeFrameExtractor } from "@/utils/timeframe-extractor";
import { Suspense } from "react";
import { OverviewCardsGroup } from "./_components/overview-cards";
import { format, subHours } from 'date-fns';

import SectionChooseDate from "./_components/SectionChooseDate";

import { OverviewCardsSkeleton } from "./_components/overview-cards/skeleton";

import {checkMode,checkStatusMotor,generate24HourTimeline} from '@/app/ModuleFuntion';
import { useState, useEffect} from "react";

import {Wgcacak} from "@/app/interface";

import {
  ChartRecieve,
  ChartMix,
  CharttankMix,
  CharttankStore,
  ChartPieUsed,
  ChartlineUsed

} from "@/components/Charts/chart"

import useSWR from 'swr';
import { fetcher } from "@/app/utils/fetcher";

interface ModeCardData {
  name?: string;
  subtitle?: string;
  title: string;
  value: string;
  bgColor: string;
  textColor: string;
}

type PropsType = {
  searchParams: Promise<{
    selected_time_frame?: string;
  }>;
};

interface ChartDataPoint {
  name: string;
  value?: number;
  acid?: number;
  alkali?: number;
  ro?: number;
}

interface PieDataPoint {
  name: string;
  value: number;
  color: string;
}


export default function AlkalineDashboard({ searchParams }: PropsType) {
  // const { selected_time_frame } = searchParams;
  // const extractTimeFrame = createTimeFrameExtractor(selected_time_frame);

  const bgColorHeader = "bg-[#ED9832]";
  const bgColorChartContainer = "bg-[#FFFFFF] dark:bg-gray-dark";

  const ColorHeader = "text-global-10 dark:text-dark-8";
  const ColorHeaderChart = "text-[#000000] dark:text-dark-6";
  const ColorChart = "#000000";

  const chartColor1 = "#ED9832";
  const chartColor2 = "#0077c8";

  const chartColor3 = "#239BA7";
  const chartColor4 = "#60B813";
  const chartColor5 = "#E1AA36";
  const chartColor6 = "#ff99ff";

  const [ReceiveData, setReceiveData] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank1, setReceiveTank1] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank2, setReceiveTank2] = useState<ChartDataPoint[]>([]);

  const [wgcacak, setWgcacak] = useState<Wgcacak | null>(null);
  const [period, setPeriod] = useState<string>("thisweek");
  const [date_start, setDate_start] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [date_end, setDate_end] = useState(format(new Date(), 'yyyy-MM-dd'));


  
  const {data:Acidrecieved} = useSWR(`/api/acidrecieved?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Acidmixed} = useSWR(`/api/acidmixed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Acidtankmixed} = useSWR(`/api/acidtankmixed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Acidtankstore} = useSWR(`/api/acidtankstore?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data: Wgcacak} = useSWR(`/api/wgcacak`, fetcher)

  useEffect(() => {

    // if (Wgcacak) {
    //   setWgcacak(Wgcacak);
    // }

    if (Wgcacak) {
    const nowSeconds = Math.floor(Date.now() / 1000);
    const lastUpdate = Number(Wgcacak.Lastupdate) || 0;
    const diffSeconds = nowSeconds - lastUpdate;

    if (diffSeconds > 60) {
      
      // ระบุ Record<string, number> เพื่อให้ยอมรับการ index ด้วย string
      const offlineData = Object.keys(Wgcacak).reduce((acc, key) => {
        acc[key] = 0;
        return acc;
      }, {} as Record<string, any>) as Wgcacak; // cast กลับเป็น Wgcacak ตอนจบ
      
      setWgcacak(offlineData);
    } else {
      setWgcacak(Wgcacak);
    }
  }

  }, [Wgcacak]);

  useEffect(() => {
 
    if (Acidrecieved) {

      setReceiveData(Acidrecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.total_tank_fill,
      })));

      setReceiveTank1(Acidrecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.kg_101H,
      })));

      setReceiveTank2(Acidrecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.kg_102H,
      })));
    }

  }, [Acidrecieved]);

  // Mixed 
  const [acidRoMixData, setAcidRoMixData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Acidmixed) {
      setAcidRoMixData(Acidmixed.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        main_volume: item.chemical_data,
        ro_volume: item.ro_data,
      })));
    }

  }, [Acidmixed]);

  // tank mixed
  const [acidTankMixedData, setAcidTankMixedData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Acidtankmixed) {
      setAcidTankMixedData(Acidtankmixed.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        data_remaining_tank_Mix: item.data_remaining_tank_Mix,
        tank_Mix_between_day: item.tank_Mix_between_day,
      })));
    }

  }, [Acidtankmixed]);

  // tank store
  const [acidTankStoreData, setAcidTankStoreData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Acidtankstore) {
      setAcidTankStoreData(Acidtankstore.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        data_remaining_tank_Store: item.data_remaining_tank_Store,
        tank_Store_between_day: item.tank_Store_between_day,
      })));
    }

  }, [Acidtankstore]);

  // Consumed
  const [acidPieData, setAcidPieData] = useState<PieDataPoint[]>([]);

  const {data:Acidconsumed} = useSWR(`/api/acidconsumed?plant=PD1&period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher);

  const [pd1AcidLineConsumedData, setPd1AcidLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd2AcidLineConsumedData, setPd2AcidLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd3AcidLineConsumedData, setPd3AcidLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [esAcidLineConsumedData, setEsAcidLineConsumedData] = useState<ChartDataPoint[]>([]);

    useEffect(() => {

        if (!Acidconsumed || !Acidconsumed.result || Acidconsumed.result.length === 0) {
          setAcidPieData([]);
          setPd1AcidLineConsumedData([]);
          setPd2AcidLineConsumedData([]);
          setPd3AcidLineConsumedData([]);
          setEsAcidLineConsumedData([]);
          return;
        }

        const results = Acidconsumed.result;

        // --- 1. แยกข้อมูลสำหรับ Line Chart ตาม Plant ---
        // const pd1Raw = results.filter((item: any) => item.plant === "PD1");
        // const pd2Raw = results.filter((item: any) => item.plant === "PD2");
        // const pd3Raw = results.filter((item: any) => item.plant === "PD3");

        const mapData = (dataArray: any[] ,plant: string) => dataArray.map((item: any) => ({
          name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
          value: item[plant] || 0, // ใช้คีย์ volume ตาม JSON
        }));

        setPd1AcidLineConsumedData(mapData(results, 'usepd1'));
        setPd2AcidLineConsumedData(mapData(results, 'usepd2'));
        setPd3AcidLineConsumedData(mapData(results, 'usepd3'));
        setEsAcidLineConsumedData(mapData(results, 'usees'));

        // --- 2. คำนวณ Pie Chart (เปลี่ยนจากค่าล่าสุด เป็นค่า SUM) ---

      // ใช้ reduce เพื่อรวมค่า volume ทั้งหมดใน array ของแต่ละ Plant
      const pd1Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd1) || 0), 0);
      const pd2Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd2) || 0), 0);
      const pd3Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd3) || 0), 0);
      const esSum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usees) || 0), 0);


      const sumTotal = pd1Sum + pd2Sum + pd3Sum + esSum;

      if (sumTotal > 0) {
        setAcidPieData([
          { name: 'PD1', value: (100 * pd1Sum / sumTotal), color: chartColor3 },
          { name: 'PD2', value: (100 * pd2Sum / sumTotal), color: chartColor4 },
          { name: 'PD3', value: (100 * pd3Sum / sumTotal), color: chartColor5 },
          { name: 'ES', value: (100 * esSum / sumTotal), color: chartColor6 }
        ]);
      } else {
        setAcidPieData([]);
      }
    
      }, [Acidconsumed]); // dependency array


  // const ModeCard: React.FC<{ mode: ModeCardData }> = ({ mode }) => (

  //   <div className={`${mode.bgColor} card_realtime_mode`}>

  //     <div className={`${mode.bgColor} ${mode.textColor} text-base lg:text-2xl`}>
  //         <p>Acid Mixer</p>
  //     </div>

  //     <div className='card_realtime_text_value_Headerlayer'>
  //       <h3 className={`card_realtime_text_title_HeaderMode ${mode.textColor}`}>
  //         {mode.title} :
  //       </h3>
  //       <p className={`card_realtime_text_value_HeaderMode ${mode.value === 'Auto Start' ? 'text-green-500' : 'text-red-500'}`}>
  //           {mode.value}
  //         </p>

  //     </div>

  //   </div>
  //     );

    const ModeCard: React.FC<{ mode: ModeCardData }> = ({ mode }) => {
      const isAutoStart = mode.value === 'Auto Start';

      return (
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-6 rounded-2xl bg-gradient-to-r from-[#ED9832] to-[#ac6e24] text-white shadow-lg w-full gap-4`}>
          {/* ฝั่งซ้าย: Title & Subtitle */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              
              {/* ไอคอนหลอดทดลอง (SVG) */}
              <svg
                className="w-8 h-8 "
                viewBox="0 0 640 640"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  fill="rgb(255, 255, 255)"
                  d="M384 64L224 64C206.3 64 192 78.3 192 96C192 113.7 206.3 128 224 128L224 279.5L103.5 490.3C98.6 499 96 508.7 96 518.7C96 550.4 121.6 576 153.3 576L486.7 576C518.3 576 544 550.4 544 518.7C544 508.7 541.4 498.9 536.5 490.3L416 279.5L416 128C433.7 128 448 113.7 448 96C448 78.3 433.7 64 416 64L384 64zM288 279.5L288 128L352 128L352 279.5C352 290.6 354.9 301.6 360.4 311.3L402 384L238 384L279.6 311.3C285.1 301.6 288 290.7 288 279.5z"
                />
              </svg>

              <h2 className="text-xl md:text-2xl font-bold tracking-wide">
                {mode.name || 'Alkaline Mixer'}
              </h2>
            </div>
            <p className="text-xs md:text-sm text-purple-200 font-normal">
              {mode.subtitle || 'Line A operational status and system health'}
            </p>
          </div>

          {/* ฝั่งขวา: Badge status */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 self-end sm:self-auto">
            <span className="text-sm font-medium tracking-wide text-purple-100">
              {mode.title} :
            </span>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white shadow-sm">
              {/* จุดไฟสถานะ */}
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isAutoStart ? 'bg-emerald-500' : 'bg-rose-400'
                }`}
              />
              <span
                className={`text-sm font-semibold ${
                  isAutoStart ? 'text-emerald-600' : 'text-purple-900'
                }`}
              >
                {mode.value}
              </span>
            </div>
          </div>
        </div>
      );
    };

  const ChartContainer: React.FC<{ title: string; children: React.ReactNode; className?: string, chartClassName?: string }> = ({ 
      title, 
      children, 
      className = '' ,
      chartClassName = '' 
    }) => (
      <div className={`${bgColorChartContainer} rounded-[5px] flex flex-col gap-2 sm:gap-3 lg:gap-4 justify-start items-start w-full ${className}`}>
        <div className="flex justify-start items-center w-full p-2 sm:p-3 lg:p-4">
          <h3 className={`text-base sm:text-lg lg:text-lg font-inter font-normal leading-5 sm:leading-6 text-left ${ColorHeaderChart} ml-2 sm:ml-3`}>
            {title}
          </h3>
        </div>
        <div className={`${chartClassName != ''? chartClassName : 'w-full h-[200px] sm:h-[250px] lg:h-[300px] p-2 sm:p-4'}`} >
          {children}
        </div>
      </div>
    );

    // console.log("wgcacak :: ",wgcacak)

  return (
    <>

      <ModeCard mode={{ 
      
        name: 'Acid Mixer',
        subtitle: 'Line A operational status and system health',
        title: 'LINE A Mode', 
        value: checkMode(wgcacak?.Auto_Mode_N || 0, wgcacak?.PB_Start_Auto_N || 0), 
        bgColor: `${bgColorHeader}`, 
        textColor: `${ColorHeader}`,

      }} />

      <div className="w-full p-4 space-y-4">

      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* ไอคอนหยดน้ำ (Droplet Icon) */}
          <svg
            className="w-5 h-5 text-blue-500 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
          <h1 className="text-lg font-bold text-slate-800 dark:text-slate-200">
            Tank Levels & Reading Time
          </h1>
        </div>

        {/* Badge แสดงสถานะ Live Update */}
        <span className="px-3 py-1 text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-slate-600 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-500">
          Live Update
        </span>
      </div>

      {/* Content Cards Container */}
      <Suspense fallback={<OverviewCardsSkeleton />}>
        <OverviewCardsGroup />
      </Suspense>
    </div>

    {/* Header Analytics Bar */}
    <div className="flex flex-col mt-2 sm:flex-row sm:items-center justify-between gap-4">
      
      {/* Title ฝั่งซ้าย */}
      <div className="flex items-center gap-2.5">
        {/* ไอคอน Bar Chart ตามรูปภาพ */}
        <svg
          className="w-5 h-5 text-purple-600 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 18h18v2H3v-2zm2-5h3v4H5v-4zm6-5h3v9h-3V8zm6-4h3v13h-3V4z" />
        </svg>

        <h1 className="text-lg font-bold text-slate-800 dark:text-white">
          Historical Analytics
        </h1>
      </div>

      {/* Section เลือกวันที่ฝั่งขวา */}
      <SectionChooseDate
        period={period}
        date_start={date_start}
        date_end={date_end}
        onChangePeriod={(val) => setPeriod(val)}
        onChangeDate_start={(val) => setDate_start(val)}
        onChangeDate_end={(val) => setDate_end(val)}
      />
    </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 mt-4 gap-4 lg:gap-8 w-full">

          {/* Recieve */}
          <ChartRecieve

            tank = {{
              Iitlename: "คงเหลือ HCI รวมสูตร",
              subTitle: "Total volume (kilograms)",
              key_value:"HCI",
              Data: ReceiveData,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: chartColor1,
              LegendName: "HCI Total (kg)"
            }}
          />

          <ChartRecieve

            tank = {{
              Iitlename: "คงเหลือ HCI TANK 1 (LT101H) รวมสูตร",
              subTitle: "Tank 1 (kilograms)",
              key_value:"HCI",
              Data: ReceiveTank1,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: "#EE9A98",
              LegendName: "TANK 1 (kg)"
            }}
          />

          <ChartRecieve

            tank = {{
              Iitlename: "คงเหลือ HCI TANK 2 (LT102H) รวมสูตร",
              subTitle: "Tank 2 (kilograms)",
              key_value:"HCI",
              Data: ReceiveTank2,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: "#757BF5",
              LegendName: "TANK 2 (kg)"
            }}
          />

          {/* <div className='h-[420px]'> */}
            {/* Mix */}
            <ChartMix
              tank = {{
                Iitlename: "HCI & RO Used in Mixer (Liter)",
                subTitle: "ผสมเข้า (Liters)",
                key_value:"HCI",
                Data: acidRoMixData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor1: "#A45C99",
                chartColor2: "#39BBF2",
              }}
            />

          {/* </div> */}

          <CharttankMix
            tank = {{
              Iitlename: "คงเหลือ HCI Mixer",
              key_value:"HCI",
              subTitle: "Tank 3 (Liters)",
              Data: acidTankMixedData,  
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor1: "#2BC98F",
              chartColor2: chartColor3,
              LegendName: "Mixer TANK 3 (L)"
            }}
          />

          <CharttankStore
            tank = {{
              Iitlename: "คงเหลือ HCI Store",
              subTitle: "Tank 4 (Liters)",
              key_value:"HCI",
              Data: acidTankStoreData,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor1: "#F3B31E",
              chartColor2: chartColor2,
              LegendName: "Store TANK 4 (L)"
            }}
          />

          {/* Used */}
          {/* <div className='h-[420px]'> */}
            {/* Acid Used */}
            <ChartPieUsed
              tank = {{
                Iitlename: "Usage distribution",
                subTitle: "สัดส่วนที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"HCI",
                Data: acidPieData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor1,
                LegendName: " "
              }}
            />

          {/* </div> */}


          <div className='grid grid-cols-1 col-span-2 gap-8 lg:max-h-[400px] xl:max-h-[900px]'>
          
            <ChartlineUsed
              tank = {{
                Iitlename: "PD1 HCI Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"HCI",
                Data: pd1AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor3,
                LegendName: "PD1"
              }}
            />

            <ChartlineUsed
              tank = {{
                Iitlename: "PD2 HCI Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"HCI",
                Data: pd2AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor4,
                LegendName: "PD2"
              }}
            />

            <ChartlineUsed
              tank = {{
                Iitlename: "PD3 NaOH Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"HCI",
                Data: pd3AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor5,
                LegendName: "PD3"
              }}
            />

            <ChartlineUsed
              tank = {{
                Iitlename: "ES HCI Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"HCI",
                Data: esAcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor6,
                LegendName: "ES"
              }}
            />

          </div>

        </div>
    </>
  );
}
