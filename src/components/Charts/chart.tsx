import {AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import React, { useEffect, useState } from 'react';

// === Interfaces ===
interface IF_ChartRecieve {
    Iitlename: string;
    subTitle: string;
    key_value: string;
    Data: any[];
    ColorChart: string;
    bgColorChartContainer: string;
    ColorHeaderChart: string;
    chartColor: string;
    LegendName: string;
}

interface IF_ChartMix {
    Iitlename: string;
    subTitle: string;
    key_value: string;
    Data: any[];
    ColorChart: string;
    bgColorChartContainer: string;
    ColorHeaderChart: string;
    chartColor1: string;
    chartColor2: string;
    LegendName?: string;
}

interface IF_ChartPieUsed {
    Iitlename: string;
    subTitle: string;
    key_value: string;
    Data: any[];
    ColorChart: string;
    bgColorChartContainer: string;
    ColorHeaderChart: string;
    chartColor: string;
    LegendName: string;
}

interface IF_ChartlineUsed {
    Iitlename: string;
    subTitle: string;
    key_value: string;
    Data: any[];
    ColorChart: string;
    bgColorChartContainer: string;
    ColorHeaderChart: string;
    chartColor: string;
    LegendName: string;
}

// === Custom Hooks ===
export const useDarkMode = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));

        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains('dark'));
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        return () => observer.disconnect();
    }, []);

    return isDark;
};

// === Shared Chart Container Component ===
interface ChartContainerProps {
    title: string;
    subTitle?: string;
    bgColor?: string;
    headerColor?: string;
    className?: string;
    chartClassName?: string;
    children: React.ReactNode;
    LegendName?: string;
}

const ChartContainer: React.FC<ChartContainerProps> = ({
    title,
    subTitle,
    bgColor = 'bg-white', // กำหนดค่า default เป็นสีขาว
    headerColor = 'text-gray-800',
    className = '',
    chartClassName = '',
    LegendName = '',
    children
}) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

    return (
        <div>
            <div className={`
                ${bgColor} rounded-2xl flex flex-col w-full shadow-sm border border-gray-100 dark:border-gray-600 p-5 transition-all duration-100
                ${className}
                ${isFullscreen ? 'fixed inset-0 z-[9999] h-screen overflow-hidden' : 'relative'} 
            `}>
                
                {/* Header Section */}
                <div className="flex justify-between items-start w-full">
                    <div className="flex flex-col text-left">
                        <h3 className={`text-base sm:text-lg font-bold font-inter leading-6 ${headerColor}`}>
                            {title}
                        </h3>
                        {subTitle && (
                            <span className='text-xs sm:text-sm text-gray-400 font-normal mt-1'>
                                {subTitle}
                            </span>
                        )}
                    </div>
                    
                    {/* Fullscreen Button */}
                    <button
                        onClick={toggleFullscreen}
                        className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-gray-600 dark:hover:bg-gray-500 transition-colors text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-gray-200"
                        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                    >
                        {isFullscreen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                            </svg>
                        )}
                    </button>
                </div>

                {/* Chart Content Area */}
                <div className={`
                    flex-1 w-full flex flex-col
                    ${chartClassName !== '' ? chartClassName : 'h-[200px] '}
                    ${isFullscreen ? '!h-full !min-h-0' : ''} 
                `}>
                    {children}
                </div>
            </div>

            {/* Backdrop สำหรับโหมด Fullscreen */}
            {isFullscreen && (
                <div 
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9990] transition-opacity" 
                    onClick={toggleFullscreen}
                ></div>
            )}
        </div>
    );
};

// === Exported Components ===

