import React from 'react';
import { Card, Statistic, Row, Col, Skeleton } from 'antd';
import { 
  InboxOutlined, 
  ShoppingCartOutlined, 
  PercentageOutlined,
} from '@ant-design/icons';
import styles from './KPICards.module.css';

interface Product {
  id: string;
  name: string;
  stock: number;
  demand: number;
  warehouse: string;
  status: string;
}

interface KPICardsProps {
  products: Product[] | undefined;
  loading: boolean;
}

const KPICards: React.FC<KPICardsProps> = ({ products, loading }) => {
  const totalStock = products?.reduce((sum, product) => sum + product.stock, 0) || 0;
  const totalDemand = products?.reduce((sum, product) => sum + product.demand, 0) || 0;
  const totalFulfillable = products?.reduce((sum, product) => sum + Math.min(product.stock, product.demand), 0) || 0;
  const fillRateValue = totalDemand > 0 ? (totalFulfillable / totalDemand) * 100 : 0;
  const fillRate = Math.round(fillRateValue * 10) / 10;

  const kpis = [
    {
      title: 'Total Stock',
      value: totalStock,
      icon: <InboxOutlined className={styles.iconBlue} />,
      precision: 0,
      suffix: ' units',
      color: 'blue',
      iconContainerClass: styles.iconContainerBlue,
      statisticClass: styles.statisticBlue
    },
    {
      title: 'Total Demand',
      value: totalDemand,
      icon: <ShoppingCartOutlined className={styles.iconRed} />,
      precision: 0,
      suffix: ' units',
      color: 'red',
      iconContainerClass: styles.iconContainerRed,
      statisticClass: styles.statisticRed
    },
    {
      title: 'Fill Rate',
      value: fillRate,
      icon: <PercentageOutlined className={styles.iconPurple} />,
      precision: 1,
      suffix: '%',
      color: 'purple',
      iconContainerClass: styles.iconContainerPurple,
      statisticClass: styles.statisticPurple
    }
  ];

  if (loading) {
    return (
      <Row gutter={[24, 24]} className={styles.container}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Col xs={24} sm={12} lg={8} key={index}>
            <Card className={styles.loadingCard}>
              <Skeleton active paragraph={{ rows: 2 }} />
            </Card>
          </Col>
        ))}
      </Row>
    );
  }

  return (
    <Row gutter={[24, 24]} className={styles.container}>
      {kpis.map((kpi, index) => (
        <Col xs={24} sm={12} lg={8} key={index}>
          <Card
            className={styles.kpiCard}
            styles={{ body: { padding: '24px' } }}
          >
            <div className={styles.cardHeader}>
              <div className={`${styles.iconContainer} ${kpi.iconContainerClass}`}>
                {kpi.icon}
              </div>
            </div>
            <Statistic
              title={kpi.title}
              value={kpi.value}
              precision={kpi.precision}
              suffix={kpi.suffix}
              valueStyle={{}}
               className={`${styles.statisticContainer} ${kpi.statisticClass}`}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default KPICards;
