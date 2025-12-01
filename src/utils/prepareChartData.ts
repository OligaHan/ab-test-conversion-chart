import type { ChartPointType, DateType, RawDayRowType  } from '../types/dataTypes';

export const prepareChartData = (dateType: DateType) => {
    const variationMeta = dateType.variations.map(variation => {
        return {
            name: variation.name,
            key: variation.id ? variation.id.toString() : '0',
        };
    });
    
    const chartData: ChartPointType[] = [];
    dateType.data.forEach(dayRow => {
        const point: ChartPointType = { date: dayRow.date };
        variationMeta.forEach((el) =>{
            const meta = el;
            const visit = dayRow.visits[meta.key];
            const conversion = dayRow.conversions[meta.key];
            if (visit == null || conversion == null || visit === 0) return;
            point[meta.name] = conversion / visit * 100
        })
        chartData.push(point);
    })
    return chartData;
};

export const prepareWeeklyChartData = (dateType: DateType): ChartPointType[] => {
    const variationMeta = dateType.variations.map(variation => {
        return {
            name: variation.name,
            key: variation.id ? variation.id.toString() : '0',
        };
    });

    const weeklyData: ChartPointType[] = [];

    function sliceToWeeks(rows: RawDayRowType[]) {
        const result = []
        for (let i = 0; i < rows.length; i += 7) {
            const week = rows.slice(i, i + 7)
            result.push(week)
        }
        return result;

    }

    const chunks = sliceToWeeks(dateType.data)

    for (const week of chunks) {
        const weekPoint: ChartPointType = { date: week[0].date };

        for (const meta of variationMeta) {
            let totalVisits = 0;
            let totalConversions = 0;

            for (const dayRow of week) {
                const visit = dayRow.visits[meta.key];
                const conversion = dayRow.conversions[meta.key];

                if (visit == null || conversion == null || visit === 0) continue;

                totalVisits += visit;
                totalConversions += conversion;
            }
            if (totalVisits > 0) {
                weekPoint[meta.name] = totalConversions / totalVisits * 100
            }
        }
        weeklyData.push(weekPoint);
    }
    return weeklyData;
}