export const ChartRecieve: React.FC<{ tank: IF_ChartRecieve }> = ({ tank }) => {
    const isDarkMode = useDarkMode();
    
    // ปรับสีพื้นฐานให้เข้ากับธีมและดูคลีนขึ้นตามรูป
    const axisTextColor = '#9CA3AF'; // สีเทาอ่อนสำหรับตัวเลขแกน X, Y
    const gridColor = isDarkMode ? '#374151' : '#F3F4F6'; // สีเทาอ่อนสำหรับเส้นประแนวนอน
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';

    return (
        <ChartContainer 
            title={tank.Iitlename} 
            // หากใน IF_ChartRecieve มี subTitle สามารถใส่เพิ่มตรงนี้ได้ครับ 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            LegendName={tank.LegendName}
            className='h-[300px]' 
            chartClassName='w-full h-[300px] p-3 mt-2' // เพิ่ม mt-2 ดันกราฟลงมาเล็กน้อย
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={tank.Data} 
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }} // เพิ่ม margin ด้านล่างให้แกน X ที่เอียง
                        barCategoryGap="30%"
                    >
                        {/* ปิดเส้นแนวตั้ง (vertical={false}) และปรับสีเส้นประ */}
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        
                        {/* แกน X: ซ่อนเส้นแกน, ซ่อนขีด, เอียงตัวอักษร */}
                        <XAxis 
                            dataKey="name" 
                            fontSize={10} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            angle={-20} 
                            textAnchor="end"
                            dy={5} // ดันข้อความลงมานิดหน่อยไม่ให้ติดกราฟ
                            height={50}
                        />
                        
                        {/* แกน Y: ซ่อนเส้นแกน, ซ่อนขีด */}
                        <YAxis 
                            fontSize={11} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} 
                            width={60}
                            tickCount={16} // <--- กำหนดจำนวน Ticks ที่ต้องการแสดง (ปรับเพิ่ม/ลดตัวเลขนี้ได้)
                            domain={[0, 'auto']} // <--- ให้เริ่มจาก 0 ถึงค่าสูงสุดอัตโนมัติ เพื่อให้กระจาย tick สวยงาม
                        />
                        
                        {/* Tooltip: ปรับสไตล์ให้ดูเป็นกล่องเรียบหรู มีเงา (Shadow) */}
                        <Tooltip 
                            cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6', opacity: 0.4 }} // สีพื้นหลังเวลาเอาเมาส์ชี้
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold', marginBottom: '4px' }}
                            itemStyle={{ fontWeight: '500' }}
                            formatter={(value: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, tank.key_value];
                                return [new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numValue), tank.LegendName];
                            }}
                        />
                        
                        {/* Legend: เปลี่ยนสัญลักษณ์เป็นวงกลม (iconType="circle") */}
                        <Legend 
                            iconType="circle" 
                            wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} 
                        />
                        
                        {/* แท่งกราฟ: เพิ่มความโค้งมนด้านบน (radius) และลดขนาดความกว้าง (maxBarSize) ให้ดูเพรียว */}
                        <Bar 
                            dataKey="value" 
                            fill={tank.chartColor} 
                            name={tank.LegendName} 
                            radius={[4, 4, 0, 0]} 
                            maxBarSize={16} 
                        />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`w-full h-full flex justify-center items-center text-lg sm:text-xl rounded-2xl text-center ${tank.ColorHeaderChart}`}>
                    No data
                </div>
            )}
        </ChartContainer>
    );
};

