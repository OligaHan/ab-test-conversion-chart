import styles from './App.module.css';
import { variations, data } from './data/data.json';
import { prepareChartData, prepareWeeklyChartData } from './utils/prepareChartData';
import type { ChartPointType } from './types/dataTypes';
import ConversionChart from './components/ConversionChart';
import { useState } from 'react';
import { ConversionsTable } from './components/ConversionsTable';
import { VariatonsSelector } from './components/ui/VariantsSelector';

function App() {
    const VARIATION_NAMES = ['Original', 'Variation A', 'Variation B', 'Variation C'];

    const [selectedVariations, setSelectedVariations] = useState(VARIATION_NAMES)
    const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

    const toggleViewMode = () => {
        setViewMode(prevMode => (prevMode === 'day' ? 'week' : 'day'))
    }

    const dailyData: ChartPointType[] = prepareChartData({ variations, data });
    console.log(dailyData);
    const weeklyData = prepareWeeklyChartData({ variations, data });
    console.log(weeklyData);
    const currentData = viewMode === 'day' ? dailyData : weeklyData;

    const handleToggle = (name: string) => {
        setSelectedVariations(prev => {
            const isSelected = prev.includes(name);

            if (isSelected) {
                if (prev.length === 1) {
                    return prev;
                }

                return (prev.filter(v => v !== name));
            }

            return [...prev, name];
        })
    };

    return (
        <div className={styles.app}>
            <div className={styles.layout}>
            <div className={styles.controlsRow}>
                <button onClick={toggleViewMode}>
                    {viewMode === 'day' ? 'Switch to Weekly' : 'Switch to Daily'}
                </button>

                <VariatonsSelector
                    allVariationNames={VARIATION_NAMES}
                    selectedNames={selectedVariations}
                    onToggle={handleToggle}
                />
            </div>

            <div className={styles.chartWrapper}>
                <ConversionChart
                    data={currentData}
                    variationNames={selectedVariations}
                />
            </div>

            <ConversionsTable
                chartData={currentData}
                variationNames={selectedVariations}
            />
            </div>
        </div>
    );
}

export default App;