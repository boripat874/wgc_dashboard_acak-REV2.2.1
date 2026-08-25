import {LiquidGauge} from "./LiquidGaugeClient";

interface TankCardData {
  title: string;
  subtitle?: string;
  func?: string;
  bgColor: string;
  textColor: string;
  value_kg: string;
  value_m3: string;
  value_mm?: string;
}

interface MotorCardData {
  title: string;
  subtitle?: string;
  value: string;
  bgColor: string;
  textColor: string;
  request?: string;
  pv_L?: string;
  SP_total?: string;
  PV_total?: string;
  Timer_SP?: string;
  Timer_PV?: string;
}

interface ModeCardData {
  title: string;
  value: string;
  bgColor: string;
  textColor: string;
}
 
export const TankCard: React.FC<{ tank: TankCardData }> = ({ tank }) => {
  // คำนวณเปอร์เซ็นต์สำหรับ LiquidGauge (ตัวอย่างอ้างอิงจากระยะสูงสุด)
  const levelPercent = tank.value_mm ? (Number(tank.value_mm) / 2000) * 100 : 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-600 flex flex-col justify-between h-[220px]">

      {/* Header: Title & Subtitle */}
      <div>
        <h3 className="text-sm font-bold  leading-snug">
          {tank.title}
        </h3>
        <p className="text-xs font-medium mt-0.5">
          ({tank.subtitle})
        </p>
      </div>

      {/* Body: Value Metrics & Liquid Gauge */}
      <div className="flex items-end justify-between">
        {/* รายการแสดงผล Mass, Vol, Lvl */}
        <div className="space-y-2.5 text-xs w-full pr-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-semibold uppercase">MASS</span>
            <div className="text-right">
              <span className="font-bold  text-sm">
                {Number(tank.value_kg).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-slate-400 ml-2 font-medium">kg</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-semibold uppercase">VOL</span>
            <div className="text-right">
              <span className="font-bold  text-sm">
                {Number(tank.value_m3).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-slate-400 ml-2 font-medium">m³</span>
            </div>
          </div>

          {tank.value_mm !== undefined && (
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-semibold uppercase">LVL</span>
              <div className="text-right">
                <span className="font-bold  text-sm">
                  {Number(tank.value_mm).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-slate-400 ml-2 font-medium">mm</span>
              </div>
            </div>
          )}
        </div>

        {/* แถบแสดงระดับสารเคมี */}
        {tank.value_mm !== undefined && (
          <div className="flex-shrink-0">
            <LiquidGauge
            value={Number(tank.value_mm) / 38}
            // className="w-[50px] h-[200px]"
            height={100}
            width={25}
            fillColor="#178BCA"
            showLabel={false}
          />
          </div>
        )}
      </div>
    </div>
  );
};

export const TankCardSummary: React.FC<{ tank: TankCardData }> = ({ tank }) => (
  <div className={`p-5 rounded-2xl flex flex-col items-center w-full max-w-xs shadow-sm  bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-600`}>
      
    {/* Header Section */}
    <div className="mb-2 text-center">
      <p className={`text-sm font-bold uppercase tracking-wide  ${tank.textColor || ''}`}>
        {tank.title}
      </p>
      <p className="text-[#a07ba1] text-xs  font-bold uppercase tracking-wide mt-1">
        {tank.func} {/* หรือเปลี่ยนเป็น tank.subtitle หากข้อมูลอยู่ใน subtitle */}
      </p>
    </div>

    {/* Inner Card (White Box) */}
    <div className=" rounded-2xl shadow-[0px_2px_8px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-600 w-full px-4 py-2 flex flex-col items-center">
      
      {/* Top Value: Kilograms */}
      <div className="text-center w-full">
        <p className=" text-lg font-bold font-inter tracking-tight">
          {Number(tank.value_kg).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <p className="text-[#a0aec0] text-[10px] font-bold uppercase tracking-wider mt-1">
          Total Kilograms
        </p>
      </div>

      {/* Divider */}
      <hr className="w-[85%] border-gray-100 dark:border-slate-600 my-2" />

      {/* Bottom Value: Cubic Meters */}
      <div className="text-center w-full">
        <p className=" text-lg font-bold font-inter tracking-tight">
          {Number(tank.value_m3).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <p className="text-[#a0aec0] text-[10px] font-bold uppercase tracking-wider mt-1">
          Cubic Meters
        </p>
      </div>

    </div>

  </div>
);

export const MotorCard: React.FC<{ motor: MotorCardData }> = ({ motor }) => (
    <div className={`${motor.bgColor} card_realtime`}>
      <div>
        <h3 className={`card_realtime_text_title ${motor.textColor}`}>
          {motor.title}
        </h3>
        <div className={`card_realtime_text_subtitle ${motor.textColor}`}>
          {motor.subtitle}
        </div>
      </div>
      <p className={`card_realtime_value ${motor.value !== 'Not Ready' ? 'text-green-500' : 'text-red-500'}`}>
      {/* <p className={`card_realtime_value text-global-3`}> */}

        {motor.value}
      </p>
      

      <div className='flex flex-col justify-end items-end'>
        <div className='flex flex-row'>

            <p className={`w-10 text-start ${motor.textColor}`}>PV</p>
            <p className={`card_realtime_value_tank ${motor.textColor}`}> {Number(motor.pv_L).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} </p>
            <p className={`w-10 text-start ${motor.textColor}`}>L</p>

        </div>

        <div className='flex flex-row '>

            <p className={`w-10 text-start ${motor.textColor}`}>SV</p>
            <p className={`card_realtime_value_tank ${motor.textColor}`}> {Number(motor.SP_total).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} </p>
            <p className={`w-10 text-start ${motor.textColor}`}>Total</p>

        </div>
        {/* {motor.PV_total && ( */}
          <div className='flex flex-row '>

              <p className={`w-10 text-start ${motor.textColor}`}>PV</p>
              <p className={`card_realtime_value_tank ${motor.textColor}`}> {Number(motor.PV_total).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} </p>
              <p className={`w-10 text-start ${motor.textColor}`}>Total</p>

          </div>
        {/* )} */}
      </div>

      <p className={`text-sm pt-1 ${motor.textColor}`}>Timer Transfer</p>

      <div className='flex flex-row '>

          <p className={`w-10 text-start ${motor.textColor}`}>SP</p>
          <p className={`card_realtime_value_tank ${motor.textColor}`}> {Number(motor.Timer_SP).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} </p>
          <p className={`w-10 text-start ${motor.textColor}`}>Min</p>

      </div>

      <div className='flex flex-col justify-end items-end'>
        <div className='flex flex-row'>

            <p className={`w-10 text-start ${motor.textColor}`}>PV</p>
            <p className={`card_realtime_value_tank ${motor.textColor}`}> {Number(motor.Timer_PV).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} </p>
            <p className={`w-10 text-start ${motor.textColor}`}>Min</p>

        </div>
      </div>
        {(motor.request == 'request') && 

        <div className='text-2xl font-bold py-4 text-green-600'>
          {motor.request}
        </div>
        }
    </div>
);

