import React from 'react';
import dynamic from 'next/dynamic';
// import { color } from 'd3-color';
// import { interpolateRgb } from 'd3-interpolate';

// // Use the interface from your .d.ts file
// import { LiquidFillGaugeProps } from 'react-liquid-gauge';

// // Dynamically import the LiquidFillGauge component with ssr: false
// // This will check for both named and default exports
// const LiquidFillGauge = dynamic<LiquidFillGaugeProps>(
//   () => import('react-liquid-gauge').then((mod) => mod.LiquidFillGauge || mod.default),
//   {
//     ssr: false,
//   }
// );

// // The rest of your wrapper component code
// interface LiquidGaugeWrapperProps extends Omit<LiquidFillGaugeProps, 'value'> {
//   value: number;
// }

// const LiquidGauge: React.FC<LiquidGaugeWrapperProps> = ({ value, ...props }) => {

//   const startColor = '#6495ed'; // cornflowerblue
//   const endColor = '#6495ed'; // crimson

//   const state = {
//     value: 50
//   };

//   const width = props.width || 250;
//   const height = props.height || 250;

//   const interpolate = interpolateRgb(startColor, endColor);
//   const fillColor = interpolate(state.value / 100);

//   return (
//     <LiquidFillGauge
    
//       style={{ margin: '0 auto' }}
//       width={width}
//       height={height}
//       value={value}
//       percent="%"
//       textSize={0}
//       riseAnimation
//       waveAnimation
//       waveFrequency={2}
//       waveAmplitude={1}
//       gradient
//       {...props}
//       circleStyle={{
//           fill: fillColor
//       }}
//       waveStyle={{
//           fill: fillColor
//       }}
//       textStyle={{
//           fill: color('#fff')?.toString(),
//           fontFamily: 'Arial'
//       }}
//       waveTextStyle={{
//           fill: color('#fff')?.toString(),
//           fontFamily: 'Arial'
//       }}
//     />
//   );
// };



interface RectangularGaugeProps {
  /** ค่าปัจจุบันของมาตรวัด (0 - 100) */
  value: number;
  /** ความสูงรวมของมาตรวัด */
  height: number;
  /** ความกว้างรวมของมาตรวัด */
  width?: number;
  /** สีของแถบที่เติมเต็ม */
  fillColor?: string;
  /** สีของกรอบมาตรวัด */
  borderColor?: string;
  /** แสดงตัวเลขเปอร์เซ็นต์กำกับหรือไม่ */
  showLabel?: boolean;
  className?: string;
}

export const LiquidGauge: React.FC<RectangularGaugeProps> = ({ 
  value,
  height = 300, // กำหนดความสูงเริ่มต้นสำหรับมาตรวัดแนวตั้ง
  width = 50,
  fillColor = '#178BCA',
  borderColor = '#ccc',
  showLabel = true,
}) => {
  
  const clampedValue = Math.min(100, Math.max(0, value));
  const fillPercentage = `${clampedValue}%`;

  return (
    <div
      className="relative overflow-hidden rounded-full bg-slate-100/80 shadow-inner flex flex-col justify-end"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {/* แถบของเหลวเติมจากล่างขึ้นบน */}
      <div
        className="w-full rounded-b-full transition-all duration-700 ease-out"
        style={{
          height: `${clampedValue}%`,
          backgroundColor: fillColor,
          // ไล่เฉดสีอ่อนไปเข้มเล็กน้อยเหมือนในรูป
          backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.15), transparent)',
        }}
      />
    </div>
  );
};