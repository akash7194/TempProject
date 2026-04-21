
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { LineChart } from 'react-native-chart-kit';
import { fetchMetalHistory } from '../api/goldApi';
import { HistoryPoint, RootStackParamList } from '../types/types';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

type Props = {
  route: DetailsScreenRouteProp;
};

const chartWidth = Math.min(Dimensions.get('window').width - 32, 360);

const DetailsScreen: React.FC<Props> = ({ route }) => {
  const { metal } = route.params;
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadHistory = async () => {
      setHistoryLoading(true);
      try {
        const data = await fetchMetalHistory(metal.name, metal.price);
        if (mounted) {
          setHistory(data);
          setSelectedIndex(data.length - 1);
        }
      } catch (error) {
      } finally {
        if (mounted) {
          setHistoryLoading(false);
        }
      }
    };

    loadHistory();

    return () => {
      mounted = false;
    };
  }, [metal]);

  const chartData = {
    labels: history.map((point, index) => (index % 2 === 0 ? point.time : '')),
    datasets: [{ data: history.map(point => point.value) }],
  };

  const selectedPoint =
    selectedIndex !== null && history[selectedIndex]
      ? history[selectedIndex]
      : history[history.length - 1];

  return (
    <View style={styles.container}>
      <Text style={styles.metalName}>{metal.name}</Text>
      <View style={styles.detailsContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>$ {metal.price.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Previous Close:</Text>
          <Text style={styles.value}>$ {metal.previousClose.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Previous Open:</Text>
          <Text style={styles.value}>$ {metal.previousOpen.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{new Date(metal.timestamp).toLocaleDateString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Time:</Text>
          <Text style={styles.value}>{new Date(metal.timestamp).toLocaleTimeString()}</Text>
        </View>
      </View>
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>7d Historical Price</Text>
        {historyLoading ? (
          <Text style={styles.loading}>Loading chart...</Text>
        ) : (
          <>
            <LineChart
              data={chartData}
              width={chartWidth}
              height={250}
              yAxisLabel="$"
              yAxisSuffix=""
              yAxisInterval={1}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              fromZero
              withDots
              withShadow
              withInnerLines={false}
              withOuterLines={false}
              onDataPointClick={({ index }) => setSelectedIndex(index)}
            />
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedLabel}>Selected point:</Text>
              <Text style={styles.selectedValue}>
                {selectedPoint ? `${selectedPoint.time} — $${selectedPoint.value.toFixed(2)}` : 'Tap a point'}
              </Text>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const chartConfig = {
  backgroundColor: '#ffffff',
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#f3f8ff',
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(0, 77, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: '#0050ff',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  metalName: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailsContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 18,
  },
  chartContainer: {
    marginTop: 24,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  loading: {
    textAlign: 'center',
    marginTop: 24,
    color: '#555',
  },
  chart: {
    borderRadius: 16,
  },
  selectedInfo: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f5f8ff',
    borderRadius: 10,
  },
  selectedLabel: {
    fontSize: 14,
    color: '#333',
  },
  selectedValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
});

export default DetailsScreen;
