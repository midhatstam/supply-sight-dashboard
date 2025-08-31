import React from 'react';
import { Drawer, Descriptions, Tag, Space, Typography, Divider } from 'antd';
import { ShopOutlined, BankOutlined } from '@ant-design/icons';
import UpdateDemandForm from './UpdateDemandForm.tsx';
import TransferStockForm from './TransferStockForm.tsx';
import styles from './ProductDrawer.module.css';

const { Title } = Typography;

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface ProductDrawerProps {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  warehouses: Array<{ code: string; name: string; city: string; country: string }>;
  onProductUpdate: () => void;
}

const ProductDrawer: React.FC<ProductDrawerProps> = ({
  open,
  onClose,
  product,
  warehouses,
  onProductUpdate
}) => {
  if (!product) return null;

  const getStatusInfo = () => {
    if (product.stock < product.demand) {
      return { color: 'error', text: '🔴 Critical', description: 'Stock below demand' };
    } else if (product.stock === product.demand) {
      return { color: 'warning', text: '🟡 Low', description: 'Stock equals demand' };
    }
    return { color: 'success', text: '🟢 Healthy', description: 'Stock above demand' };
  };

  const statusInfo = getStatusInfo();

  return (
    <Drawer
      title={
        <Space>
          <ShopOutlined />
          <span>Product Details</span>
        </Space>
      }
      placement="right"
      onClose={onClose}
      open={open}
      width={480}
    >
      <div className={styles.drawerContent}>
        <Title level={4} className={styles.productTitle}>
          {product.name}
        </Title>
        
        <Descriptions
          bordered
          column={1}
          size="small"
          className={styles.productDetails}
        >
          <Descriptions.Item label="Product ID">
            <code>{product.id}</code>
          </Descriptions.Item>
          <Descriptions.Item label="SKU">
            <code>{product.sku}</code>
          </Descriptions.Item>
          <Descriptions.Item label="Warehouse">
            <Space>
              <BankOutlined />
              {product.warehouse}
            </Space>
          </Descriptions.Item>
          <Descriptions.Item label="Current Stock">
            <span className={styles.stockValue}>
              {product.stock.toLocaleString()} units
            </span>
          </Descriptions.Item>
          <Descriptions.Item label="Current Demand">
            <span className={styles.demandValue}>
              {product.demand.toLocaleString()} units
            </span>
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            <Tag color={statusInfo.color}>{statusInfo.text}</Tag>
            <div className={styles.statusDescription}>
              {statusInfo.description}
            </div>
          </Descriptions.Item>
        </Descriptions>

        <Divider />

        <div>
          <UpdateDemandForm
            product={product}
            onSuccess={onProductUpdate}
          />
          
          <Divider />
          
          <TransferStockForm
            product={product}
            warehouses={warehouses}
            onSuccess={onProductUpdate}
          />
        </div>
      </div>
    </Drawer>
  );
};

export default ProductDrawer;