export const ChartMix: React.FC<{ tank: IF_ChartMix }> = ({ tank }) => {

    const isDarkMode = useDarkMode();
    const colorChart = isDarkMode ? '#F1F5F9' : '#000000';

    // ปรับสีพื้นฐานให้เข้ากับธีมและดูคลีนขึ้นตามรูป
    const axisTextColor = '#9CA3AF'; // สีเทาอ่อนสำหรับตัวเลขแกน X, Y
    const gridColor = isDarkMode ? '#374151' : '#F3F4F6'; // สีเทาอ่อนสำหรับเส้นประแนวนอน
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';

    return (
        /*<ChartContainer title={tank.Iitlename} subTitle={tank.subTitle} bgColor={tank.bgColorChartContainer} headerColor={tank.ColorHeaderChart} className='h-[300px]' chartClassName='w-full h-[300px] p-2 sm:p-4'>
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tank.Data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="name" stroke={colorChart} fontSize={12} />
                        <YAxis stroke={colorChart} fontSize={12} tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} />
                        <Tooltip
                            wrapperStyle={{ zIndex: 10000 }}
                            contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
                            labelStyle={{ color: '#fff' }}
                            shared={true}
                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, name];
                                return [numValue.toLocaleString('en-US'), name];
                            }}
                        />
                        <Legend />
                        <Bar dataKey="main_volume" fill={tank.chartColor1} name={tank.key_value} />
                        <Bar dataKey="ro_volume" fill={tank.chartColor2} name="RO" />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`flex justify-center items-center w-full h-full ${tank.ColorHeaderChart} text-2xl`}>No data</div>
            )}
        </ChartContainer>*/
        <ChartContainer 
            title={tank.Iitlename} 
            // หากใน IF_ChartRecieve มี subTitle สามารถใส่เพิ่มตรงนี้ได้ครับ 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            className='h-[300px]' 
            chartClassName='w-full h-[300px] p-3 mt-2' // เพิ่ม mt-2 ดันกราฟลงมาเล็กน้อย
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={tank.Data} 
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }} // เพิ่ม margin ด้านล่างให้แกน X ที่เอียง
                    >
                    
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        
                        <XAxis 
                            dataKey="name" 
                            fontSize={10} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            angle={-20} 
                            textAnchor="end"
                            dy={5} // ดันข้อความลงมานิดหน่อยไม่ให้ติดกราฟ
                            height={50}
                        />
                        
                        <YAxis 
                            fontSize={11} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} 
                            width={60}
                            tickCount={16} // <--- กำหนดจำนวน Ticks ที่ต้องการแสดง (ปรับเพิ่ม/ลดตัวเลขนี้ได้)
                            domain={[0, 'auto']} // <--- ให้เริ่มจาก 0 ถึงค่าสูงสุดอัตโนมัติ เพื่อให้กระจาย tick สวยงาม
                        />
                        
                        {/* Tooltip: ปรับสไตล์ให้ดูเป็นกล่องเรียบหรู มีเงา (Shadow) */}
                        <Tooltip 
                            cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6', opacity: 0.4 }} 
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold', marginBottom: '4px' }}
                            itemStyle={{ fontWeight: '500' }}
                            // 💡 แก้ไขตรง formatter โดยรับพารามิเตอร์ name เข้ามาด้วย
                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, name];
                                return [
                                    new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numValue), 
                                    name // <--- เปลี่ยนจาก tank.key_value เป็น name
                                ];
                            }}
                        />
                        
                        <Legend 
                            iconType="circle" 
                            wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} 
                        />
                        
                        <Bar 
                            dataKey="main_volume" 
                            fill={tank.chartColor1} 
                            name={`${tank.key_value} (L)`} 
                            radius={[4, 4, 0, 0]} 
                            maxBarSize={16} 
                        />

                        <Bar 
                            dataKey="ro_volume" 
                            fill={tank.chartColor2} 
                            name="RO Water (L)"
                            radius={[4, 4, 0, 0]} 
                            maxBarSize={16} 
                        />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`w-full h-full flex justify-center items-center text-lg sm:text-xl rounded-2xl text-center ${tank.ColorHeaderChart}`}>
                    No data
                </div>
            )}
        </ChartContainer>    
    );
};

