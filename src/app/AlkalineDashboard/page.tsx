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

import SectionChooseDate from "./_components/SectionChooseDate";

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


export default function AlkalineDashboard() {
  // const { selected_time_frame } = searchParams;
  // const extractTimeFrame = createTimeFrameExtractor(selected_time_frame);

  const bgColorHeader = "bg-[#B162AF] dark:bg-[#C558C4]";
  const bgColorChartContainer = "bg-[#FFFFFF] dark:bg-gray-dark";

  const ColorHeader = "text-global-10 dark:text-dark-8";
  const ColorHeaderChart = "text-[#000000] dark:text-dark-6";
  const ColorChart = "#000000";

  const chartColor1 = "#B162AF";
  const chartColor2 = "#0077c8";

  const chartColor3 = "#239BA7";
  const chartColor4 = "#60B813";
  const chartColor5 = "#E1AA36";

  const [ReceiveData, setReceiveData] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank1, setReceiveTank1] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank2, setReceiveTank2] = useState<ChartDataPoint[]>([]);

  const [wgcacak, setWgcacak] = useState<Wgcacak | null>(null);
  const [period, setPeriod] = useState<string>("thisweek");
  const [date_start, setDate_start] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [date_end, setDate_end] = useState(format(new Date(), 'yyyy-MM-dd'));

  const {data:Alkaliconsumed} = useSWR(`/api/alkaliconsumed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher);
  const {data:Alkalirecieved} = useSWR(`/api/alkalirecieved?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Alkalimixed} = useSWR(`/api/alkalimixed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Alkalitankmixed} = useSWR(`/api/alkalitankmixed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Alkalitankstore} = useSWR(`/api/alkalitankstore?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)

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
  
  // Consumed
  const [alkaliPieData, setAlkaliPieData] = useState<PieDataPoint[]>([]);

  // Recieved
  useEffect(() => {

    if (Alkalirecieved) {


      setReceiveData(Alkalirecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.total_tank_fill,
      })));

      setReceiveTank1(Alkalirecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.kg_101N,
      })));

      setReceiveTank2(Alkalirecieved.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item.kg_102N,
      })));
    }

  }, [Alkalirecieved]);

  // Mixed 
  const [alkaliRoMixData, setAlkaliRoMixData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Alkalimixed) {

      setAlkaliRoMixData(Alkalimixed.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        main_volume: item.chemical_data,
        ro_volume: item.ro_data,
      })));
    }

  }, [Alkalimixed]);

  // tank Mixed
  const [alkaliTankMixData, setAlkaliTankMixData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Alkalitankmixed) {
      setAlkaliTankMixData(Alkalitankmixed.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        data_remaining_tank_Mix: item.data_remaining_tank_Mix,
        tank_Mix_between_day: item.tank_Mix_between_day,
      })));
    }

  }, [Alkalitankmixed]);

  // tank Store
  const [alkaliTankStoreData, setAlkaliTankStoreData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Alkalitankstore) {
      setAlkaliTankStoreData(Alkalitankstore.result.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        data_remaining_tank_Store: item.data_remaining_tank_Store,
        tank_Store_between_day: item.tank_Store_between_day,
      })));
    }

  }, [Alkalitankstore]);



  const [pd1AlkaliLineConsumedData, setPd1AlkaliLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd2AlkaliLineConsumedData, setPd2AlkaliLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd3AlkaliLineConsumedData, setPd3AlkaliLineConsumedData] = useState<ChartDataPoint[]>([]);

  // setAlkaliPieData([])

  // if (error) return <div>Failed to load consumed data</div>;
  // if (isLoading) return <div>Loading Chart Data...</div>;

  useEffect( () => {

    // console.log("useEffect [Alkaliconsumed] is triggered");

    if (!Alkaliconsumed || !Alkaliconsumed.result || Alkaliconsumed.result.length === 0) {
      setAlkaliPieData([]);
      setPd1AlkaliLineConsumedData([]);
      setPd2AlkaliLineConsumedData([]);
      setPd3AlkaliLineConsumedData([]);
      return;
    }

      const results = Alkaliconsumed.result;

      // --- 1. แยกข้อมูลสำหรับ Line Chart ตาม Plant ---
      // const pd1Raw = results.filter((item: any) => item);
      // const pd2Raw = results.filter((item: any) => item);
      // const pd3Raw = results.filter((item: any) => item);

      // console.log("pd1Raw >> ",pd1Raw)

      const mapData = (dataArray: any[] ,plant: string) => dataArray.map((item: any) => ({
        name: format((Number(item.UnixTimestamp) * 1000), 'yyyy-MM-dd HH:mm'),
        value: item[plant] || 0, // ใช้คีย์ volume ตาม JSON
      }));
      
      setPd1AlkaliLineConsumedData(mapData(results, "usepd1"));
      setPd2AlkaliLineConsumedData(mapData(results, "usepd2"));
      setPd3AlkaliLineConsumedData(mapData(results, "usepd3"));
      
      // console.log("Results for Pie Chart >> ", results);
      // console.log("Results Pd1AlkaliLineConsumedData >> ", pd1AlkaliLineConsumedData.map((d: any) => d.json()));
      // console.log("Results Pd2AlkaliLineConsumedData >> ", pd2AlkaliLineConsumedData.map((d: any) => d.json()));
      // console.log("Results Pd3AlkaliLineConsumedData >> ", pd3AlkaliLineConsumedData.map((d: any) => d.json()));
      // console.log("Results >> ", results);

      // --- 2. คำนวณ Pie Chart (เปลี่ยนจากค่าล่าสุด เป็นค่า SUM) ---


      // ใช้ reduce เพื่อรวมค่า volume ทั้งหมดใน array ของแต่ละ Plant
      const pd1Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd1) || 0), 0);
      const pd2Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd2) || 0), 0);
      const pd3Sum = results.reduce((acc: number, curr: any) => acc + (Number(curr.usepd3) || 0), 0);

      const sumTotal = pd1Sum + pd2Sum + pd3Sum;

      if (sumTotal > 0) {
        setAlkaliPieData([
          { name: 'PD1', value: (100 * pd1Sum / sumTotal), color: chartColor3 },
          { name: 'PD2', value: (100 * pd2Sum / sumTotal), color: chartColor4 },
          { name: 'PD3', value: (100 * pd3Sum / sumTotal), color: chartColor5 }
        ]);
      } else {
        setAlkaliPieData([]);
      }

  }, [Alkaliconsumed]); // dependency array

  // const ModeCard: React.FC<{ mode: ModeCardData }> = ({ mode }) => (
  //   <div className={`${mode.bgColor} card_realtime_mode`}>

  //     <div className={`${mode.bgColor} ${mode.textColor} text-base lg:text-2xl`}>
  //         <p>Alkaline Mixer</p>
  //     </div>
      
  //     <div className='card_realtime_text_value_Headerlayer'>
  //       <p className={`card_realtime_text_title_HeaderMode ${mode.textColor}`}>
  //         {mode.title} :
  //       </p>
  //       <p className={`card_realtime_text_value_HeaderMode ${mode.value === 'Auto Start' ? 'text-green-500' : 'text-red-500'}`}>
  //         {mode.value}
  //       </p> 

  //     </div>

  //   </div>
  //   );

    const ModeCard: React.FC<{ mode: ModeCardData }> = ({ mode }) => {
      const isAutoStart = mode.value === 'Auto Start';

      return (
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-6 rounded-2xl bg-gradient-to-r from-[#B162AF] to-[#863472] text-white shadow-lg w-full gap-4`}>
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

  return (
    <>

      <ModeCard mode={{ 
      
        name: 'Alkaline Mixer',
        subtitle: 'Line A operational status and system health',
        title: 'LINE A Mode', 
        value: checkMode(wgcacak?.Auto_Mode_N || 0, wgcacak?.PB_Start_Auto_N || 0), 
        bgColor: `${bgColorHeader}`, 
        textColor: `${ColorHeader}`,

      }} />

      {/* <h1 className="font-bold">Read time</h1>

      <hr className="my-4"/>

      <Suspense fallback={<OverviewCardsSkeleton />}>
          <OverviewCardsGroup />
      </Suspense> */}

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
        {/* <SectionChooseDate
          period={period}
          date_start={date_start}
          date_end={date_end}
          onChangePeriod={(val) => setPeriod(val)}
          onChangeDate_start={(val) => setDate_start(val)}
          onChangeDate_end={(val) => setDate_end(val)}
        /> */}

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
              Iitlename: "คงเหลือ NaOH รวมสูตร",
              subTitle: "Total volume (kilograms)",
              key_value:"NaOH",
              Data: ReceiveData,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: chartColor1,
              LegendName: "NaOH Total (kg)"
            }}
          />

          <ChartRecieve

            tank = {{
              Iitlename: "คงเหลือ NaOH TANK 1 (LT101N) รวมสูตร ",
              subTitle: "Tank 1 (kilograms)",
              key_value:"NaOH",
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
              Iitlename: "คงเหลือ NaOH TANK 2 (LT102N) รวมสูตร",
              subTitle: "Tank 2 (kilograms)",
              key_value:"NaOH",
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
                Iitlename: "NaOH & RO Used in Mixer",
                subTitle: "ผสมเข้า (Liters)",
                key_value:"NaOH",
                Data: alkaliRoMixData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor1: "#A45C99",
                chartColor2: "#39BBF2",
              }}
            />

          {/* </div> */}

          {/* <div className='h-[420px]'> */}

            <CharttankMix
              tank = {{
                Iitlename: "คงเหลือ NaOH Mixer",
                key_value:"NaOH",
                subTitle: "Tank 3 (Liters)",
                Data: alkaliTankMixData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor1: "#2BC98F",
                chartColor2: chartColor2,
                LegendName: "Mixer TANK 3 (L)"
              }}
            />

          {/* </div> */}

          {/* <div className='h-[420px]'> */}

            <CharttankStore
              tank = {{
                Iitlename: "คงเหลือ NaOH Store",
                subTitle: "Tank 4 (Liters)",
                key_value:"NaOH",
                Data: alkaliTankStoreData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor1: "#F3B31E",
                chartColor2: chartColor2,
                LegendName: "Store TANK 4 (L)"
              }}
            />

          {/* </div> */}

          {/* <div className='h-[420px]'> */}
            {/* Alkali Used */}
            <ChartPieUsed
              tank = {{
                // Iitlename: "PD1 PD2 PD3 NaOH Used", Usage distribution
                Iitlename: "Usage distribution",
                subTitle: "สัดส่วนที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"NaOH",
                Data: alkaliPieData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor1,
                LegendName: " "
              }}
            />

          {/* </div> */}


          <div className='grid grid-cols-1 col-span-2 gap-8 lg:max-h-[400px] xl:max-h-[700px]  pr-2'>

            <ChartlineUsed
              tank = {{
                Iitlename: "PD1 NaOH Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"NaOH",
                Data: pd1AlkaliLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor3,
                LegendName: "PD1"
              }}
            />

            <ChartlineUsed
              tank = {{
                Iitlename: "PD2 NaOH Used",
                subTitle: "ที่ใช้ไปจาก Tank Store (Liter)",
                key_value:"NaOH",
                Data: pd2AlkaliLineConsumedData,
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
                key_value:"NaOH",
                Data: pd3AlkaliLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor5,
                LegendName: "PD3"
              }}
            />

          </div>


      </div>
    </>
  );
}
