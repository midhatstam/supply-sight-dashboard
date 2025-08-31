import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { Layout, Table, Tag, Card, Typography, Space, Button, Result } from 'antd';
import { ShopOutlined, BankOutlined, ReloadOutlined } from '@ant-design/icons';
import { GET_PRODUCTS, GET_WAREHOUSES, GET_KPIS } from '@/apollo';
import TopBar from '@components/TopBar';
import KPICards from '@components/KPICards';
import TrendChart from '@components/TrendChart';
import FiltersRow from '@components/FiltersRow';
import ProductDrawer from '@components/ProductDrawer';
import styles from './Dashboard.module.css';

const { Header, Content } = Layout;
const { Title } = Typography;

interface Warehouse {
    code: string;
    name: string;
    city: string;
    country: string;
}

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
  status: string;
}

interface KPIData {
  date: string;
  stock: number;
  demand: number;
}

interface ProductsData {
  products: Product[];
}

interface WarehousesData {
  warehouses: Warehouse[];
}

interface KPIsData {
  kpis: KPIData[];
}

const Dashboard: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState('last_30_days');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const {
    data: productsData, 
    loading: productsLoading, 
    error: productsError,
  } = useQuery<ProductsData>(GET_PRODUCTS, {
    variables: {
      search: searchTerm || undefined,
      status: selectedStatus || undefined,
      warehouse: selectedWarehouse || undefined
    },
    errorPolicy: 'all'
  });

  const { 
    data: warehousesData, 
    loading: warehousesLoading 
  } = useQuery<WarehousesData>(GET_WAREHOUSES, {
    errorPolicy: 'all'
  });

  const { 
    data: kpisData, 
    loading: kpisLoading,
  } = useQuery<KPIsData>(GET_KPIS, {
    variables: { range: selectedRange },
    errorPolicy: 'all'
  });

  const handleRangeChange = (newRange: string) => {
    setSelectedRange(newRange);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleWarehouseChange = (value: string) => {
    setSelectedWarehouse(value);
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
  };

  const handleRowClick = (product: Product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedProduct(null);
  };

  const handleProductUpdate = () => {
    window.location.reload();
  };

  const products = productsData?.products || [];
  const warehouses = warehousesData?.warehouses || [];
  const kpis = kpisData?.kpis || [];

  if (productsError) {
    return (
      <Layout className={styles.errorLayout}>
        <Content className={styles.errorContent}>
          <Result
            status="error"
            title="Connection Error"
            subTitle="Unable to connect to the GraphQL server. Please ensure the server is running on port 4000."
            extra={[
              <Button 
                type="primary" 
                icon={<ReloadOutlined />} 
                onClick={() => window.location.reload()}
                key="retry"
              >
                Retry
              </Button>
            ]}
          />
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <TopBar 
          selectedRange={selectedRange} 
          onRangeChange={handleRangeChange} 
        />
      </Header>

      <Content className={styles.content}>
        <div className={styles.dashboardContainer}>
          <Space direction="vertical" size="large" className={styles.dashboardSpace}>
            <KPICards
              products={products} 
              loading={productsLoading} 
            />

            <TrendChart
              kpiData={kpis} 
              loading={kpisLoading}
              selectedRange={selectedRange}
            />

            <FiltersRow
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              selectedWarehouse={selectedWarehouse}
              onWarehouseChange={handleWarehouseChange}
              selectedStatus={selectedStatus}
              onStatusChange={handleStatusChange}
              warehouses={warehouses}
              loading={warehousesLoading}
            />

            <Card
              title={
                <div className={styles.productsHeader}>
                  <ShopOutlined />
                  <Title level={4} className={styles.productsTitle}>Products Overview</Title>
                </div>
              }
              extra={
                <span className={styles.productsCount}>
                  {productsLoading ? (
                    <span>Loading...</span>
                  ) : (
                    <span className={styles.productsCountBold}>{products.length} products found</span>
                  )}
                </span>
              }
              className={styles.productsCard}
            >
              <Table
                dataSource={products.map(product => ({
                  ...product,
                  key: product.id
                }))}
                loading={productsLoading}
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} products`
                }}
                scroll={{ x: 800 }}
                rowClassName={(record) => {
                  if (record.stock < record.demand) {
                    return styles.criticalRow;
                  }
                  return '';
                }}
                onRow={(record) => ({
                  onClick: () => handleRowClick(record),
                  style: { cursor: 'pointer' }
                })}
                locale={{
                  emptyText: (
                    <div className={styles.emptyState}>
                      <div className={styles.emptyStateIcon}>📦</div>
                      <p className={styles.emptyStateTitle}>No products found</p>
                      <p className={styles.emptyStateDescription}>Try adjusting your filters or search terms</p>
                    </div>
                  )
                }}
                columns={[
                  {
                    title: 'Product',
                    dataIndex: 'name',
                    key: 'name',
                    width: 250,
                    render: (text, record) => (
                      <div>
                        <div className={styles.productName}>{text}</div>
                        <div className={styles.productId}>ID: {record.id}</div>
                      </div>
                    ),
                    sorter: (a, b) => a.name.localeCompare(b.name)
                  },
                  {
                    title: 'SKU',
                    dataIndex: 'sku',
                    key: 'sku',
                    width: 120,
                    sorter: (a, b) => a.sku.localeCompare(b.sku)
                  },
                  {
                    title: 'Warehouse',
                    dataIndex: 'warehouse',
                    key: 'warehouse',
                    width: 150,
                    render: (text) => (
                      <Space>
                        <BankOutlined />
                        {text}
                      </Space>
                    ),
                    sorter: (a, b) => a.warehouse.localeCompare(b.warehouse)
                  },
                  {
                    title: 'Stock',
                    dataIndex: 'stock',
                    key: 'stock',
                    width: 120,
                    render: (value) => (
                        <span className={styles.stockValue}>{value.toLocaleString()}</span>
                    ),
                    sorter: (a, b) => a.stock - b.stock
                  },
                  {
                    title: 'Demand',
                    dataIndex: 'demand',
                    key: 'demand',
                    width: 120,
                    render: (value) => (
                      <span className={styles.demandValue}>{value.toLocaleString()}</span>
                    ),
                    sorter: (a, b) => a.demand - b.demand
                  },
                  {
                    title: 'Status',
                    key: 'status',
                    width: 130,
                    render: (_, record) => {
                      let color = 'success';
                      let text = '🟢 Healthy';
                      
                      if (record.stock < record.demand) {
                        color = 'error';
                        text = '🔴 Critical';
                      } else if (record.stock === record.demand) {
                        color = 'warning';
                        text = '🟡 Low';
                      }
                      return <Tag color={color}>{text}</Tag>;
                    },
                  }
                ]}
              />
            </Card>
          </Space>
        </div>
      </Content>
      
      <ProductDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        product={selectedProduct}
        warehouses={warehouses}
        onProductUpdate={handleProductUpdate}
      />
    </Layout>
  );
};

export default Dashboard;