export const CharttankMix: React.FC<{ tank: IF_ChartMix }> = ({ tank }) => {
    const isDarkMode = useDarkMode();
    const colorChart = isDarkMode ? '#F1F5F9' : '#000000';

    // ปรับสีพื้นฐานให้เข้ากับธีมและดูคลีนขึ้นตามรูป
    const axisTextColor = '#9CA3AF'; // สีเทาอ่อนสำหรับตัวเลขแกน X, Y
    const gridColor = isDarkMode ? '#374151' : '#F3F4F6'; // สีเทาอ่อนสำหรับเส้นประแนวนอน
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';

    return (
        /*<ChartContainer 
            title={tank.Iitlename} 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            chartClassName='w-full p-2 sm:p-4 h-[300px]'
            className='h-[300px]'
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tank.Data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="name" stroke={colorChart} fontSize={12} />
                        <YAxis stroke={colorChart} fontSize={12} tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} />
                        <Tooltip
                            wrapperStyle={{ zIndex: 10000 }}
                            contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
                            labelStyle={{ color: '#fff' }}
                            shared={true}
                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, name];
                                return [numValue.toLocaleString('en-US'), name];
                            }}
                        />
                        <Legend />
                        <Bar dataKey="data_remaining_tank_Mix" fill={tank.chartColor1} name={tank.key_value} />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`flex justify-center items-center w-full h-full ${tank.ColorHeaderChart} text-2xl`}>No data</div>
            )}
        </ChartContainer>*/
        <ChartContainer 
            title={tank.Iitlename} 
            // หากใน IF_ChartRecieve มี subTitle สามารถใส่เพิ่มตรงนี้ได้ครับ 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            LegendName = {tank.LegendName}
            className='h-[300px]' 
            chartClassName='w-full h-[300px] p-3 mt-2' // เพิ่ม mt-2 ดันกราฟลงมาเล็กน้อย
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={tank.Data} 
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }} // เพิ่ม margin ด้านล่างให้แกน X ที่เอียง
                        barCategoryGap="30%"
                        // barGap={6}
                    >
                        {/* ปิดเส้นแนวตั้ง (vertical={false}) และปรับสีเส้นประ */}
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        
                        {/* แกน X: ซ่อนเส้นแกน, ซ่อนขีด, เอียงตัวอักษร */}
                        <XAxis 
                            dataKey="name" 
                            fontSize={10} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            angle={-20} 
                            textAnchor="end"
                            dy={5} // ดันข้อความลงมานิดหน่อยไม่ให้ติดกราฟ
                            height={50}
                        />
                        
                        {/* แกน Y: ซ่อนเส้นแกน, ซ่อนขีด */}
                        <YAxis 
                            fontSize={11} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} 
                            width={60}
                            tickCount={16} // <--- กำหนดจำนวน Ticks ที่ต้องการแสดง (ปรับเพิ่ม/ลดตัวเลขนี้ได้)
                            domain={[0, 'auto']} // <--- ให้เริ่มจาก 0 ถึงค่าสูงสุดอัตโนมัติ เพื่อให้กระจาย tick สวยงาม
                        />
                        
                        {/* Tooltip: ปรับสไตล์ให้ดูเป็นกล่องเรียบหรู มีเงา (Shadow) */}
                        <Tooltip 
                            cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6', opacity: 0.4 }} // สีพื้นหลังเวลาเอาเมาส์ชี้
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold', marginBottom: '4px' }}
                            itemStyle={{ fontWeight: '500' }}
                            formatter={(value: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, tank.LegendName];
                                return [new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numValue), tank.LegendName];
                            }}
                        />
                        
                        {/* Legend: เปลี่ยนสัญลักษณ์เป็นวงกลม (iconType="circle") */}
                        <Legend 
                            iconType="circle" 
                            wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} 
                        />
                        
                        {/* แท่งกราฟ: เพิ่มความโค้งมนด้านบน (radius) และลดขนาดความกว้าง (maxBarSize) ให้ดูเพรียว */}
                        <Bar 
                            dataKey="data_remaining_tank_Mix" 
                            fill={tank.chartColor1} 
                            name={tank.LegendName} 
                            radius={[4, 4, 0, 0]} 
                            maxBarSize={16}
                        />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`w-full h-full flex justify-center items-center text-lg sm:text-xl rounded-2xl text-center ${tank.ColorHeaderChart}`}>
                    No data
                </div>
            )}
        </ChartContainer>
    );
};

