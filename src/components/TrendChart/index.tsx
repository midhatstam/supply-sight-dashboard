import React from 'react';
import { Card, Typography, Skeleton, Space } from 'antd';
import { Line } from '@ant-design/charts';
import { LineChartOutlined } from '@ant-design/icons';
import styles from './TrendChart.module.css';

const { Title, Text } = Typography;

interface KPIDataItem {
  date: string;
  stock: number;
  demand: number;
}

interface ChartDataPoint {
  period: string;
  type: string;
  value: number;
}

interface TrendChartProps {
  kpiData: KPIDataItem[] | undefined;
  loading: boolean;
  selectedRange?: string;
}

const TrendChart: React.FC<TrendChartProps> = ({ kpiData, loading, selectedRange = 'last_30_days' }) => {
  const chartData: ChartDataPoint[] = [];
  
  if (kpiData && kpiData.length > 0) {
    const rangeDaysMap: { [key: string]: number } = {
      'last_7_days': 7,
      'last_14_days': 14,
      'last_30_days': 30,
      'last_90_days': 90
    };
    
    const days = rangeDaysMap[selectedRange] || 30;
    const rangeData = kpiData.slice(-days);
    
      rangeData.forEach((item, index) => {
        const dayLabel = `Day ${index + 1}`;
        
        chartData.push(
          { period: dayLabel, type: 'Stock', value: item.stock || 0 },
          { period: dayLabel, type: 'Demand', value: item.demand || 0 }
        );
      });
  }

  const config = {
    data: chartData,
    xField: 'period',
    yField: 'value',
    seriesField: 'type',
    smooth: true,
    animation: {
      appear: {
        animation: 'path-in',
        duration: 1000,
      },
    },
    colorField: 'type',
    scale: {
      color: {
        range: ['#1890ff', '#ff0000']
      }
    },
    point: {
      size: 5,
      shape: 'diamond',
      style: {
        fill: 'white',
        lineWidth: 2,
      },
    },
    tooltip: {
      shared: true,
      showCrosshairs: true,
      crosshairs: {
        type: 'line'
      }
    },
    legend: {
      position: 'top-right',
      offsetY: -10,
    },
    xAxis: {
      title: {
        text: 'Day',
        style: {
          fontSize: 12,
          fontWeight: 'bold',
        },
      },
      grid: {
        line: {
          style: {
            stroke: '#f0f0f0',
            lineWidth: 1,
            lineDash: [4, 5],
          },
        },
      },
    },
    yAxis: {
      title: {
        text: 'Units',
        style: {
          fontSize: 12,
          fontWeight: 'bold',
        },
      },
      grid: {
        line: {
          style: {
            stroke: '#f0f0f0',
            lineWidth: 1,
            lineDash: [4, 5],
          },
        },
      },
    },
  };

  if (loading) {
    return (
      <Card 
        className={styles.loadingCard}
        styles={{ body: { padding: '24px' } }}
      >
        <div className={styles.loadingHeader}>
          <Skeleton.Input className={styles.skeletonTitle} active />
          <br />
          <Skeleton.Input className={styles.skeletonSubtitle} active />
        </div>
        <Skeleton.Node className={styles.skeletonChart} active>
          <div className={styles.skeletonChartPlaceholder} />
        </Skeleton.Node>
      </Card>
    );
  }

  return (
    <Card
      className={styles.chartCard}
      styles={{ body: { padding: '24px' } }}
    >
      <div className={styles.chartHeader}>
        <Space align="center" className={styles.headerSpace}>
          <LineChartOutlined className={styles.chartIcon} />
          <Title level={3} className={styles.chartTitle}>
            Stock vs Demand Trends
          </Title>
        </Space>
      </div>
      
      <div className={styles.chartContainer}>
        {chartData.length > 0 ? (
          <Line {...config} />
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateContent}>
              <LineChartOutlined className={styles.emptyStateIcon} />
              <div>
                <Text type="secondary" className={styles.emptyStateTitle}>No trend data available</Text>
                <br />
                <Text type="secondary" className={styles.emptyStateSubtitle}>Data will appear here once KPI information is loaded</Text>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default TrendChart;