export const CharttankStore: React.FC<{ tank: IF_ChartMix }> = ({ tank }) => {
    const isDarkMode = useDarkMode();
    
    // ปรับสีพื้นฐานให้เข้ากับธีมและดูคลีนขึ้นตามรูป
    const axisTextColor = '#9CA3AF'; // สีเทาอ่อนสำหรับตัวเลขแกน X, Y
    const gridColor = isDarkMode ? '#374151' : '#F3F4F6'; // สีเทาอ่อนสำหรับเส้นประแนวนอน
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';

    return (
        /*<ChartContainer title={tank.Iitlename} 
            bgColor={tank.bgColorChartContainer} 
            subTitle={tank.subTitle}
            headerColor={tank.ColorHeaderChart} 
            className='h-[300px]' 
            chartClassName='w-full h-[300px] p-2 sm:p-4'>

            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tank.Data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="name" stroke={colorChart} fontSize={12} />
                        <YAxis stroke={colorChart} fontSize={12} tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} />
                        <Tooltip
                            wrapperStyle={{ zIndex: 10000 }}
                            contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
                            labelStyle={{ color: '#fff' }}
                            shared={true}
                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, name];
                                return [numValue.toLocaleString('en-US'), name];
                            }}
                        />
                        <Legend />
                        <Bar dataKey="data_remaining_tank_Store" fill={tank.chartColor1} name={tank.key_value} />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`flex justify-center items-center w-full h-full ${tank.ColorHeaderChart} text-2xl`}>No data</div>
            )}
        </ChartContainer>*/
        <ChartContainer 
            title={tank.Iitlename} 
            // หากใน IF_ChartRecieve มี subTitle สามารถใส่เพิ่มตรงนี้ได้ครับ 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            LegendName = {tank.LegendName}
            className='h-[300px]' 
            chartClassName='w-full h-[300px] p-3 mt-2' // เพิ่ม mt-2 ดันกราฟลงมาเล็กน้อย
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={tank.Data} 
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }} // เพิ่ม margin ด้านล่างให้แกน X ที่เอียง
                        barCategoryGap="30%"
                    >
                        {/* ปิดเส้นแนวตั้ง (vertical={false}) และปรับสีเส้นประ */}
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        
                        {/* แกน X: ซ่อนเส้นแกน, ซ่อนขีด, เอียงตัวอักษร */}
                        <XAxis 
                            dataKey="name" 
                            fontSize={10} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            angle={-20} 
                            textAnchor="end"
                            dy={5} // ดันข้อความลงมานิดหน่อยไม่ให้ติดกราฟ
                            height={50}
                        />
                        
                        {/* แกน Y: ซ่อนเส้นแกน, ซ่อนขีด */}
                        <YAxis 
                            fontSize={11} 
                            tick={{ fill: axisTextColor }} 
                            axisLine={false} 
                            tickLine={false}
                            tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} 
                            width={60}
                            tickCount={16} // <--- กำหนดจำนวน Ticks ที่ต้องการแสดง (ปรับเพิ่ม/ลดตัวเลขนี้ได้)
                            domain={[0, 'auto']} // <--- ให้เริ่มจาก 0 ถึงค่าสูงสุดอัตโนมัติ เพื่อให้กระจาย tick สวยงาม
                        />
                        
                        {/* Tooltip: ปรับสไตล์ให้ดูเป็นกล่องเรียบหรู มีเงา (Shadow) */}
                        <Tooltip 
                            cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6', opacity: 0.4 }} // สีพื้นหลังเวลาเอาเมาส์ชี้
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold', marginBottom: '4px' }}
                            itemStyle={{ fontWeight: '500' }}
                            formatter={(value: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, tank.key_value];
                                return [new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numValue), tank.LegendName];
                            }}
                        />
                        
                        {/* Legend: เปลี่ยนสัญลักษณ์เป็นวงกลม (iconType="circle") */}
                        <Legend 
                            iconType="circle" 
                            wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} 
                        />
                        
                        {/* แท่งกราฟ: เพิ่มความโค้งมนด้านบน (radius) และลดขนาดความกว้าง (maxBarSize) ให้ดูเพรียว */}
                        <Bar 
                            dataKey="data_remaining_tank_Store" 
                            fill={tank.chartColor1} 
                            name={tank.LegendName} 
                            radius={[4, 4, 0, 0]} 
                            maxBarSize={16} 
                        />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className={`w-full h-full flex justify-center items-center text-lg sm:text-xl rounded-2xl text-center ${tank.ColorHeaderChart}`}>
                    No data
                </div>
            )}
        </ChartContainer>
    );
};

export const ChartPieUsed: React.FC<{ tank: IF_ChartPieUsed }> = ({ tank }) => {
    const isDarkMode = useDarkMode();
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';

    return (
        <ChartContainer 
            title={tank.Iitlename} 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            className='h-full' 
            chartClassName='w-full h-[300px] sm:h-[340px] p-2'
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie 
                            data={tank.Data} 
                            cx="50%" 
                            cy="45%" 
                            innerRadius="55%"  /* เปลี่ยนเป็น Donut Chart ให้ดูทันสมัย */
                            outerRadius="75%" 
                            paddingAngle={4}   /* เว้นช่องว่างระหว่างชิ้นเค้ก */
                            dataKey="value"
                            stroke="none"
                            name={`${tank.key_value} (${tank.Data.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)`}
                        >
                            {tank.Data.map((entry, index) => (
                                <Cell 
                                    key={`data-cell-${index}`} 
                                    fill={entry.color} 
                                    name={`${entry.name} (${entry.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)`}
                                    className="transition-all duration-300 hover:opacity-80"
                                />
                            ))}
                        </Pie>
                        
                        {/* Tooltip สไตล์มินิมอลแบบมีเงา */}
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold' }}

                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value];
                                return [`${numValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`, name]; 
                            }}
                        /> 

                        {/* Legend จุดวงกลม ย้ายลงด้านล่าง */}
                        <Legend 
                            layout="horizontal" 
                            // verticalAlign="bottom" 
                            // align="center"
                            iconType="circle"
                            iconSize={8}
                            wrapperStyle={{ paddingTop: '12px', fontSize: '12px' }}
                            formatter={(value, entry: any) => {
                                const rawValue = Number(entry?.payload?.value);
                                const formattedValue = !isNaN(rawValue)
                                    ? rawValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                                    : entry?.payload?.value;
                                return `${value} (${formattedValue}%)`;
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>  
            ) : (
                <div className={`flex justify-center items-center w-full h-full ${tank.ColorHeaderChart} text-lg sm:text-xl rounded-2xl`}>
                    No data
                </div>
            )}
        </ChartContainer>
    );
};

export const ChartlineUsed: React.FC<{ tank: IF_ChartlineUsed }> = ({ tank }) => {
    const isDarkMode = useDarkMode();
    
    // ตั้งค่าสีให้เข้ากับธีมและดูสะอาดตาแบบในรูป
    const axisTextColor = '#9CA3AF'; // สีเทาอ่อนสำหรับตัวเลข
    const gridColor = isDarkMode ? '#374151' : '#F3F4F6';
    const tooltipBg = isDarkMode ? '#1F2937' : '#FFFFFF';
    const tooltipText = isDarkMode ? '#F9FAFB' : '#111827';
    
    // ดึงสีเส้นกราฟมาใช้ (ถ้าไม่มีใช้สีฟ้า default)
    const chartColor = tank.chartColor || '#3B82F6';

    return (
        <ChartContainer 
            title={tank.Iitlename} 
            subTitle={tank.subTitle} 
            bgColor={tank.bgColorChartContainer} 
            headerColor={tank.ColorHeaderChart} 
            LegendName={tank.LegendName}
            className="h-[200px]" 
            chartClassName="w-full h-full p-2 mt-2"
        >
            {tank.Data && tank.Data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart 
                        data={tank.Data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                    >
                        {/* 1. สร้าง ID ที่ไม่มีช่องว่าง และเผื่อสี Default ไว้ */}
                        <defs>
                            <linearGradient 
                                id={`colorGradient-${tank.Iitlename?.replace(/\s+/g, '-') || 'default'}`} 
                                x1="0" 
                                y1="0" 
                                x2="0" 
                                y2="1"
                            >
                                <stop offset="5%" stopColor={tank.chartColor || '#0ea5e9'} stopOpacity={0.3}/>
                                <stop offset="95%" stopColor={tank.chartColor || '#0ea5e9'} stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        
                        <XAxis 
                            dataKey="name" 
                            stroke={axisTextColor} 
                            fontSize={11} 
                            axisLine={false} 
                            tickLine={false}
                            dy={10} 
                            minTickGap={30} 
                        />
                        
                        <YAxis 
                            stroke={axisTextColor} 
                            fontSize={11} 
                            axisLine={false} 
                            tickLine={false}
                            tickFormatter={(value) => new Intl.NumberFormat('en-US').format(value)} 
                            width={65}
                        />
                        
                        {/* Tooltip: ปรับสไตล์ให้ดูเป็นกล่องเรียบหรู มีเงา (Shadow) */}
                        <Tooltip 
                            cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6', opacity: 0.4 }} 
                            contentStyle={{ 
                                backgroundColor: tooltipBg, 
                                border: 'none', 
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            labelStyle={{ color: tooltipText, fontWeight: 'bold', marginBottom: '4px' }}
                            itemStyle={{ fontWeight: '500' }}
                            // 💡 แก้ไขตรง formatter โดยรับพารามิเตอร์ name เข้ามาด้วย
                            formatter={(value: any, name: any) => {
                                const numValue = Number(value);
                                if (isNaN(numValue)) return [value, name];
                                return [
                                    new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(numValue), 
                                    name // <--- เปลี่ยนจาก tank.key_value เป็น name
                                ];
                            }}
                        />
                        
                        <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke={tank.chartColor || '#0ea5e9'} /* 2. ใส่สี Default ให้เส้นขอบ */
                            strokeWidth={2} 
                            fillOpacity={1}
                            fill={`url(#colorGradient-${tank.Iitlename?.replace(/\s+/g, '-') || 'default'})`} /* 3. เรียกใช้ ID ที่เอาช่องว่างออกแล้ว */
                            name={`${tank.LegendName} (L)`} 
                            activeDot={{ r: 6, strokeWidth: 0, fill: tank.chartColor || '#0ea5e9' }} 
                        />
                    </AreaChart>
                </ResponsiveContainer>
            ) : (
                <div className={`flex justify-center items-center w-full h-full ${tank.ColorHeaderChart} text-lg sm:text-xl rounded-2xl`}>
                    No data
                </div>
            )}
        </ChartContainer>
    );
};